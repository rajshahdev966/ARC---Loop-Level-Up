import React, { memo } from "react";
import { Link } from "react-router";
import { RiArrowRightUpLine, RiTerminalBoxLine } from "@remixicon/react";

const FooterContent = () => (
  <div className="bg-surface-container-lowest border-2 border-on-surface shadow-[6px_6px_0px_var(--color-on-surface)] p-6 sm:p-8">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b-2 border-dashed border-on-surface/20">
      {/* Brand & Vibe Callout */}
      <div className="md:col-span-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4FF00] text-[#111116] border-2 border-on-surface shadow-[2px_2px_0px_#111116] font-mono text-xs font-black uppercase">
          <RiTerminalBoxLine className="w-4 h-4" />
          <span>ARC — LOOP &amp; LEVEL UP</span>
        </div>

        <p className="font-display font-bold text-lg sm:text-xl text-on-surface leading-snug max-w-md">
          Every senior dev started in their O(n³) villain era. Log the pain,
          learn the pattern, keep shipping.
        </p>

        <p className="font-body text-sm text-on-surface-variant max-w-md">
          Interactive DSA visualizations, multi-approach problem logs, and a 3D
          sticky wall for the edge cases you refuse to forget twice.
        </p>
      </div>

      {/* Workspace Links */}
      <div className="md:col-span-3 space-y-3">
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-on-surface-variant">
          Workspace
        </h3>
        <ul className="space-y-2.5 font-body text-sm font-semibold text-on-surface">
          <li>
            <Link
              to="/"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/main/learn"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              Learn DSA
              <RiArrowRightUpLine className="w-3.5 h-3.5 text-on-surface-variant" />
            </Link>
          </li>
          <li>
            <Link
              to="/main"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              Vision Board
              <RiArrowRightUpLine className="w-3.5 h-3.5 text-on-surface-variant" />
            </Link>
          </li>
          <li>
            <Link
              to="/main/sticky"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              Sticky Wall
              <RiArrowRightUpLine className="w-3.5 h-3.5 text-on-surface-variant" />
            </Link>
          </li>
        </ul>
      </div>

      {/* Legal & Account Links */}
      <div className="md:col-span-3 space-y-3">
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-on-surface-variant">
          Account &amp; Legal
        </h3>
        <ul className="space-y-2.5 font-body text-sm font-semibold text-on-surface">
          <li>
            <Link to="/login" className="hover:underline underline-offset-4">
              Login
            </Link>
          </li>
          <li>
            <Link to="/register" className="hover:underline underline-offset-4">
              Create Account
            </Link>
          </li>
          <li>
            <Link to="/tac" className="hover:underline underline-offset-4">
              Terms &amp; Conditions
            </Link>
          </li>
          <li>
            <Link to="/privacy" className="hover:underline underline-offset-4">
              Privacy Policy
            </Link>
          </li>
        </ul>
      </div>
    </div>

  </div>
);

const Footer = ({ embedded = false }) => {
  if (embedded) {
    return (
      <div className="bg-surface-container-lowest p-5 sm:p-8 border-t-2 border-on-surface">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 pb-6 sm:pb-8 border-b-2 border-dashed border-on-surface/20">
          <div className="md:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4FF00] text-[#111116] border-2 border-on-surface shadow-[2px_2px_0px_#111116] font-mono text-xs font-black uppercase">
              <RiTerminalBoxLine className="w-4 h-4" />
              <span>ARC — LOOP &amp; LEVEL UP</span>
            </div>
            <p className="font-display font-bold text-lg sm:text-xl text-on-surface leading-snug max-w-md">
              Every senior dev had an O(n²) villain era. Log the pain, learn the pattern, lock in.
            </p>
            <p className="font-body text-sm text-on-surface-variant max-w-md">
              Visual DSA lessons, brute-force-to-optimal problem logs, and a 3D sticky wall for the traps you refuse to fall for twice.
            </p>
          </div>
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Workspace
            </h3>
            <ul className="space-y-2.5 font-body text-sm font-semibold text-on-surface">
              <li>
                <Link to="/" className="hover:underline underline-offset-4">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/main/learn"
                  className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                >
                  Learn DSA
                  <RiArrowRightUpLine className="w-3.5 h-3.5 text-on-surface-variant" />
                </Link>
              </li>
              <li>
                <Link
                  to="/main"
                  className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                >
                  Vision Board
                  <RiArrowRightUpLine className="w-3.5 h-3.5 text-on-surface-variant" />
                </Link>
              </li>
              <li>
                <Link
                  to="/main/sticky"
                  className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                >
                  Sticky Wall
                  <RiArrowRightUpLine className="w-3.5 h-3.5 text-on-surface-variant" />
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Account &amp; Legal
            </h3>
            <ul className="space-y-2.5 font-body text-sm font-semibold text-on-surface">
              <li>
                <Link to="/login" className="hover:underline underline-offset-4">
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="hover:underline underline-offset-4"
                >
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/tac" className="hover:underline underline-offset-4">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="hover:underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
       </div>
    );
  }

  return (
    <footer className="w-full px-gutter lg:px-gutter-desktop pt-12 pb-10 mt-10 border-t-2 border-on-surface/15">
      <div className="max-w-7xl mx-auto">
        <FooterContent />
      </div>
    </footer>
  );
};

export default memo(Footer);
