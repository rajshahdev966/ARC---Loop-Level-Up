import { memo, useLayoutEffect, useRef } from "react";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";

export default memo(function Timeline({ lesson, index, go }) {
  const rail = useRef(null);
  useLayoutEffect(() => {
    const node = rail.current;
    const current = node.children[index];
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const center = (behavior) =>
      node.scrollTo({
        left: current.offsetLeft + (current.offsetWidth - node.clientWidth) / 2,
        behavior,
      });
    center(reduced ? "instant" : "smooth");
    let width = node.clientWidth;
    const observer = new ResizeObserver(() => {
      if (node.clientWidth !== width) {
        width = node.clientWidth;
        center("instant");
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [index, lesson]);
  return (
    <section className="paper timeline" aria-label="Lesson steps">
      <div className="rail-caption">
        <strong>In this lesson</strong>
        <span className="shortcuts">
          <kbd>←</kbd> <kbd>→</kbd> to step
        </span>
        Step {index + 1} of {lesson.steps.length}
      </div>
      <div className="rail-window">
        <button
          aria-label="Previous step"
          disabled={!index}
          onClick={() => go(lesson, index - 1)}
        >
          <RiArrowLeftSLine size={18} />
        </button>
        <div className="rail" ref={rail}>
          {lesson.steps.map((step, i) => (
            <button
              key={i}
              title={step.label}
              aria-label={"Step " + (i + 1) + " " + step.label}
              aria-current={i === index ? "step" : undefined}
              className={i < index ? "past" : ""}
              onClick={() => go(lesson, i)}
            >
              <span>{i + 1}</span>
              <small>{step.label}</small>
            </button>
          ))}
        </div>
        <button
          aria-label="Following step"
          disabled={index === lesson.steps.length - 1}
          onClick={() => go(lesson, index + 1)}
        >
          <RiArrowRightSLine size={18} />
        </button>
      </div>
    </section>
  );
});
