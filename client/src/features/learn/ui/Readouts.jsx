import { memo } from "react";
import {
  RiBarChartLine as ChartNoAxesColumn,
  RiCodeSSlashLine as Code2,
} from "@remixicon/react";
export default memo(function Readouts({ step, lesson }) {
  const { memory, order, cost, search, facts } = step;
  let rows = facts?.rows ?? [];
  if (memory)
    rows = memory.rows.map((x) => ({
      label: x.addr,
      detail: x.addr === memory.head ? "Head" : "",
      value: x.value + " → " + (x.next ?? "null"),
      active: !!x.mark,
    }));
  if (order)
    rows = [
      { label: "Joined", value: order.joined.join(", ") || "—" },
      { label: "Left", value: order.left.join(", ") || "—" },
    ];
  if (cost) rows = [{ label: cost.op, value: cost.moved + " moved" }];
  if (search)
    rows = [
      { label: "Checks", value: search.looks },
      { label: "Found at", value: search.found ?? "—" },
    ];
  return (
    <>
      {lesson.code && (
        <details
          className="paper details algorithm"
          open={!!step.lines?.length}
        >
          <summary>
            <Code2 size={18} />
            Pseudocode
          </summary>
          {lesson.code.map((line, i) => (
            <div
              key={i}
              className={
                "code " + (step.lines?.includes(i + 1) ? "selected" : "")
              }
            >
              <span>{i + 1}</span>
              <code>{line}</code>
            </div>
          ))}
        </details>
      )}
      {(!!rows.length || facts?.note) && (
        <section className="paper details">
          <h3>
            <ChartNoAxesColumn size={19} />
            {lesson.id === "big-o"
              ? "Operation count"
              : memory
                ? "Memory"
                : lesson.id === "recursion"
                  ? "Who is waiting"
                  : "Live values"}
          </h3>
          {rows.map((row, i) => (
            <div className={"fact " + (row.active ? "selected" : "")} key={i}>
              <b>{row.label}</b>
              <small>{row.detail}</small>
              <span key={JSON.stringify(row)}>
                {row.chips?.map((chip, j) => (
                  <em key={j} className={chip.tone}>
                    {chip.text}
                  </em>
                )) ?? row.value}
              </span>
            </div>
          ))}
          {facts?.note && <p>{facts.note}</p>}
        </section>
      )}
    </>
  );
});
