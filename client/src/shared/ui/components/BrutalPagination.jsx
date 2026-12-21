import React, { memo } from "react";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";

const getVisiblePages = (currentPage, totalPages) => {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push("ellipsis-left");
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }
  if (end < totalPages - 1) pages.push("ellipsis-right");
  pages.push(totalPages);

  return pages;
};

const BrutalPagination = ({
  page,
  totalPages,
  totalItems,
  limit,
  isFetching = false,
  onPageChange,
  itemLabel = "LOGS",
}) => {
  if (!totalPages || totalPages <= 1) return null;

  const visiblePages = getVisiblePages(page, totalPages);
  const startIdx = totalItems === 0 ? 0 : (page - 1) * limit + 1;
  const endIdx = Math.min(page * limit, totalItems);

  const handleSelectPage = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page || isFetching) {
      return;
    }
    onPageChange(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Pagination"
      className="w-full mt-space-lg mb-space-md flex flex-col sm:flex-row items-center justify-between gap-3 bg-surface-container-low border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] px-4 py-3"
    >
      <div className="font-mono text-[11px] uppercase font-bold text-on-surface-variant flex items-center gap-2">
        <span className="px-2 py-0.5 bg-surface-container-lowest border border-on-surface text-on-surface font-black">
          PAGE {page}/{totalPages}
        </span>
        <span>
          SHOWING {startIdx}-{endIdx} OF {totalItems} {itemLabel}
        </span>
      </div>

      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        <button
          type="button"
          onClick={() => handleSelectPage(page - 1)}
          disabled={page <= 1 || isFetching}
          aria-label="Previous page"
          className="btn-brutal inline-flex items-center gap-1 px-2.5 py-1.5 border-2 border-on-surface bg-surface-container-lowest text-on-surface font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--color-on-surface)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <RiArrowLeftSLine className="w-4 h-4" />
          <span className="hidden sm:inline">PREV</span>
        </button>

        {visiblePages.map((entry) => {
          if (typeof entry !== "number") {
            return (
              <span
                key={entry}
                aria-hidden="true"
                className="px-1.5 font-mono text-xs font-black text-on-surface-variant select-none"
              >
                ...
              </span>
            );
          }

          const isCurrent = entry === page;
          return (
            <button
              key={entry}
              type="button"
              onClick={() => handleSelectPage(entry)}
              disabled={isFetching}
              aria-label={`Page ${entry}`}
              aria-current={isCurrent ? "page" : undefined}
              className={`btn-brutal min-w-[34px] h-[34px] px-2 border-2 border-on-surface font-mono text-xs font-black shadow-[2px_2px_0px_var(--color-on-surface)] cursor-pointer transition-all ${
                isCurrent
                  ? "bg-primary-container text-on-primary-fixed -translate-y-0.5 shadow-[3px_3px_0px_var(--color-on-surface)]"
                  : "bg-surface-container-lowest text-on-surface hover:bg-surface-container"
              }`}
            >
              {entry}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => handleSelectPage(page + 1)}
          disabled={page >= totalPages || isFetching}
          aria-label="Next page"
          className="btn-brutal inline-flex items-center gap-1 px-2.5 py-1.5 border-2 border-on-surface bg-surface-container-lowest text-on-surface font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_var(--color-on-surface)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <span className="hidden sm:inline">NEXT</span>
          <RiArrowRightSLine className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
};

export default memo(BrutalPagination);
