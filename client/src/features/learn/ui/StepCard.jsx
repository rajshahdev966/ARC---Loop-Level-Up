import { memo } from "react";
import { RiAlertLine, RiLightbulbLine } from "@remixicon/react";

const StepText = memo(function StepText({ step }) {
  const Icon = step.note?.icon === "alert" ? RiAlertLine : RiLightbulbLine;
  return (
    <>
      <h2>{step.label}</h2>
      {step.body.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
      {step.note && (
        <div className="tip">
          <strong>
            <Icon size={17} />
            {step.note.title}
          </strong>
          {step.note.text}
        </div>
      )}
    </>
  );
});

export default memo(function StepCard({ steps, index }) {
  return (
    <div className="explanation" aria-live="polite" aria-atomic="true">
      <div className="flex items-center justify-between gap-2">
        <span className="stamp" key={steps[index].kind}>{steps[index].kind}</span>
        <span className="mono">
          STEP {index + 1} / {steps.length}
        </span>
      </div>
      {/* Sharing one grid cell keeps controls stationary as step lengths vary. */}
      <div className="step-pages">
        {steps.map((step, i) => (
          <div
            key={i}
            className="step-page"
            data-position={i < index ? "before" : i > index ? "after" : "current"}
            aria-hidden={i !== index}
            inert={i !== index}
          >
            <StepText step={step} />
          </div>
        ))}
      </div>
    </div>
  );
});
