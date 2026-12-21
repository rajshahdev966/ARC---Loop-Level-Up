import { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate, useLocation } from "react-router";
import { stored, persist, lessons } from "../api/catalog";
import {
  fetchLearnProgressApi,
  setLessonBookmarkApi,
  setLessonCompletionApi,
  syncLearnProgressApi,
} from "../api/learnApi";
import { lessonPath } from "../state/lesson";

// In-memory session cache keyed by user so navigating doesn't re-fetch /api/learn/progress
const progressCache = new Map();
const inflightProgress = new Map();

const validIds = new Set(lessons.map((l) => l.id));
const filterValid = (list) =>
  Array.isArray(list) ? list.filter((id) => validIds.has(id)) : [];

export function useLearn(lesson, index, user) {
  const navigate = useNavigate();
  const { state } = useLocation();
  const reverse = !!state?.learnReverse && index < lesson.steps.length - 1;
  const [zoom, setZoom] = useState(1);
  const pan = useRef(null);
  const [open, setOpen] = useState(lesson.chapter);

  const doneKey = "arc-learn:" + user + ":completed";
  const marksKey = "arc-learn:" + user + ":marks";

  const cached = user ? progressCache.get(user) : null;
  const [done, setDone] = useState(() =>
    cached ? cached.done : stored(doneKey),
  );
  const [marks, setMarksState] = useState(() =>
    cached ? cached.marks : stored(marksKey),
  );

  const dialog = useRef(null);
  const [replay, setReplay] = useState(0);
  const [big, setBig] = useState(false);
  const step = lesson.steps[index];
  const position = lessons.indexOf(lesson);
  const count = lesson.steps.length;
  const last = index === count - 1;
  const marked = marks.includes(lesson.id);
  const nextLesson = lessons[(position + 1) % lessons.length];

  const searchLessons = useCallback(
    (saved = false) => dialog.current?.show(saved),
    [],
  );

  // Fetch progress once per authenticated user session and migrate any local-only records
  useEffect(() => {
    if (!user) return;
    if (progressCache.has(user)) {
      const hit = progressCache.get(user);
      setDone(hit.done);
      setMarksState(hit.marks);
      return;
    }

    let active = true;
    const localDone = stored(doneKey);
    const localMarks = stored(marksKey);

    let req = inflightProgress.get(user);
    if (!req) {
      req = fetchLearnProgressApi()
        .then(async (remote) => {
          const remoteDone = filterValid(remote.completedLessons);
          const remoteMarks = filterValid(remote.bookmarkedLessons);

          const hasUnsyncedDone = localDone.some(
            (id) => !remoteDone.includes(id),
          );
          const hasUnsyncedMarks = localMarks.some(
            (id) => !remoteMarks.includes(id),
          );

          if (hasUnsyncedDone || hasUnsyncedMarks) {
            const synced = await syncLearnProgressApi({
              completedLessons: localDone,
              bookmarkedLessons: localMarks,
            });
            return {
              done: filterValid(synced.completedLessons),
              marks: filterValid(synced.bookmarkedLessons),
            };
          }

          return { done: remoteDone, marks: remoteMarks };
        })
        .then((resolved) => {
          progressCache.set(user, resolved);
          persist(doneKey, resolved.done);
          persist(marksKey, resolved.marks);
          return resolved;
        })
        .finally(() => {
          inflightProgress.delete(user);
        });
      inflightProgress.set(user, req);
    }

    req
      .then((resolved) => {
        if (!active) return;
        setDone(resolved.done);
        setMarksState(resolved.marks);
      })
      .catch(() => {
        // Keep local cache usable if offline/unauthenticated
      });

    return () => {
      active = false;
    };
  }, [user, doneKey, marksKey]);

  const marksRef = useRef(marks);
  useEffect(() => {
    marksRef.current = marks;
  }, [marks]);

  const doneRef = useRef(done);
  useEffect(() => {
    doneRef.current = done;
  }, [done]);

  // Optimistic bookmark toggle backed by PUT /api/learn/bookmarks/:lessonId
  const setMarks = useCallback(
    (nextOrUpdater) => {
      const prev = marksRef.current;
      const next =
        typeof nextOrUpdater === "function" ? nextOrUpdater(prev) : nextOrUpdater;

      setMarksState(next);
      persist(marksKey, next);
      if (user) {
        progressCache.set(user, { done: doneRef.current, marks: next });
      }

      if (!user) return;

      const added = next.filter((id) => !prev.includes(id));
      const removed = prev.filter((id) => !next.includes(id));

      for (const id of added) {
        setLessonBookmarkApi(id, true)
          .then((res) => {
            const serverMarks = filterValid(res.bookmarkedLessons);
            setMarksState(serverMarks);
            persist(marksKey, serverMarks);
            progressCache.set(user, {
              done: doneRef.current,
              marks: serverMarks,
            });
          })
          .catch(() => {
            setMarksState(prev);
            persist(marksKey, prev);
            progressCache.set(user, { done: doneRef.current, marks: prev });
          });
      }

      for (const id of removed) {
        setLessonBookmarkApi(id, false)
          .then((res) => {
            const serverMarks = filterValid(res.bookmarkedLessons);
            setMarksState(serverMarks);
            persist(marksKey, serverMarks);
            progressCache.set(user, {
              done: doneRef.current,
              marks: serverMarks,
            });
          })
          .catch(() => {
            setMarksState(prev);
            persist(marksKey, prev);
            progressCache.set(user, { done: doneRef.current, marks: prev });
          });
      }
    },
    [user, marksKey],
  );

  const pending = useRef(index);
  useEffect(() => {
    pending.current = index;
  }, [index, lesson]);

  const go = useCallback(
    (target, n = 0) => {
      if (n < 0 || n >= target.steps.length) return;
      const reverseStep = target === lesson && n === pending.current - 1;
      pending.current = n;
      dialog.current?.close();

      if (
        target === lesson &&
        n === count - 1 &&
        !doneRef.current.includes(target.id)
      ) {
        const prevDone = doneRef.current;
        const nextDone = [...prevDone, target.id];
        setDone(nextDone);
        persist(doneKey, nextDone);
        if (user) {
          progressCache.set(user, { done: nextDone, marks: marksRef.current });
          setLessonCompletionApi(target.id, true)
            .then((res) => {
              const serverDone = filterValid(res.completedLessons);
              setDone(serverDone);
              persist(doneKey, serverDone);
              progressCache.set(user, {
                done: serverDone,
                marks: marksRef.current,
              });
            })
            .catch(() => {
              // Keep optimistic local completion if request fails
            });
        }
      }

      navigate(lessonPath(target, n), {
        replace: target === lesson,
        state: { learnReverse: reverseStep },
      });
      setReplay(0);
    },
    [count, lesson, navigate, user, doneKey],
  );

  useEffect(() => {
    const title = document.title;
    document.title = lesson.title + " · ARC Learn";
    window.scrollTo(0, 0);
    setOpen(lesson.chapter);
    setZoom(1);
    return () => {
      document.title = title;
    };
  }, [lesson]);

  useEffect(() => {
    function key(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchLessons();
        return;
      }
      if (e.key === "Escape") setBig(false);
      if (
        dialog.current?.isOpen() ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.target.closest("input,textarea,select,.pan")
      )
        return;
      if (e.key === "ArrowRight") go(lesson, pending.current + 1);
      if (e.key === "ArrowLeft") go(lesson, pending.current - 1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go, lesson, searchLessons]);

  useEffect(() => {
    const el = pan.current;
    if (el)
      el.scrollTo(
        (el.scrollWidth - el.clientWidth) / 2,
        (el.scrollHeight - el.clientHeight) / 2,
      );
  }, [zoom, big]);

  return {
    zoom,
    setZoom,
    pan,
    reverse,
    open,
    setOpen,
    done,
    marks,
    setMarks,
    replay,
    setReplay,
    big,
    setBig,
    dialog,
    step,
    position,
    count,
    last,
    marked,
    nextLesson,
    searchLessons,
    go,
  };
}
