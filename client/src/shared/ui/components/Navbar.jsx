import React, { useEffect, useState } from "react";
import {
  RiSunLine,
  RiMoonLine,
  RiUserFill,
  RiMenuLine,
  RiCloseLine,
} from "@remixicon/react";
import { NavLink, Link, useNavigate } from "react-router";
import useNavbar from "../../hooks/useNavbar";

const Navbar = React.memo(({ isDark: propIsDark, onToggleTheme: propOnToggleTheme, onNavigate }) => {
  const { NAV_ITEMS, handle, archetype, isAuthenticated, isProfileComplete, isDark: hookIsDark, toggleTheme: hookToggleTheme } = useNavbar();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDark = propIsDark !== undefined ? propIsDark : hookIsDark;
  const onToggleTheme = propOnToggleTheme || hookToggleTheme;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-gutter lg:px-gutter-desktop pt-2.5 pb-1 pointer-events-none">
      <div className="w-full flex items-center pointer-events-auto">
        {/* Left Interlocking Brand Module */}
        <Link
          to="/"
          className="btn-brutal focus-brutal relative z-20 shrink-0 flex flex-col items-center justify-center bg-surface-container-lowest border-2 border-on-surface rounded-xl px-3 sm:px-4 py-1.5 shadow-[4px_4px_0px_var(--color-on-surface)] hover:-translate-y-0.5 transition-transform"
          title="ARC Home"
          aria-label="ARC Home"
        >
          <img
            src={isDark ? "/arc_dark_logo.png" : "/arc_logo.png"}
            alt="ARC - Loop & Level Up"
            className="h-15 sm:h-20 w-auto object-contain"
          />
        </Link>

        {/* Right Connected Console Bar */}
        <div className="relative z-10 flex-1 min-w-0 -ml-2 pl-4 sm:pl-5 pr-2 sm:pr-3 py-1.5 sm:py-2 bg-surface-container-lowest/95 backdrop-blur-md border-2 border-on-surface rounded-r-xl shadow-[4px_4px_0px_var(--color-on-surface)] flex items-center justify-between gap-2 sm:gap-3">
          {/* Desktop Navigation Pills */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                end={item.id !== "learn"}
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  `btn-brutal px-3 py-1.5 rounded-lg border-2 border-on-surface uppercase tracking-wider cursor-pointer font-label-md text-[11px] whitespace-nowrap ${
                    isActive
                      ? "bg-primary-container text-on-primary-fixed font-black shadow-[3px_3px_0px_var(--color-on-surface)] -translate-y-0.5"
                      : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-high shadow-[2px_2px_0px_var(--color-on-surface)]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls: Theme Pill + @handle Archetype Pill + Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 ml-auto">
            {/* Rounded Theme Pill */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="btn-brutal flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-surface-container border-2 border-on-surface text-on-surface shadow-[2px_2px_0px_var(--color-on-surface)] font-mono text-[10px] sm:text-[11px] uppercase font-bold hover:bg-surface-container-high cursor-pointer"
              title="Toggle Light / Dark theme"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? (
                <>
                  <RiSunLine className="w-3.5 h-3.5 text-[#FFE500] shrink-0" />
                  <span className="hidden sm:inline">LIGHT</span>
                </>
              ) : (
                <>
                  <RiMoonLine className="w-3.5 h-3.5 text-on-surface shrink-0" />
                  <span className="hidden sm:inline">DARK</span>
                </>
              )}
            </button>

            {/* User Handle + Hot-Pink Archetype Pill */}
            <button
              type="button"
              onClick={() => {
                if (typeof onNavigate === "function") {
                  onNavigate("login");
                } else if (!isAuthenticated) {
                  navigate("/login");
                } else if (!isProfileComplete) {
                  navigate("/complete-profile");
                } else {
                  navigate("/main");
                }
              }}
              className="btn-brutal flex items-center gap-1.5 sm:gap-2 bg-surface-container-lowest px-2 sm:px-2.5 py-1 rounded-lg border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] cursor-pointer hover:bg-surface-container"
              title={!isAuthenticated ? "Login to ARC" : !isProfileComplete ? "Complete your profile" : "Open Vision Board"}
              aria-label={!isAuthenticated ? "Login to ARC" : `Profile ${handle || "Setup"}, ${archetype || ""}`}
            >
              <span className="md:hidden rounded-full bg-primary flex items-center justify-center p-1 shrink-0">
                <RiUserFill className="w-3 h-3 text-on-primary" />
              </span>

              <span className="hidden md:inline font-code-md text-xs font-bold text-on-surface truncate max-w-[120px]">
                {handle || "@dev_handle"}
              </span>

              {archetype && (
                <span className="hidden lg:inline-flex items-center px-2 py-0.5 rounded-md bg-secondary-container text-on-secondary-container font-code-md text-[9px] font-black uppercase tracking-wider border border-on-surface shrink-0">
                  {archetype}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="btn-brutal xl:hidden flex items-center justify-center p-1.5 rounded-lg bg-surface-container-lowest border-2 border-on-surface text-on-surface shadow-[2px_2px_0px_var(--color-on-surface)] hover:bg-surface-container cursor-pointer font-mono"
              aria-label={mobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              title="Toggle Console Menu"
            >
              {mobileMenuOpen ? (
                <RiCloseLine className="w-4 h-4 text-secondary" />
              ) : (
                <RiMenuLine className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Floating Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden pointer-events-auto animate-drawer-enter mt-2 bg-surface-container-lowest border-2 border-on-surface rounded-xl p-3 shadow-[5px_5px_0px_var(--color-on-surface)] max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain bg-blue-600"
        >
          {(handle || archetype) && (
            <div className="md:hidden flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-on-surface/15">
              <span className="font-code-md text-xs font-bold text-on-surface truncate">
                {handle || "@dev_handle"}
              </span>
              {archetype && (
                <span className="px-2 py-0.5 rounded-md bg-secondary-container text-on-secondary-container font-code-md text-[9px] font-black border border-on-surface uppercase shrink-0">
                  {archetype}
                </span>
              )}
            </div>
          )}

          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                end={item.id !== "learn"}
                key={item.id}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `btn-brutal px-3 py-2 rounded-lg border-2 border-on-surface uppercase tracking-wider font-mono text-xs flex items-center justify-between ${
                    isActive
                      ? "bg-primary-container text-on-primary-fixed font-black shadow-[3px_3px_0px_var(--color-on-surface)] -translate-y-0.5"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container shadow-[2px_2px_0px_var(--color-on-surface)]"
                  }`
                }
              >
                <span className="flex items-center gap-1.5 font-bold">
                  <span className="text-secondary font-black">&gt;</span>
                  <span>{item.label}</span>
                </span>
                <span className="font-mono text-[9px] opacity-70 tracking-widest font-bold">[EXEC]</span>
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
});

export default Navbar;
