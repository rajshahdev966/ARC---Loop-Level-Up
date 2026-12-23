import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiRestartLine,
  RiBookOpenLine,
} from "@remixicon/react";
import { lessons } from "../../../learn/api/catalog";
import Diagram from "../../../learn/ui/Diagram";

const FEATURED_IDS = ["binary-search", "two-pointers", "stacks"];

const LearnPreviewSection = () => {
  const navigate = useNavigate();

  const featuredLessons = useMemo(() => {
    const picked = FEATURED_IDS.map((id) =>
      lessons.find((l) => l.id === id),
    ).filter(Boolean);
    return picked.length ? picked : lessons.slice(0, 3);
  }, []);

  const [selectedId, setSelectedId] = useState(
    () => featuredLessons[0]?.id || lessons[0]?.id,
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [replay, setReplay] = useState(0);

  const lesson =
    featuredLessons.find((l) => l.id === selectedId) || featuredLessons[0];
  const step = lesson?.steps?.[stepIndex];
  const totalSteps = lesson?.steps?.length || 1;

  const handleSelectLesson = (id) => {
    setSelectedId(id);
    setStepIndex(0);
    setReverse(false);
    setReplay(0);
  };

  const handleStep = (nextIndex) => {
    if (nextIndex < 0 || nextIndex >= totalSteps) return;
    setReverse(nextIndex < stepIndex);
    setStepIndex(nextIndex);
    setReplay(0);
  };

  if (!lesson || !step) return null;

  return (
    <div
      className="arc-learn w-full bg-surface-container-lowest border-2 border-on-surface shadow-[6px_6px_0px_var(--color-on-surface)] overflow-hidden"
      style={{
        "--ink": "#111116",
        "--cyan": "#00e5ff",
        "--pink": "#ff2a85",
        "--yellow": "#ffe500",
      }}
    >
      {/* Top Lesson Switcher Bar */}
      <div className="bg-surface-container border-b-2 border-on-surface px-3 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
          {featuredLessons.map((item) => {
            const active = item.id === lesson.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectLesson(item.id)}
                className={`btn-brutal shrink-0 px-3 py-1.5 border-2 border-on-surface font-mono text-xs font-bold uppercase cursor-pointer ${
                  active
                    ? "bg-[#D4FF00] text-[#111116] shadow-[2px_2px_0px_var(--color-on-surface)]"
                    : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-high"
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() =>
            navigate(`/main/learn/${lesson.id}/${stepIndex + 1}`)
          }
          className="btn-brutal w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3.5 py-2 sm:py-1.5 bg-[#111116] text-[#D4FF00] border-2 border-on-surface font-mono text-xs font-bold uppercase cursor-pointer shrink-0"
        >
          <RiBookOpenLine className="w-4 h-4" />
          <span>Open All {lessons.length} Lessons</span>
        </button>
      </div>

      {/* Main Interactive Stage + Step Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Live Animated Diagram */}
        <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[340px] bg-white text-[#111116] border-b-2 lg:border-b-0 lg:border-r-2 border-on-surface overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-45"
            style={{
              backgroundImage:
                "radial-gradient(#d4d4dc 1px, transparent 1px)",
              backgroundSize: "17px 17px",
            }}
          />
          <button
            type="button"
            onClick={() => setReplay((r) => r + 1)}
            aria-label="Replay step animation"
            title="Replay step"
            className="btn-brutal absolute top-3 right-3 z-10 w-9 h-9 grid place-items-center bg-white text-[#111116] border-2 border-[#111116] shadow-[2px_2px_0px_#111116] hover:bg-[#00e5ff] cursor-pointer"
          >
            <RiRestartLine className="w-4 h-4" />
          </button>

          <div className="relative w-full h-[240px] sm:h-[340px]">
            <Diagram
              key={lesson.id}
              lesson={lesson}
              step={stepIndex}
              reverse={reverse}
              replay={replay}
            />
          </div>
        </div>

        {/* Right: Step Narrative + Controls */}
        <div className="lg:col-span-5 p-4 sm:p-7 flex flex-col justify-between gap-5 sm:gap-6 text-left bg-surface-container-lowest">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-on-surface/15">
              <span className="font-mono text-xs font-bold uppercase text-on-surface-variant">
                {lesson.chapter} · Step {stepIndex + 1} of {totalSteps}
              </span>
              {step.kind && (
                <span className="px-2 py-0.5 bg-[#00e5ff] text-[#111116] border border-[#111116] font-mono text-xs font-bold uppercase">
                  {step.kind}
                </span>
              )}
            </div>

            <h3 className="font-display font-bold text-xl sm:text-2xl text-on-surface mt-4 leading-snug">
              {step.label}
            </h3>

            <p className="font-body text-sm sm:text-base text-on-surface-variant mt-3 leading-relaxed">
              {step.body?.[0]}
            </p>
          </div>

          {/* Step Dots + Navigation */}
          <div className="space-y-4 pt-4 border-t border-on-surface/15">
            {stepIndex === totalSteps - 1 && (
              <div className="animate-brutal-enter p-3 bg-[#D4FF00]/25 border-2 border-on-surface flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-on-surface">
                  That was 1 of {lessons.length}. Keep going?
                </span>
                <button
                  type="button"
                  onClick={() => navigate("/main/learn")}
                  className="font-mono text-xs font-black uppercase text-on-surface underline underline-offset-4 cursor-pointer hover:opacity-80"
                >
                  Open Learn Studio &gt;
                </button>
              </div>
            )}

            <div className="flex items-center gap-2 sm:gap-1.5 flex-wrap">
              {lesson.steps.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleStep(idx)}
                  aria-label={`Step ${idx + 1}: ${s.label}`}
                  className={`w-8 h-8 sm:w-7 sm:h-7 rounded-full border-2 border-on-surface font-mono text-xs font-bold transition-colors cursor-pointer ${
                    idx === stepIndex
                      ? "bg-[#D4FF00] text-[#111116] shadow-[2px_2px_0px_var(--color-on-surface)]"
                      : idx < stepIndex
                        ? "bg-[#00e5ff] text-[#111116]"
                        : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => handleStep(stepIndex - 1)}
                className="btn-brutal inline-flex items-center gap-2 px-4 py-3 sm:py-2.5 bg-surface-container text-on-surface border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] font-mono text-xs font-bold uppercase cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <RiArrowLeftLine className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  stepIndex === totalSteps - 1
                    ? handleStep(0)
                    : handleStep(stepIndex + 1)
                }
                className="btn-brutal inline-flex items-center gap-2 px-5 py-3 sm:py-2.5 bg-[#D4FF00] text-[#111116] border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] font-mono text-xs font-bold uppercase cursor-pointer hover:bg-[#bce600]"
              >
                <span>
                  {stepIndex === totalSteps - 1 ? "Restart Loop" : "Next Step"}
                </span>
                <RiArrowRightLine className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnPreviewSection;
