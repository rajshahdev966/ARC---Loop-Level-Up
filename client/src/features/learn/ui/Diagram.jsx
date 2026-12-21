import { memo } from "react";
import { useRef } from "react";
import { useDiagram } from "../hooks/useDiagram";
import "./scene.css";
export default memo(function Diagram({ lesson, step, reverse, replay }) {
  const host = useRef(null);
  const { data, failed, retryLoad } = useDiagram(
    host,
    lesson,
    step,
    reverse,
    replay,
  );
  return (
    <div
      className="viewer"
      role="img"
      aria-label={lesson.title + " — " + lesson.steps[step].label}
      ref={host}
    >
      {!data &&
        (failed ? (
          <button onClick={retryLoad}>Retry diagram</button>
        ) : (
          "Loading diagram…"
        ))}
    </div>
  );
});
