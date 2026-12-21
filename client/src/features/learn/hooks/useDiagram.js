import { useEffect, useState } from "react";
import { load } from "../api/catalog";
import { trackIndex } from "../state/lesson";
import { play } from "./playback";
export function useDiagram(host, lesson, step, reverse, replay) {
  const [data, setData] = useState();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setFailed(false);
    load(lesson.id, controller.signal)
      .then(setData)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [lesson.id, retry]);
  useEffect(() => {
    if (!data) return;
    const index = trackIndex(data.steps.length, step, reverse);
    return play(
      host.current,
      data,
      index,
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, [data, step, reverse, replay, host]);
  return { data, failed, retryLoad: () => setRetry(retry + 1) };
}
