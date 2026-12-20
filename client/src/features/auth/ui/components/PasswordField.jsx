import React, { useState } from "react";
import { RiCheckLine, RiEyeLine, RiEyeOffLine } from "@remixicon/react";

export const evaluatePasswordStrength = (password = "") => {
  const checks = [
    { id: "len", label: "8+ chars", passed: password.length >= 8 },
    { id: "upper", label: "Uppercase", passed: /[A-Z]/.test(password) },
    { id: "lower", label: "Lowercase", passed: /[a-z]/.test(password) },
    { id: "num", label: "Number", passed: /[0-9]/.test(password) },
  ];

  const score = checks.filter((c) => c.passed).length;
  const levels = [
    { label: "EMPTY", barClass: "bg-surface-container-highest" },
    { label: "WEAK", barClass: "bg-error" },
    { label: "FAIR", barClass: "bg-secondary-container" },
    { label: "GOOD", barClass: "bg-tertiary" },
    { label: "STRONG", barClass: "bg-primary-container" },
  ];

  return {
    checks,
    score,
    level: levels[score],
    isValid: score === 4,
  };
};

const PasswordField = ({
  id,
  label = "Password",
  value,
  onChange,
  placeholder = "Enter password",
  autoComplete = "current-password",
  error = "",
  showStrength = false,
  labelBadgeClass = "bg-surface-container-high text-on-surface",
}) => {
  const [visible, setVisible] = useState(false);
  const strength = showStrength ? evaluatePasswordStrength(value) : null;

  return (
    <div>
      <label
        htmlFor={id}
        className={`inline-block px-2 py-0.5 mb-1.5 border border-on-surface font-mono text-[11px] font-bold uppercase tracking-wide ${labelBadgeClass}`}
      >
        {label}
      </label>

      <div className="relative flex items-stretch border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] bg-surface-container-low">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          placeholder={placeholder}
          className="focus-brutal flex-1 min-w-0 px-3 py-2.5 bg-transparent font-code-md text-sm font-bold text-on-surface placeholder:text-on-surface-variant/60 outline-none"
        />

        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="btn-brutal px-3 flex items-center justify-center border-l-2 border-on-surface bg-surface-container-high hover:bg-surface-container text-on-surface cursor-pointer shrink-0"
          title={visible ? "Hide password" : "Show password"}
        >
          {visible ? (
            <RiEyeOffLine className="w-4 h-4" />
          ) : (
            <RiEyeLine className="w-4 h-4" />
          )}
        </button>
      </div>

      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 font-mono text-[11px] font-bold text-error">
          {error}
        </p>
      )}

      {showStrength && value.length > 0 && (
        <div className="mt-2.5 p-2.5 bg-surface-container-low border border-on-surface/40">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
              STRENGTH CHECK
            </span>
            <span className="font-mono text-[10px] font-black uppercase tracking-wider text-on-surface">
              {strength.level.label} ({strength.score}/4)
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 mb-2">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`h-1.5 border border-on-surface transition-colors duration-150 ${
                  strength.score >= step
                    ? strength.level.barClass
                    : "bg-surface-container-highest"
                }`}
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {strength.checks.map((item) => (
              <span
                key={item.id}
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 border font-mono text-[10px] font-bold uppercase ${
                  item.passed
                    ? "bg-primary-container text-on-primary-fixed border-on-surface"
                    : "bg-surface-container-lowest text-on-surface-variant border-on-surface/30"
                }`}
              >
                {item.passed && <RiCheckLine className="w-3 h-3" />}
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PasswordField;
