import React from "react";
import { Link } from "react-router";
import { RiArrowRightLine, RiBookOpenLine /* , RiGoogleFill */ } from "@remixicon/react";
import useRegister from "../../hooks/useRegister";
import AuthShell from "../components/AuthShell";
import ArchetypeSelector from "../components/ArchetypeSelector";
import PasswordField from "../components/PasswordField";
import FormErrorBanner from "../components/FormErrorBanner";

const RegisterPage = () => {
  const {
    ARCHETYPES,
    email,
    setEmail,
    handle,
    setHandle,
    password,
    setPassword,
    selectedArchetype,
    setSelectedArchetype,
    isSubmitting,
    formError,
    fieldErrors,
    handleSubmit,
  } = useRegister();

  return (
    <AuthShell
      tapeLabel="NEW_ARC_LOG.JSON"
      secondaryTape="VILLAIN ERA"
      maxWidth="max-w-[560px]"
    >
      <div className="pt-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-tertiary-container text-on-tertiary-container border border-on-surface font-mono text-[10px] font-bold uppercase tracking-wider mb-3">
          <RiBookOpenLine className="w-3.5 h-3.5" />
          <span>SEASON 01 // DSA JOURNAL</span>
        </div>

        <h1 className="font-display-md text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-on-surface leading-tight">
          START YOUR REDEMPTION ARC
        </h1>
        <p className="font-body-md text-on-surface-variant mt-1.5">
          Document your LeetCode war stories, runtime wins, and algorithmic glow-up.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div>
          <label
            htmlFor="register-email"
            className="inline-block px-2 py-0.5 mb-1.5 bg-surface-container-high text-on-surface border border-on-surface font-mono text-[11px] font-bold uppercase tracking-wide"
          >
            Email
          </label>
          <input
            id="register-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "register-email-error" : undefined}
            placeholder="dev@university.edu"
            className="focus-brutal w-full px-3 py-2.5 bg-surface-container-low border-2 border-on-surface font-code-md text-sm font-bold text-on-surface placeholder:text-on-surface-variant/60 shadow-[3px_3px_0px_var(--color-on-surface)]"
          />
          {fieldErrors.email && (
            <p
              id="register-email-error"
              role="alert"
              className="mt-1.5 font-mono text-[11px] font-bold text-error"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-handle"
            className="inline-block px-2 py-0.5 mb-1.5 bg-surface-container-high text-on-surface border border-on-surface font-mono text-[11px] font-bold uppercase tracking-wide"
          >
            Handle
          </label>
          <div className="flex items-stretch border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] bg-surface-container-low">
            <span
              aria-hidden="true"
              className="px-3 flex items-center justify-center bg-surface-container-high border-r-2 border-on-surface font-mono text-sm font-black text-on-surface-variant select-none"
            >
              @
            </span>
            <input
              id="register-handle"
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              autoComplete="username"
              maxLength={30}
              aria-invalid={Boolean(fieldErrors.handle)}
              aria-describedby={fieldErrors.handle ? "register-handle-error" : undefined}
              placeholder="o_one_wizard"
              className="focus-brutal flex-1 min-w-0 px-3 py-2.5 bg-transparent font-code-md text-sm font-bold text-on-surface placeholder:text-on-surface-variant/60 outline-none"
            />
          </div>
          {fieldErrors.handle && (
            <p
              id="register-handle-error"
              role="alert"
              className="mt-1.5 font-mono text-[11px] font-bold text-error"
            >
              {fieldErrors.handle}
            </p>
          )}
        </div>

        <PasswordField
          id="register-password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          placeholder="Create a strong password"
          error={fieldErrors.password}
          showStrength
        />

        <ArchetypeSelector
          archetypes={ARCHETYPES}
          selectedArchetype={selectedArchetype}
          onSelect={setSelectedArchetype}
        />

        <FormErrorBanner id="register-form-error" message={formError} />

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-brutal w-full py-2.5 px-4 bg-primary-container text-on-primary-fixed border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] font-mono text-xs sm:text-sm uppercase font-black tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span>{isSubmitting ? "CLAIMING HANDLE..." : "CLAIM HANDLE & START ARC"}</span>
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
          to="/login"
          className="focus-brutal font-mono text-xs font-bold text-on-surface hover:text-secondary underline underline-offset-4"
        >
          Already have an ARC? Login -&gt;
        </Link>
      </div>
    </AuthShell>
  );
};

export default RegisterPage;
