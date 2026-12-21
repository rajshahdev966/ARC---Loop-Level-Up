import React from "react";
import { Link } from "react-router";
import { RiArrowLeftLine, RiShieldCheckLine, RiFileTextLine } from "@remixicon/react";
import Navbar from "../../../../shared/ui/components/Navbar";
import Footer from "../../../../shared/ui/components/Footer";

const LegalDocumentLayout = ({
  badge,
  title,
  lastUpdated,
  summary,
  otherDocPath,
  otherDocLabel,
  children,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-canvas-bg text-on-surface">
      <Navbar />

      <main className="flex-1 w-full max-w-3xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <RiArrowLeftLine className="w-4 h-4" />
            <span>Back to ARC</span>
          </Link>

          <Link
            to={otherDocPath}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-on-surface underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            {otherDocPath === "/privacy" ? (
              <RiShieldCheckLine className="w-4 h-4" />
            ) : (
              <RiFileTextLine className="w-4 h-4" />
            )}
            <span>Read {otherDocLabel}</span>
          </Link>
        </div>

        <article className="bg-surface-container-lowest border-2 border-on-surface rounded-2xl p-6 sm:p-10 shadow-[4px_4px_0px_var(--color-on-surface)]">
          <header className="pb-6 mb-8 border-b border-on-surface/15">
            <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-primary-container text-on-primary-fixed border border-on-surface mb-4">
              {badge}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-on-surface mb-3">
              {title}
            </h1>
            <p className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">
              Last Updated: {lastUpdated}
            </p>
            {summary && (
              <p className="mt-4 text-base leading-relaxed text-on-surface-variant">
                {summary}
              </p>
            )}
          </header>

          <div className="space-y-8 text-[15px] sm:text-base leading-relaxed text-on-surface/90">
            {children}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default LegalDocumentLayout;
