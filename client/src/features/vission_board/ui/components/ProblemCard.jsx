import React, { useContext } from "react";
import tapeColors from "../../../../shared/constants/tapeColors";
import { VisionBoardContext } from "../../../../config/VisionBoardContext";

const ProblemCard = ({ problem}) => {
  const tapeObj =
    tapeColors.find((c) => c.id === problem.tapeColor) || tapeColors[0];

  const {handleOpenArc} = useContext(VisionBoardContext)
    
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => handleOpenArc(problem)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpenArc(problem);
        }
      }}
      aria-label={`Open ${problem.title}`}
      className={`group card-brutal focus-brutal relative bg-surface-container-lowest border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] sm:shadow-[5px_5px_0px_var(--color-on-surface)] sm:${problem.cardTilt || ""} p-space-md lg:p-space-lg pt-space-lg cursor-pointer`}
    >
      <div
        className={`absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 border border-on-surface/30 shadow-[1px_1px_2px_rgba(0,0,0,0.15)] flex items-center justify-center pointer-events-none ${tapeObj.style}`}
      >
        <span className="text-[9px] font-label-sm tracking-widest">
          {problem.tapeText || ""}
        </span>
      </div>

      <div className="flex items-start justify-between gap-2 mb-space-sm pt-2">
        <div className="min-w-0 flex-1">
          <span className="font-code-md text-label-sm font-bold text-on-surface-variant block">
            {problem.lcNumber}
          </span>

          <h3 className="font-headline-md text-headline-md font-bold text-on-surface leading-snug break-words">
            {problem.title}
          </h3>
        </div>

        <div
          className={`shrink-0 px-2 py-1 border-2 border-on-surface shadow-[2px_2px_0px_#111116] ${problem.statusBadgeStyle}`}
        >
          <span className="font-label-sm text-label-sm font-extrabold uppercase tracking-wider">
            {problem.statusBadge}
          </span>
        </div>
      </div>

      <div
        className={`border-l-4 p-space-sm my-space-sm ${problem.quoteStyle}`}
      >
        <p className="font-body-md text-body-md text-on-surface italic font-medium">
          {problem.quote}
        </p>
      </div>

      <div className="flex flex-wrap gap-y-2 gap-x-1.5" >
        {problem.tags?.length > 0 &&
          problem.tags.map((tags) => (
            <div className="flex items-center justify-between" key={tags}>
              <span className="px-2 py-0.5 bg-surface-container border border-on-surface font-code-md text-[11px]">
                {tags}
              </span>
            </div>
          ))}
      </div>
    </article>
  );
};

export default ProblemCard;
