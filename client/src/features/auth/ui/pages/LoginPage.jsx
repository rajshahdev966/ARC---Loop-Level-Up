import React from "react";
import { Link } from "react-router";
import { RiArrowRightLine, /* RiGoogleFill, */ RiTerminalBoxLine } from "@remixicon/react";
import useLogin from "../../hooks/useLogin";
import AuthShell from "../components/AuthShell";
import PasswordField from "../components/PasswordField";
import FormErrorBanner from "../components/FormErrorBanner";

const LoginPage = () => {
  const {
    mode,
    setMode,
    identifier,
    setIdentifier,
    password,
    setPassword,
    rememberTerminal,
    setRememberTerminal,
    isSubmitting,
    formError,
    fieldErrors,
    handleSubmit,
  } = useLogin();

  return (
    <AuthShell tapeLabel="TERMINAL_01" maxWidth="max-w-[460px]">
      <div className="pt-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-surface-container-high border border-on-surface font-mono text-[10px] font-bold uppercase tracking-wider text-on-surface mb-3">
          <RiTerminalBoxLine className="w-3.5 h-3.5 text-secondary" />
          <span>AUTH // SESSION_INIT</span>
        </div>

        <h1 className="font-display-md text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-on-surface leading-tight">
          WELCOME BACK, OPERATOR
        </h1>
        <p className="font-body-md text-on-surface-variant mt-1.5">
          Sign in with your handle or email and password to resume your ARC session.
        </p>
      </div>

      {/* Mode Switcher: @HANDLE | EMAIL */}
      <div
        role="group"
        aria-label="Login method"
        className="mt-5 grid grid-cols-2 gap-1.5 p-1 bg-surface-container-high border-2 border-on-surface"
      >
        <button
          type="button"
          aria-pressed={mode === "handle"}
          onClick={() => setMode("handle")}
          className={`btn-brutal py-1.5 font-mono text-xs uppercase tracking-wider cursor-pointer ${
            mode === "handle"
              ? "bg-primary-container text-on-primary-fixed font-black border-2 border-on-surface shadow-[2px_2px_0px_var(--color-on-surface)]"
              : "text-on-surface-variant font-bold hover:text-on-surface border-2 border-transparent"
          }`}
        >
          @HANDLE
        </button>

        <button
          type="button"
          aria-pressed={mode === "email"}
          onClick={() => setMode("email")}
          className={`btn-brutal py-1.5 font-mono text-xs uppercase tracking-wider cursor-pointer ${
            mode === "email"
              ? "bg-primary-container text-on-primary-fixed font-black border-2 border-on-surface shadow-[2px_2px_0px_var(--color-on-surface)]"
              : "text-on-surface-variant font-bold hover:text-on-surface border-2 border-transparent"
          }`}
        >
          EMAIL
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div>
          <label
            htmlFor="login-identifier"
            className="inline-block px-2 py-0.5 mb-1.5 bg-primary-container text-on-primary-fixed border border-on-surface font-mono text-[11px] font-black uppercase tracking-wide"
          >
            {mode === "email" ? "Email Address" : "@Handle"}
          </label>

          <input
            id="login-identifier"
            type={mode === "email" ? "email" : "text"}
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            autoComplete={mode === "email" ? "email" : "username"}
            aria-invalid={Boolean(fieldErrors.identifier)}
            aria-describedby={fieldErrors.identifier ? "login-identifier-error" : undefined}
            placeholder={mode === "email" ? "operator@arc.dev" : "@o_one_wizard"}
            className="focus-brutal w-full px-3 py-2.5 bg-surface-container-low border-2 border-on-surface font-code-md text-sm font-bold text-on-surface placeholder:text-on-surface-variant/60 shadow-[3px_3px_0px_var(--color-on-surface)]"
          />

          {fieldErrors.identifier && (
            <p
              id="login-identifier-error"
              role="alert"
              className="mt-1.5 font-mono text-[11px] font-bold text-error"
            >
              {fieldErrors.identifier}
            </p>
          )}
        </div>

        <PasswordField
          id="login-password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          placeholder="Enter your password"
          error={fieldErrors.password}
        />

        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={rememberTerminal}
            onChange={(e) => setRememberTerminal(e.target.checked)}
            className="w-4 h-4 accent-[#506600] border-2 border-on-surface cursor-pointer"
          />
          <span className="font-mono text-xs text-on-surface-variant font-medium">
            Remember this terminal (7 days)
          </span>
        </label>

        <FormErrorBanner id="login-form-error" message={formError} />

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-brutal w-full py-2.5 px-4 bg-primary-container text-on-primary-fixed border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] font-mono text-xs sm:text-sm uppercase font-black tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span>{isSubmitting ? "INITIALIZING SESSION..." : "ENTER WAR ROOM"}</span>
          {!isSubmitting && <RiArrowRightLine className="w-4 h-4" />}
        </button>
      </form>

      {/* <div className="mt-4">
        <div className="relative flex items-center justify-center my-3">
          <div className="w-full border-t border-dashed border-on-surface/30" />
          <span className="px-2 bg-surface-container-lowest font-mono text-[10px] font-bold uppercase text-on-surface-variant">
            OR
          </span>
        </div>

        <a
          href="/api/auth/google"
          className="btn-brutal focus-brutal w-full py-2.5 px-4 bg-surface-container-low hover:bg-surface-container text-on-surface border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] font-mono text-xs uppercase font-black tracking-wider flex items-center justify-center gap-2"
        >
          <RiGoogleFill className="w-4 h-4 text-secondary" />
          <span>CONTINUE WITH GOOGLE</span>
        </a>
      </div> */}

      <div className="mt-6 pt-4 border-t border-dashed border-on-surface/30 text-center">
        <Link
          to="/register"
          className="focus-brutal font-mono text-xs font-bold text-on-surface hover:text-secondary underline underline-offset-4"
        >
          New to ARC? Claim your handle -&gt;
        </Link>
      </div>
    </AuthShell>
  );
};

export default LoginPage;
