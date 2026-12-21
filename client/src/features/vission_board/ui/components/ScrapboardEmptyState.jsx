import React, { useContext } from "react";
import { RiAddLine, RiFilterOffLine, RiSparklingFill, RiTerminalBoxLine } from "@remixicon/react";
import { VisionBoardContext } from "../../../../config/VisionBoardContext";

const GHOST_PREVIEWS = [
  {
    id: "ghost-1",
    title: "42. Trapping Rain Water",
    era: "FINAL FORM ✅",
    eraClass: "bg-primary-container text-on-primary-fixed",
    runtime: "21ms · O(N)",
    tag: "#TWOPOINTERS",
    note: "Track leftMax & rightMax inward — no extra stack needed.",
  },
  {
    id: "ghost-2",
    title: "198. House Robber",
    era: "MID-ARC ⚡",
    eraClass: "bg-tertiary-container text-on-tertiary-container",
    runtime: "0ms · O(1) SPACE",
    tag: "#DP",
    note: "Rolling two-variable state transition beats full DP array.",
  },
];

const ScrapboardEmptyState = () => {
  const {
    pagination,
    handleOpenNewArc,
    setActiveStatus,
    setActiveTopic,
    setSearchQuery,
  } = useContext(VisionBoardContext);

  const isFilteredEmpty = (pagination?.totalAll || 0) > 0;

  if (isFilteredEmpty) {
    return (
      <div className="animate-brutal-enter max-w-xl mx-auto my-8 bg-surface-container-lowest border-[3px] border-on-surface shadow-[6px_6px_0px_var(--color-on-surface)] p-space-lg text-center">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-secondary-container text-on-secondary-container border border-on-surface font-label-sm uppercase font-bold mb-3">
          <RiFilterOffLine className="w-3.5 h-3.5" />
          <span>0 MATCHES FOUND</span>
        </div>

        <h3 className="font-headline-lg text-on-surface mb-2">
          No logged arcs match these filters
        </h3>
        <p className="font-body-md text-on-surface-variant mb-5">
          Reset your search query, era tab, or topic tag to view your full Scrapboard.
        </p>

        <button
          type="button"
          onClick={() => {
            setActiveStatus("ALL");
            setActiveTopic("");
            setSearchQuery("");
          }}
          className="btn-brutal inline-flex items-center gap-2 px-4 py-2 bg-primary-container text-on-primary-fixed border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] font-mono text-xs uppercase font-black cursor-pointer"
        >
          <RiFilterOffLine className="w-4 h-4" />
          <span>CLEAR ALL FILTERS</span>
        </button>
      </div>
    );
  }

  return (
    <div className="animate-brutal-enter grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-lg lg:gap-space-xl items-stretch">
      {/* Primary Starter Blueprint Card */}
      <div className="relative bg-surface-container-lowest border-[3px] border-dashed border-on-surface shadow-[6px_6px_0px_var(--color-on-surface)] p-space-lg flex flex-col justify-between min-h-[280px]">
        <div className="absolute -top-3.5 left-5 px-2.5 py-0.5 bg-primary-container text-on-primary-fixed border border-on-surface font-label-sm uppercase font-black -rotate-1 shadow-[2px_2px_0px_var(--color-on-surface)]">
          ★ STARTER BLUEPRINT
        </div>

        <div className="mt-3 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-on-surface-variant uppercase">
            <RiTerminalBoxLine className="w-4 h-4 text-primary" />
            <span>[0 LOGS RECORDED]</span>
          </div>

          <h3 className="font-headline-lg text-on-surface leading-tight">
            Pin Your First Arc
          </h3>

          <p className="font-body-md text-on-surface-variant">
            Log a DSA problem, track your Villain Era to Final Form progression, and keep your runtime breakthroughs in one place.
          </p>
        </div>

        <div className="pt-5">
          <button
            type="button"
            onClick={handleOpenNewArc}
            className="btn-brutal w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-container text-on-primary-fixed border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] font-mono text-xs sm:text-sm uppercase font-black cursor-pointer"
          >
            <RiAddLine className="w-4 h-4 stroke-[2.5]" />
            <span>PIN YOUR FIRST PROBLEM</span>
          </button>
        </div>
      </div>

      {/* Ghost Preview Cards */}
      {GHOST_PREVIEWS.map((ghost, idx) => (
        <div
          key={ghost.id}
          aria-hidden="true"
          className={`hidden md:flex flex-col justify-between bg-surface-container-low/80 border-2 border-dashed border-on-surface/40 p-space-lg min-h-[280px] opacity-60 select-none pointer-events-none ${
            idx === 1 ? "hidden xl:flex" : ""
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className={`px-2 py-0.5 border border-on-surface/60 font-mono text-[10px] font-black uppercase ${ghost.eraClass}`}>
                {ghost.era}
              </span>
              <span className="font-code-md text-[11px] font-bold text-on-surface-variant">
                {ghost.runtime}
              </span>
            </div>

            <h4 className="font-headline-md text-on-surface/80 font-bold">
              {ghost.title}
            </h4>

            <p className="font-body-md text-on-surface-variant/80 italic">
              “{ghost.note}”
            </p>
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-on-surface/15">
            <span className="px-2 py-0.5 bg-surface-container-lowest border border-on-surface/40 font-mono text-[10px] font-bold text-on-surface-variant">
              {ghost.tag}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase font-bold text-on-surface-variant">
              <RiSparklingFill className="w-3.5 h-3.5" />
              PREVIEW
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScrapboardEmptyState;
