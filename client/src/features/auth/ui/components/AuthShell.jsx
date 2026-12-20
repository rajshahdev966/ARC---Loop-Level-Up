import React from "react";
import { Link } from "react-router";
import { RiArrowLeftLine } from "@remixicon/react";

const AuthShell = ({ tapeLabel, secondaryTape, maxWidth = "max-w-[520px]", children }) => {
  return (
    <div className="min-h-screen w-full bg-canvas-bg desk-grid flex flex-col items-center justify-center p-4 sm:p-6 selection:bg-primary-container selection:text-on-primary-fixed">
      <div className={`w-full ${maxWidth} mb-3 flex items-center justify-between`}>
        <Link
          to="/"
          className="btn-brutal focus-brutal inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface-container-lowest border-2 border-on-surface shadow-[2px_2px_0px_var(--color-on-surface)] font-mono text-[11px] font-bold uppercase text-on-surface hover:bg-surface-container"
        >
          <RiArrowLeftLine className="w-3.5 h-3.5" />
          <span>BACK TO ARC</span>
        </Link>

        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
          SECURE // JWT_AUTH
        </span>
      </div>

      <main
        className={`animate-brutal-enter relative w-full ${maxWidth} bg-surface-container-lowest border-2 border-on-surface shadow-[6px_6px_0px_var(--color-on-surface)] sm:shadow-[8px_8px_0px_var(--color-on-surface)] p-5 sm:p-7 text-on-surface`}
      >
        {/* Top Centered Lime Tape */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-primary-container text-on-primary-fixed border-2 border-on-surface shadow-[2px_2px_0px_var(--color-on-surface)] -rotate-1 pointer-events-none whitespace-nowrap">
          <span className="font-mono text-[10px] sm:text-[11px] font-black tracking-wider uppercase">
            {tapeLabel}
          </span>
        </div>

        {/* Optional Corner Secondary Tape */}
        {secondaryTape && (
          <div className="hidden sm:flex absolute -top-3 right-5 px-2.5 py-0.5 bg-inverse-surface text-inverse-on-surface border border-on-surface shadow-[2px_2px_0px_var(--color-on-surface)] rotate-3 pointer-events-none">
            <span className="font-mono text-[9px] font-black tracking-widest uppercase">
              {secondaryTape}
            </span>
          </div>
        )}

        {children}
      </main>
    </div>
  );
};

export default AuthShell;
