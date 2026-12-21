import React, { useContext } from "react";

import Navbar from "../../../../shared/ui/components/Navbar";

import FilterBoard from "../components/FilterBoard";
import ProblemCard from "../components/ProblemCard";
import ProblemCardSkeleton from "../components/ProblemCardSkeleton";
import ScrapboardEmptyState from "../components/ScrapboardEmptyState";
import Footer from "../../../../shared/ui/components/Footer";
import BrutalPagination from "../../../../shared/ui/components/BrutalPagination";
import ArcModal from "../../../arc_modal/ui/pages/ArcModal";
import { VisionBoardContext } from "../../../../config/VisionBoardContext";

const VisionBoard = () => {
  const {
    filteredProblems,
    pagination,
    isLoading,
    isFetching,
    page,
    setPage,
  } = useContext(VisionBoardContext);

  return (
    <div className="min-h-screen flex flex-col bg-canvas-bg desk-grid text-on-surface selection:bg-primary-container selection:text-on-primary-fixed">
      <Navbar />

      <main className="w-full pt-24 bg-transparent flex-1">
        <div className="flex flex-col w-full">
          <FilterBoard />

          <section className="w-full px-gutter lg:px-gutter-desktop py-space-md">
            {isLoading ? (
              <ProblemCardSkeleton count={6} />
            ) : filteredProblems?.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-lg lg:gap-space-xl items-start">
                  {filteredProblems.map((problem) => (
                    <ProblemCard key={problem.id} problem={problem} />
                  ))}
                </div>

                <BrutalPagination
                  page={page}
                  totalPages={pagination.totalPages}
                  totalItems={pagination.totalItems}
                  limit={pagination.limit}
                  isFetching={isFetching}
                  onPageChange={setPage}
                  itemLabel="LOGS"
                />
              </>
            ) : (
              <ScrapboardEmptyState />
            )}
          </section>
        </div>
      </main>

      <Footer />

      <ArcModal />
    </div>
  );
};

export default VisionBoard;
