import React, { createContext, useState } from "react";
import useStickyWall from "../features/sticky_wall/hooks/useStickyWall";

export const StickyNotesContext = createContext();

export const StickyNotesContextProvider = ({ children }) => {
  const [showModal, setShowModal] = useState(false);
  const [flippedCards, setFlippedCards] = useState({});
  const [noteForEdit, setNoteForEdit] = useState(null);

  const {
    notes,
    pagination,
    isLoading,
    isFetching,
    isSaving,
    error,
    page,
    setPage,
    filterType,
    setFilterType,
    saveNote,
    removeNote,
  } = useStickyWall();

  const onDelete = async (id) => {
    await removeNote(id);
  };

  const onEdit = (id) => {
    const found = notes.find((note) => note.id === id) || null;
    setNoteForEdit(found);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setNoteForEdit(null);
  };

  const toggleFlip = (id) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <StickyNotesContext.Provider
      value={{
        showModal,
        setShowModal,
        closeModal,
        filterType,
        setFilterType,
        flippedCards,
        setFlippedCards,
        stickyNotes: notes,
        filteredNotes: notes,
        pagination,
        isLoading,
        isFetching,
        isSaving,
        error,
        page,
        setPage,
        noteForEdit,
        setNoteForEdit,
        onDelete,
        onEdit,
        saveNote,
        toggleFlip,
      }}
    >
      {children}
    </StickyNotesContext.Provider>
  );
};
