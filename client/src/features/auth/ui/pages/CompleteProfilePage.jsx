import React from "react";
import { RiArrowRightLine, RiGoogleFill, RiUserSmileLine } from "@remixicon/react";
import useCompleteProfile from "../../hooks/useCompleteProfile";
import AuthShell from "../components/AuthShell";
import ArchetypeSelector from "../components/ArchetypeSelector";
import FormErrorBanner from "../components/FormErrorBanner";

const CompleteProfilePage = () => {
  const {
    ARCHETYPES,
    email,
    handle,
    setHandle,
    selectedArchetype,
    setSelectedArchetype,
    isSubmitting,
    formError,
    fieldErrors,
    handleSubmit,
  } = useCompleteProfile();

  return (
    <AuthShell
      tapeLabel="PROFILE_SETUP.JSON"
      secondaryTape="STEP 02"
      maxWidth="max-w-[560px]"
    >
      <div className="pt-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-tertiary-container text-on-tertiary-container border border-on-surface font-mono text-[10px] font-bold uppercase tracking-wider mb-3">
          <RiUserSmileLine className="w-3.5 h-3.5" />
          <span>IDENTITY // FINAL_STEP</span>
        </div>

        <h1 className="font-display-md text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-on-surface leading-tight">
          CLAIM YOUR DEV HANDLE
        </h1>
        <p className="font-body-md text-on-surface-variant mt-1.5">
          Pick a unique handle and your dev archetype badge to unlock your ARC Vision Board.
        </p>

        {email && (
          <div className="mt-3 inline-flex items-center gap-2 px-2.5 py-1 bg-surface-container-high border border-on-surface font-mono text-[11px] font-bold text-on-surface max-w-full">
            <RiGoogleFill className="w-3.5 h-3.5 text-secondary shrink-0" />
            <span className="truncate">{email}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div>
          <label
            htmlFor="complete-handle"
            className="inline-block px-2 py-0.5 mb-1.5 bg-primary-container text-on-primary-fixed border border-on-surface font-mono text-[11px] font-black uppercase tracking-wide"
          >
            Unique Handle
          </label>
          <div className="flex items-stretch border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] bg-surface-container-low">
            <span
              aria-hidden="true"
              className="px-3 flex items-center justify-center bg-surface-container-high border-r-2 border-on-surface font-mono text-sm font-black text-on-surface-variant select-none"
            >
              @
            </span>
            <input
              id="complete-handle"
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              autoComplete="username"
              maxLength={30}
              aria-invalid={Boolean(fieldErrors.handle)}
              aria-describedby={fieldErrors.handle ? "complete-handle-error" : undefined}
              placeholder="o_one_wizard"
              className="focus-brutal flex-1 min-w-0 px-3 py-2.5 bg-transparent font-code-md text-sm font-bold text-on-surface placeholder:text-on-surface-variant/60 outline-none"
            />
          </div>
          {fieldErrors.handle && (
            <p
              id="complete-handle-error"
              role="alert"
              className="mt-1.5 font-mono text-[11px] font-bold text-error"
            >
              {fieldErrors.handle}
            </p>
          )}
        </div>

        <ArchetypeSelector
          archetypes={ARCHETYPES}
          selectedArchetype={selectedArchetype}
          onSelect={setSelectedArchetype}
        />

        <FormErrorBanner id="complete-profile-error" message={formError} />

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-brutal w-full py-2.5 px-4 bg-primary-container text-on-primary-fixed border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] font-mono text-xs sm:text-sm uppercase font-black tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span>{isSubmitting ? "SAVING PROFILE..." : "LOCK IN HANDLE & ENTER"}</span>
          {!isSubmitting && <RiArrowRightLine className="w-4 h-4" />}
        </button>
      </form>
    </AuthShell>
  );
};

export default CompleteProfilePage;
