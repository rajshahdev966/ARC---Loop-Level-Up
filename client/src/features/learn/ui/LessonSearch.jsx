import { memo, useRef, useState, useImperativeHandle, useMemo } from "react";
import { RiCloseLine as X } from "@remixicon/react";
import { findLessons } from "../state/lesson";
export default memo(function LessonSearch({ ref, go, marks }) {
  const dialog = useRef(null);
  const [visible, setVisible] = useState(false);
  const [filter, setFilter] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  useImperativeHandle(
    ref,
    () => ({
      show(saved) {
        setVisible(true);
        setFilter("");
        setSavedOnly(saved);
        dialog.current.showModal();
        dialog.current.querySelector("input").focus();
      },
      close: () => dialog.current.close(),
      isOpen: () => dialog.current.open,
    }),
    [],
  );
  const results = useMemo(
    () => findLessons(filter, savedOnly, marks),
    [filter, savedOnly, marks],
  );
  return (
    <dialog
      onClose={() => setVisible(false)}
      aria-label={savedOnly ? "Saved lessons" : "All lessons"}
      ref={dialog}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
    >
      <div className="modal">
        <div className="flex justify-between items-center">
          <h2>{savedOnly ? "Saved lessons" : "All lessons"}</h2>
          <button
            className="icon"
            aria-label="Close"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
        <input
          autoFocus
          placeholder="Find a lesson or chapter"
          aria-label="Filter lessons"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results.length) {
              e.preventDefault();
              go(results[0]);
            }
          }}
        />
        <div className="results">
          {visible &&
            results.map((l) => (
              <button key={l.id} onClick={() => go(l)}>
                {l.title}
                <small>{l.chapter}</small>
              </button>
            ))}
          {!results.length && (
            <p>
              {savedOnly && !marks.length
                ? "Use the bookmark beside a lesson title to save it here."
                : "No matching lessons."}
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
});
