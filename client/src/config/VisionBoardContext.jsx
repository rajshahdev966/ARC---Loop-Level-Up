import React, { createContext, useState } from "react";
import useVisionBoard from "../features/vission_board/hooks/useVisionBoard";

export const VisionBoardContext = createContext();

export const VisionBoardContextProvider = ({ children }) => {
  const [isArcModalOpen, setIsArcModalOpen] = useState(false);
  const [selectedArc, setSelectedArc] = useState(null);

  const {
    arcs,
    pagination,
    isLoading,
    isFetching,
    isSaving,
    error,
    page,
    setPage,
    activeStatus,
    setActiveStatus,
    activeTopic,
    setActiveTopic,
    searchQuery,
    setSearchQuery,
    saveArc,
    removeArc,
  } = useVisionBoard();

  const handleOpenNewArc = () => {
    setSelectedArc(null);
    setIsArcModalOpen(true);
  };

  const handleOpenArc = (arc) => {
    setSelectedArc(arc);
    setIsArcModalOpen(true);
  };

  const handleCloseArcModal = () => {
    setIsArcModalOpen(false);
    setSelectedArc(null);
  };

  return (
    <VisionBoardContext.Provider
      value={{
        isArcModalOpen,
        setIsArcModalOpen,
        selectedArc,
        setSelectedArc,
        allProblems: arcs,
        filteredProblems: arcs,
        pagination,
        isLoading,
        isFetching,
        isSaving,
        error,
        page,
        setPage,
        activeStatus,
        setActiveStatus,
        activeTopic,
        setActiveTopic,
        searchQuery,
        setSearchQuery,
        handleOpenNewArc,
        handleOpenArc,
        handleCloseArcModal,
        saveArc,
        removeArc,
      }}
    >
      {children}
    </VisionBoardContext.Provider>
  );
};
