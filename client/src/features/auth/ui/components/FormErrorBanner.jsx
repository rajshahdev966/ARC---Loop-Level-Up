import React from "react";
import { RiErrorWarningLine } from "@remixicon/react";

const FormErrorBanner = ({ id, message }) => {
  if (!message) return null;

  return (
    <div
      id={id}
      role="alert"
      className="flex items-start gap-2 p-2.5 bg-error-container text-on-error-container border-2 border-on-surface shadow-[2px_2px_0px_var(--color-on-surface)] font-mono text-xs font-bold"
    >
      <RiErrorWarningLine className="w-4 h-4 shrink-0 mt-0.5" />
      <span>{message}</span>
    </div>
  );
};

export default FormErrorBanner;
