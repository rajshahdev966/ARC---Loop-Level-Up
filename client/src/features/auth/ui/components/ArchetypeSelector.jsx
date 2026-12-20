import React from "react";

const ArchetypeSelector = ({ archetypes, selectedArchetype, onSelect }) => {
  return (
    <div className="mt-5">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="font-mono text-xs font-bold uppercase tracking-wide text-on-surface">
          Select Dev Archetype Badge
        </span>
        <span className="font-mono text-[10px] font-bold text-on-surface-variant uppercase tracking-wider shrink-0">
          PICK ONE
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="group" aria-label="Dev Archetype Badges">
        {archetypes.map((badge) => {
          const IconComponent = badge.icon;
          const isSelected = selectedArchetype === badge.label;
          return (
            <button
              key={badge.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(badge.label)}
              className={`btn-brutal min-w-0 px-3 py-2 border-2 border-on-surface font-mono text-xs text-left flex items-center gap-2 cursor-pointer ${
                isSelected
                  ? "bg-primary-container text-on-primary-fixed font-black shadow-[3px_3px_0px_var(--color-on-surface)] -translate-y-0.5"
                  : "bg-surface-container-low text-on-surface font-bold shadow-[2px_2px_0px_var(--color-on-surface)] hover:bg-surface-container"
              }`}
            >
              <IconComponent className="w-4 h-4 shrink-0" />
              <span className="truncate">{badge.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ArchetypeSelector;
