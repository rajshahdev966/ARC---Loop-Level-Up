import React, { memo } from "react";

const ProblemCardSkeleton = ({ count = 6 }) => {
  return (
    <div
      aria-busy="true"
      aria-label="Loading vision board arcs"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-lg lg:gap-space-xl items-start"
    >
      {Array.from({ length: count }).map((_, idx) => {
        const tilt = idx % 2 === 0 ? "sm:-rotate-1" : "sm:rotate-1";
        return (
          <div
            key={idx}
            className={`relative bg-surface-container-lowest border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] sm:shadow-[5px_5px_0px_var(--color-on-surface)] ${tilt} p-space-md lg:p-space-lg pt-space-lg overflow-hidden`}
          >
            {/* Washi tape skeleton */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-surface-container-high border border-on-surface/40 shadow-[1px_1px_2px_rgba(0,0,0,0.12)] animate-pulse" />

            {/* Header: Title + Status Badge */}
            <div className="flex items-start justify-between gap-3 mb-space-sm pt-2">
              <div className="flex-1 space-y-2">
                <div className="h-3 w-16 bg-surface-container-high animate-pulse" />
                <div className="h-6 w-4/5 bg-surface-container-highest border border-on-surface/20 animate-pulse" />
              </div>
              <div className="h-7 w-24 shrink-0 bg-primary-container/40 border-2 border-on-surface/40 shadow-[2px_2px_0px_var(--color-on-surface)] animate-pulse" />
            </div>

            {/* Quote / Lore block */}
            <div className="border-l-4 border-on-surface/30 bg-surface-container-low p-space-sm my-space-sm space-y-2">
              <div className="h-3.5 w-full bg-surface-container-high animate-pulse" />
              <div className="h-3.5 w-5/6 bg-surface-container-high animate-pulse" />
              <div className="h-3.5 w-2/3 bg-surface-container-high animate-pulse" />
            </div>

            {/* Topic tag pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <div className="h-5 w-16 bg-surface-container border border-on-surface/30 animate-pulse" />
              <div className="h-5 w-20 bg-surface-container border border-on-surface/30 animate-pulse" />
              <div className="h-5 w-14 bg-surface-container border border-on-surface/30 animate-pulse" />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default memo(ProblemCardSkeleton);
