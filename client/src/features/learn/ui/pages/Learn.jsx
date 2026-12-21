import { memo, useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Navigate, useParams } from "react-router";
import Navbar from "../../../../shared/ui/components/Navbar";
import LessonSearch from "../LessonSearch";
import {
  RiZoomInLine as ZoomIn,
  RiZoomOutLine as ZoomOut,
  RiBookOpenLine as BookOpen,
  RiSearchLine as Search,
  RiArrowDownSLine as ChevronDown,
  RiArrowRightSLine as ChevronRight,
  RiArrowLeftLine as ArrowLeft,
  RiArrowRightLine as ArrowRight,
  RiRestartLine as RotateCcw,
  RiCheckLine as Check,
  RiCloseLine as CloseIcon,
  RiBox3Line as Boxes,
  RiBracesLine as Braces,
  RiLink as Link2,
  RiStackLine as Layers,
  RiHashtag as Hash,
  RiNodeTree as Network,
  RiTriangleLine as Triangle,
  RiShareLine as Waypoints,
  RiListOrdered as ListOrdered,
  RiFocus2Line as Target,
  RiArrowGoBackLine as Undo2,
  RiGridLine as Grid2x2,
  RiNumbersLine as Binary,
  RiBrainLine as Brain,
  RiFullscreenLine as Expand,
  RiFullscreenExitLine as Shrink,
  RiBookmarkLine as Bookmark,
  RiStarFill as Star,
} from "@remixicon/react";
import "../style.css";
import "../focus.css";
import Timeline from "../Timeline";
import Diagram from "../Diagram";
import StepCard from "../StepCard";
import { lessons } from "../../api/catalog";
import {
  chapters,
  prediction,
  resolveLesson,
  lessonPath,
} from "../../state/lesson";
import { useLearn } from "../../hooks/useLearn";
import Readouts from "../Readouts";
const icons = [
  Boxes,
  Braces,
  Link2,
  Layers,
  Hash,
  Network,
  Triangle,
  Waypoints,
  ListOrdered,
  Target,
  Undo2,
  Grid2x2,
  Binary,
  Brain,
];
const Curriculum = memo(function Curriculum({
  lesson,
  open,
  setOpen,
  done,
  go,
  searchLessons,
  drawerOpen,
  onCloseDrawer,
}) {
  return (
    <nav
      id="learn-curriculum-nav"
      aria-label="Curriculum navigation"
      className={`curriculum-nav ${drawerOpen ? "open" : ""}`}
    >
      <div className="drawer-header">
        <span className="drawer-title">
          <BookOpen size={16} />
          Curriculum
        </span>
        <button
          type="button"
          className="icon"
          onClick={onCloseDrawer}
          aria-label="Close curriculum"
        >
          <CloseIcon size={18} />
        </button>
      </div>

      <div className="nav-actions">
        <button
          type="button"
          className="search"
          onClick={() => {
            onCloseDrawer?.();
            searchLessons();
          }}
          aria-label="Search lessons"
        >
          <Search size={16} />
          <span>Search lessons</span>
          <kbd>Ctrl K</kbd>
        </button>
        <button
          type="button"
          className="icon"
          onClick={() => {
            onCloseDrawer?.();
            searchLessons(true);
          }}
          aria-label="Saved lessons"
          title="Saved lessons"
        >
          <Bookmark size={18} />
        </button>
      </div>

      <div className="progress">
        <p>
          {done.length} / {lessons.length} LESSONS DONE
        </p>
        <div>
          <span
            style={{
              width: `${Math.round((done.length / lessons.length) * 100)}%`,
            }}
          />
        </div>
      </div>

      <div className="chapters-list" aria-label="Curriculum">
        {chapters.map(({ title: ch, items }, i) => {
          const Icon = icons[i];
          return (
            <div key={ch}>
              <button
                type="button"
                className="chapter"
                aria-expanded={open === ch}
                onClick={() => setOpen(open === ch ? "" : ch)}
              >
                <Icon size={17} />
                <span>{ch}</span>
                <ChevronDown size={15} />
              </button>
              {open === ch && (
                <div className="list">
                  {items.map((l) => (
                    <button
                      type="button"
                      key={l.id}
                      aria-current={l === lesson ? "page" : undefined}
                      onClick={() => {
                        go(l);
                        onCloseDrawer?.();
                      }}
                    >
                      {done.includes(l.id) ? <Check size={14} /> : <i />}
                      <span>{l.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
});
export default function Learn() {
  const user = useSelector((state) => state.auth.id ?? state.auth.handle);
  const { lessonId, stage } = useParams();
  const { lesson, index } = resolveLesson(lessonId, stage);
  if (lessonId && (lesson.id !== lessonId || stage !== String(index + 1)))
    return <Navigate replace to={lessonPath(lesson, index)} />;
  return <Player key={user} user={user} lesson={lesson} index={index} />;
}
function Player({ lesson, index, user }) {
  const {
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
    last,
    marked,
    nextLesson,
    searchLessons,
    go,
  } = useLearn(lesson, index, user);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const actions = (
    <div className="step-actions">
      <button
        className="key"
        disabled={!index}
        onClick={() => go(lesson, index - 1)}
      >
        <ArrowLeft size={17} />
        Back
      </button>
      <button
        className="key primary"
        onClick={() => (last ? go(nextLesson) : go(lesson, index + 1))}
      >
        <span>
          {last
            ? position === lessons.length - 1
              ? "Start over"
              : "Next lesson · " + nextLesson.title
            : "Next · " + lesson.steps[index + 1].label}
        </span>
        <ArrowRight size={17} />
      </button>
    </div>
  );
  return (
    <>
      <Navbar />
      <div className="arc-learn">
        <div className="layout">
          {drawerOpen && (
            <div
              className="nav-backdrop"
              aria-hidden="true"
              onClick={() => setDrawerOpen(false)}
            />
          )}
          <Curriculum
            searchLessons={searchLessons}
            lesson={lesson}
            open={open}
            setOpen={setOpen}
            done={done}
            go={go}
            drawerOpen={drawerOpen}
            onCloseDrawer={() => setDrawerOpen(false)}
          />
          <main>
            <div className="mobile-curriculum-bar">
              <button
                type="button"
                className="curriculum-toggle"
                aria-expanded={drawerOpen}
                aria-controls="learn-curriculum-nav"
                onClick={() => setDrawerOpen((prev) => !prev)}
              >
                <BookOpen size={17} />
                <span className="curriculum-badge">CURRICULUM</span>
                <span className="curriculum-chapter">{lesson.chapter}</span>
                <ChevronRight size={16} />
              </button>
              {/* <div className="mobile-bar-actions">
                <button
                  type="button"
                  className="icon"
                  onClick={() => searchLessons()}
                  aria-label="Search lessons"
                  title="Search lessons"
                >
                  <Search size={17} />
                </button>
                <button
                  type="button"
                  className="icon"
                  onClick={() => searchLessons(true)}
                  aria-label="Saved lessons"
                  title="Saved lessons"
                >
                  <Bookmark size={17} />
                </button>
              </div> */}
            </div>
            <div className="heading">
              <div>
                <div className="mono kicker">
                  {lesson.chapter} <span>/</span> LESSON{" "}
                  {String(position + 1).padStart(2, "0")}
                </div>
                <h1>{lesson.title}</h1>
              </div>
              <button
                className="icon save"
                aria-label="Save lesson"
                aria-pressed={marked}
                onClick={() =>
                  setMarks(
                    marked
                      ? marks.filter((id) => id !== lesson.id)
                      : [...marks, lesson.id],
                  )
                }
              >
                <Bookmark size={21} />
              </button>
            </div>
            <div className="study focus-study">
              <div className="left">
                <section className={"paper deck " + (big ? "big" : "")}>
                  <div className="stage">
                    <div className="tools">
                      <button
                        className="icon"
                        title="Zoom out"
                        aria-label="Zoom out"
                        disabled={zoom === 1}
                        onClick={() => setZoom(zoom - 0.5)}
                      >
                        <ZoomOut size={17} />
                      </button>
                      <button
                        className="icon"
                        title="Zoom in"
                        aria-label="Zoom in"
                        disabled={zoom === 3}
                        onClick={() => setZoom(zoom + 0.5)}
                      >
                        <ZoomIn size={17} />
                      </button>
                      <button
                        className="icon"
                        aria-label="Replay step"
                        title="Replay step"
                        onClick={() => setReplay(replay + 1)}
                      >
                        <RotateCcw size={17} />
                      </button>
                      <button
                        className="icon"
                        aria-label={big ? "Collapse diagram" : "Expand diagram"}
                        onClick={() => setBig(!big)}
                      >
                        {big ? <Shrink size={17} /> : <Expand size={17} />}
                      </button>
                    </div>
                    <div
                      className="pan"
                      ref={pan}
                      tabIndex={zoom > 1 ? 0 : undefined}
                      aria-label="Pan diagram"
                    >
                      <div
                        style={{
                          position: "relative",
                          width: zoom * 100 + "%",
                          height: zoom * 100 + "%",
                        }}
                      >
                        <Diagram
                          key={lesson.id}
                          lesson={lesson}
                          step={index}
                          reverse={reverse}
                          replay={replay}
                        />
                      </div>
                    </div>
                  </div>
                  {big && actions}
                </section>
                <Timeline lesson={lesson} index={index} go={go} />
                <details className="insight" key={lesson.id + index}>
                  <summary>
                    <Star size={19} />
                    {last ? "Review the lesson" : "Predict the next step"}
                  </summary>
                  {!last && (
                    <p>
                      <strong>{prediction(lesson.steps[index + 1])}</strong>
                    </p>
                  )}
                  <p>{lesson.insight}</p>
                </details>
              </div>
              <div className="right" key={lesson.id}>
                <section className="paper step-panel">
                  <StepCard steps={lesson.steps} index={index} />
                  {!big && actions}
                </section>
                <Readouts lesson={lesson} step={step} />
              </div>
            </div>
          </main>
        </div>
        <LessonSearch ref={dialog} go={go} marks={marks} />
      </div>
    </>
  );
}
