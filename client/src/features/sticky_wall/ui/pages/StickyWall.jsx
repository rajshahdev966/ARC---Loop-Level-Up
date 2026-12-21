import React, { useContext } from "react";
import { RiAddCircleLine, RiStickyNoteLine } from "@remixicon/react";
import Navbar from "../../../../shared/ui/components/Navbar";
import Footer from "../../../../shared/ui/components/Footer";
import BrutalPagination from "../../../../shared/ui/components/BrutalPagination";
import NoteModal from "../components/NoteModal";
import ActionButtons from "../components/ActionButtons";
import StickyWallHeader from "../components/StickyWallHeader";
import StickyNote from "../components/StickyNote";
import StickyNoteSkeleton from "../components/StickyNoteSkeleton";
import { StickyNotesContext } from "../../../../config/StickyNoteContext";

const StickyWall = () => {
  const {
    flippedCards,
    showModal,
    setShowModal,
    filteredNotes,
    pagination,
    isLoading,
    isFetching,
    page,
    setPage,
    filterType,
    setFilterType,
  } = useContext(StickyNotesContext);

  const hasAnyNotes = (pagination?.totalAll || 0) > 0;

  return (
    <div className="min-h-screen flex flex-col bg-canvas-bg desk-grid text-on-surface font-body-md text-body-md selection:bg-primary-container selection:text-on-primary-fixed">
      {/* Top Header */}
      <Navbar />

      <main className="w-full pt-24 bg-transparent flex-1">
        <div className="flex flex-col w-full px-gutter lg:px-gutter-desktop pb-space-xl">
          {/* Board Header & Sharpie Marginalia */}
          <div className="relative w-full pt-space-md mb-space-lg">
            <div className="bg-surface-container-lowest p-space-md lg:p-space-lg shadow-[6px_6px_0px_var(--color-on-surface)] relative overflow-hidden border-[3px] border-on-surface">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
                <StickyWallHeader />

                {/* Action Buttons */}
                <ActionButtons />
              </div>
            </div>
          </div>

          {/* Interactive Scrapboard Grid, Loading Skeleton, or Empty State */}
          {isLoading ? (
            <StickyNoteSkeleton count={6} />
          ) : filteredNotes?.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10 pt-space-sm items-start">
                {filteredNotes.map((note) => {
                  const isFlipped = flippedCards[note.id];
                  return (
                    <StickyNote key={note.id} isFlipped={isFlipped} note={note} />
                  );
                })}
              </div>

              <BrutalPagination
                page={page}
                totalPages={pagination.totalPages}
                totalItems={pagination.totalItems}
                limit={pagination.limit}
                isFetching={isFetching}
                onPageChange={setPage}
                itemLabel="NOTES"
              />
            </>
          ) : (
            <div className="animate-brutal-enter max-w-xl mx-auto my-8 bg-surface-container-lowest border-[3px] border-dashed border-on-surface shadow-[6px_6px_0px_var(--color-on-surface)] p-space-lg text-center">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-primary-container text-on-primary-fixed border border-on-surface font-label-sm uppercase font-black mb-3">
                <RiStickyNoteLine className="w-3.5 h-3.5" />
                <span>{hasAnyNotes ? `0 ${filterType} NOTES` : "EMPTY WALL"}</span>
              </div>

              <h3 className="font-headline-lg text-on-surface mb-2">
                {hasAnyNotes
                  ? "No sticky notes in this filter"
                  : "Pin your first trauma dump or win"}
              </h3>

              <p className="font-body-md text-on-surface-variant mb-5">
                {hasAnyNotes
                  ? "Switch back to all notes or pin a new lesson."
                  : "Capture quick O(1) insights, edge-case traps, and reusable code snippets on flippable cards."}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {hasAnyNotes && (
                  <button
                    type="button"
                    onClick={() => setFilterType("ALL")}
                    className="btn-brutal px-4 py-2 bg-surface-container-high text-on-surface border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] font-mono text-xs uppercase font-bold cursor-pointer"
                  >
                    SHOW ALL NOTES
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowModal(true)}
                  className="btn-brutal inline-flex items-center gap-2 px-4 py-2 bg-primary-container text-on-primary-fixed border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] font-mono text-xs uppercase font-black cursor-pointer"
                >
                  <RiAddCircleLine className="w-4 h-4" />
                  <span>+ PIN NEW NOTE</span>
                </button>
              </div>
            </div>
          )}

          {/* New Note Modal */}
          {showModal && <NoteModal />}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default StickyWall;
