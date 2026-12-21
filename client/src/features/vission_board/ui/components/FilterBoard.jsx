import React, { useContext, useEffect, useRef, useState } from "react";
import { RiAddLine, RiArrowDownSLine, RiCheckLine, RiSearchLine } from "@remixicon/react";
import availableTags from "../../../../shared/constants/availableTags";
import { VisionBoardContext } from "../../../../config/VisionBoardContext";
import statusFilters from "../../../../shared/constants/statusFilters";


const FilterBoard = () => {

  const {
    pagination,
    activeStatus,
    setActiveStatus,
    activeTopic,
    setActiveTopic,
    searchQuery,
    setSearchQuery,
    handleOpenNewArc,
  } = useContext(VisionBoardContext);

  const [topicDropdownOpen, setTopicDropdownOpen] = useState(false);
  const topicDropdownRef = useRef(null);

  useEffect(() => {
    if (!topicDropdownOpen) return;
    const handleClickOutside = (e) => {
      if (topicDropdownRef.current && !topicDropdownRef.current.contains(e.target)) {
        setTopicDropdownOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setTopicDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [topicDropdownOpen]);

  return (
    <section className="w-full px-gutter lg:px-gutter-desktop mt-space-sm mb-space-md">
      {/* Container with circular button: top-right edge on mobile/tablet (< lg), left-overlapping on desktop (lg+) */}
      <div className="relative flex flex-col lg:flex-row items-stretch">
        {/* CIRCULAR "PIN ARC / NEW STORY" BUTTON */}
        <div className="absolute -top-3 right-3 sm:-top-4 sm:right-5 lg:static z-30 shrink-0 lg:mb-0 lg:-mr-8 lg:self-center group">
          <button
            type="button"
            onClick={handleOpenNewArc}
            className="btn-brutal w-[68px] h-[68px] sm:w-20 sm:h-20 lg:w-28 lg:h-28 rounded-full bg-[#CCFF00] dark:bg-primary-container text-on-primary-fixed border-[3px] border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] lg:shadow-[5px_5px_0px_var(--color-on-surface)] -rotate-6 group-hover:rotate-0 group-hover:scale-105 flex flex-col items-center justify-center p-1.5 lg:p-2 cursor-pointer select-none ring-4 ring-canvas-bg"
            title="Pin a new arc / problem log"
            aria-label="Pin a new arc"
          >
            <div className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 rounded-full bg-surface-container-lowest border-2 border-on-surface flex items-center justify-center shadow-[1px_1px_0px_#111116] mb-0.5">
              <RiAddLine className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 stroke-[2.5] text-on-surface" />
            </div>

            <span className="font-label-sm text-[8px] sm:text-[9px] lg:text-[11px] uppercase tracking-tight font-black leading-none text-[#161e00] dark:text-on-primary-fixed">
              PIN ARC
            </span>

            <span className="hidden lg:inline font-code-md text-[9px] uppercase font-bold tracking-tighter opacity-85 leading-none mt-0.5 text-[#161e00] dark:text-on-primary-fixed">
              NEW STORY
            </span>
          </button>
        </div>

        {/* THE SCRAPBOARD PANEL */}
        <div className="relative z-10 flex-1 w-full bg-surface-container-low border-[3px] border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] sm:shadow-[6px_6px_0px_var(--color-on-surface)] p-space-sm sm:p-space-md lg:p-space-lg lg:pl-16 mt-5">
          {/* Lime-green washi tape peeking in from top edge */}
          <div className="absolute -top-3.5 left-4 sm:left-8 lg:left-20 w-28 sm:w-32 h-6 bg-[#CCFF00]/95 dark:bg-primary-container/95 border border-on-surface/40 -rotate-2 shadow-sm pointer-events-none flex items-center justify-center">
            <span className="font-label-sm text-[8px] uppercase tracking-widest font-black text-[#161e00] dark:text-on-primary-fixed text-nowrap ">
              ★ SCRAPBOARD HUB ★
            </span>
          </div>

          <div className="absolute -top-3 right-16 w-24 h-5 bg-secondary-fixed/85 border border-on-surface/40 rotate-3 shadow-sm pointer-events-none hidden lg:block" />

          <div className="flex flex-col gap-space-sm pt-2 lg:pt-1 pl-0 lg:pl-6">
            {/* Top Row: Heading + Log Count on left (padded right on mobile/tablet for circular button), Era Status Filters on right */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-sm">
              <div className="flex items-center gap-space-xs flex-wrap pr-20 sm:pr-24 lg:pr-0">
                <h2 className="font-headline-md text-headline-md font-extrabold tracking-tight text-on-surface">
                  The Scrapboard
                </h2>

                <span className="px-space-xs py-0.5 bg-surface-container-highest border border-on-surface font-mono text-[10px] uppercase font-bold text-on-surface -rotate-1 shadow-[1px_1px_0px_var(--color-on-surface)]">
                  [{pagination?.totalAll ?? 0} LOGS]
                </span>
              </div>

              {/* Arc Status Filter Buttons */}
              <div className="flex flex-wrap gap-1.5 sm:gap-space-xs items-center">
                {statusFilters.map((filter) => {
                  const isActive = activeStatus === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveStatus(filter.id)}
                      className={`btn-brutal px-2.5 sm:px-space-sm py-1 border-2 border-on-surface font-mono text-[10px] sm:text-label-md uppercase font-bold shadow-[2px_2px_0px_var(--color-on-surface)] sm:shadow-[3px_3px_0px_var(--color-on-surface)] cursor-pointer ${
                        isActive
                          ? `${filter.activeStyle} -translate-y-0.5`
                          : "bg-surface-container-lowest hover:bg-surface-container text-on-surface"
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Row: Uniform Search Bar + Single-Row Scrollable Topic Strip (All 12 filters preserved) */}
            <div className="flex flex-col lg:flex-row lg:items-center gap-space-sm pt-1">
              {/* Uniform Neo-Brutalist Search Input */}
              <div className="relative w-full lg:w-[340px] xl:w-[400px] shrink-0">
                <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4 pointer-events-none" />

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && searchQuery) {
                      setSearchQuery("");
                    }
                  }}
                  aria-label="Search logged problems"
                  placeholder=">_ Search problem, runtime, or vibe..."
                  className="focus-brutal w-full h-10 pl-9 pr-14 bg-surface-container-lowest border-2 border-on-surface font-code-md text-xs sm:text-code-md text-on-surface placeholder:text-on-surface-variant/60 shadow-[3px_3px_0px_var(--color-on-surface)] focus:shadow-[4px_4px_0px_var(--color-on-surface)] transition-shadow"
                />

                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className="btn-brutal absolute right-2.5 top-1/2 -translate-y-1/2 font-label-sm text-[10px] text-on-surface bg-primary-container border border-on-surface px-1.5 py-0.5 cursor-pointer font-bold"
                  >
                    CLEAR
                  </button>
                ) : (
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-sm text-[10px] text-on-surface-variant bg-surface-container border border-on-surface px-1.5 py-0.5 pointer-events-none">
                    ESC
                  </span>
                )}
              </div>

              {/* Mobile & Tablet (< lg): Neo-Brutalist Topic Dropdown */}
              <div ref={topicDropdownRef} className="relative lg:hidden w-full">
                <button
                  type="button"
                  onClick={() => setTopicDropdownOpen((prev) => !prev)}
                  aria-expanded={topicDropdownOpen}
                  aria-haspopup="listbox"
                  className={`btn-brutal w-full h-10 px-3 border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] flex items-center justify-between gap-2 font-mono text-xs uppercase font-bold cursor-pointer ${
                    activeTopic
                      ? "bg-primary-container text-on-primary-fixed font-black"
                      : "bg-surface-container-lowest text-on-surface hover:bg-surface-container"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span className="text-[10px] opacity-75">TOPIC:</span>
                    <span className="truncate">{activeTopic || `ALL TOPICS (${availableTags.length})`}</span>
                  </span>
                  <RiArrowDownSLine
                    className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                      topicDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {topicDropdownOpen && (
                  <div
                    role="listbox"
                    aria-label="Filter by topic"
                    className="animate-drawer-enter absolute left-0 right-0 top-full mt-2 z-40 bg-surface-container-lowest border-2 border-on-surface shadow-[5px_5px_0px_var(--color-on-surface)] p-2.5"
                  >
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-on-surface/15">
                      <span className="font-mono text-[10px] uppercase font-bold text-on-surface-variant">
                        SELECT TOPIC TAG
                      </span>
                      {activeTopic && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTopic("");
                            setTopicDropdownOpen(false);
                          }}
                          className="font-mono text-[10px] uppercase font-black text-secondary hover:underline cursor-pointer"
                        >
                          RESET
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {availableTags.map((topic) => {
                        const isSelected = activeTopic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setActiveTopic(isSelected ? "" : topic);
                              setTopicDropdownOpen(false);
                            }}
                            className={`btn-brutal px-2 py-1.5 border-2 border-on-surface font-mono text-[10px] uppercase text-left flex items-center justify-between gap-1 cursor-pointer ${
                              isSelected
                                ? "bg-primary-container text-on-primary-fixed font-black shadow-[2px_2px_0px_var(--color-on-surface)]"
                                : "bg-surface-container-low text-on-surface font-bold hover:bg-surface-container"
                            }`}
                          >
                            <span className="truncate">{topic}</span>
                            {isSelected && <RiCheckLine className="w-3 h-3 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Desktop (lg+): Single-Row Scrollable Topic Filter Strip with Peek Cue */}
              <div className="relative hidden lg:flex items-center gap-2 min-w-0 flex-1">
                <span className="font-mono text-[10px] uppercase font-bold text-on-surface-variant shrink-0">
                  TOPICS:
                </span>

                <div className="relative flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 pr-6">
                    {availableTags.map((topic) => {
                      const isSelected = activeTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setActiveTopic(isSelected ? "" : topic)}
                          className={`btn-brutal px-2.5 py-1 border-2 border-on-surface font-mono text-[10px] sm:text-label-sm shadow-[2px_2px_0px_var(--color-on-surface)] cursor-pointer shrink-0 ${
                            isSelected
                              ? "bg-primary-container text-on-primary-fixed font-black -translate-y-0.5"
                              : "bg-surface-container-lowest hover:bg-surface-container text-on-surface font-bold"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                  {/* Right-edge fade cue indicating horizontal scroll */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-surface-container-low to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FilterBoard;
