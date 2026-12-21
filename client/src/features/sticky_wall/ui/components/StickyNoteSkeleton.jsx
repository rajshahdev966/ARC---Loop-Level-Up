import React, { memo } from "react";

const SKELETON_COLORS = [
  "bg-[#FFF8B8]/70",
  "bg-[#FFD1E3]/70",
  "bg-[#CEF5FF]/70",
  "bg-[#FFE2C2]/70",
  "bg-[#E5FBB8]/70",
  "bg-[#E8DEFF]/70",
];

const StickyNoteSkeleton = ({ count = 6 }) => {
  return (
    <div
      aria-busy="true"
      aria-label="Loading sticky notes"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10 pt-space-sm items-start"
    >
      {Array.from({ length: count }).map((_, idx) => {
        const tilt = idx % 2 === 0 ? "-rotate-1" : "rotate-1";
        const bgTint = SKELETON_COLORS[idx % SKELETON_COLORS.length];
        return (
          <div
            key={idx}
            className={`relative min-h-[380px] ${bgTint} border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] ${tilt} p-space-lg flex flex-col justify-between`}
          >
            {/* Pushpin skeleton */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-surface-container-highest border border-on-surface shadow-[2px_2px_0px_#111116] animate-pulse" />

            {/* Corner W/L badge skeleton */}
            <div className="absolute top-4 right-4 w-14 h-9 bg-surface-container-lowest border border-on-surface shadow-[3px_3px_0px_#111116] rotate-2 animate-pulse" />

            {/* Title + Sharpie dump lines */}
            <div className="mt-4 space-y-4 pt-5 pr-12">
              <div className="space-y-2">
                <div className="h-6 w-4/5 bg-on-surface/15 animate-pulse" />
                <div className="h-6 w-3/5 bg-on-surface/15 animate-pulse" />
              </div>

              <div className="space-y-2.5 pt-2">
                <div className="h-3.5 w-full bg-on-surface/10 animate-pulse" />
                <div className="h-3.5 w-11/12 bg-on-surface/10 animate-pulse" />
                <div className="h-3.5 w-4/5 bg-on-surface/10 animate-pulse" />
                <div className="h-3.5 w-2/3 bg-on-surface/10 animate-pulse" />
              </div>
            </div>

            {/* Bottom action bar skeleton */}
            <div className="pt-space-md flex items-center justify-between gap-2 border-t border-[#111116]/15">
              <div className="h-9 w-32 bg-[#111116]/20 border border-on-surface animate-pulse" />
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-surface-container-lowest border border-on-surface animate-pulse" />
                <div className="w-9 h-9 bg-surface-container-lowest border border-on-surface animate-pulse" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default memo(StickyNoteSkeleton);
