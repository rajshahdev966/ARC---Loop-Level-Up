import { useForm } from "react-hook-form";
import { useContext, useEffect } from "react";
import { StickyNotesContext } from "../../../config/StickyNoteContext";

const useNoteModal = () => {
  const {
    noteForEdit,
    closeModal,
    stickyNotes,
    saveNote,
    isSaving,
  } = useContext(StickyNotesContext);

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      type: noteForEdit?.type || "W",
      language: noteForEdit?.language || "cpp",
      codeSnippet: noteForEdit?.codeSnippet || "",
      title: noteForEdit?.title || "",
      quote: noteForEdit?.quote || "",
      bgFront: noteForEdit?.bgFront || "bg-[#FFF8B8]",
    },
  });

  useEffect(() => {
    reset({
      type: noteForEdit?.type || "W",
      language: noteForEdit?.language || "cpp",
      codeSnippet: noteForEdit?.codeSnippet || "",
      title: noteForEdit?.title || "",
      quote: noteForEdit?.quote || "",
      bgFront: noteForEdit?.bgFront || "bg-[#FFF8B8]",
    });
  }, [noteForEdit, reset]);

  const selectedLanguage = watch("language");
  const selectedBg = watch("bgFront");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  const noteSubmit = async (data) => {
    if (isSaving) return;

    const payload = {
      type: data.type,
      language: data.language,
      codeSnippet: data.codeSnippet || "",
      title: data.title,
      quote: data.quote || "",
      bgFront: data.bgFront || "bg-[#FFF8B8]",
      tilt:
        noteForEdit?.tilt ||
        (stickyNotes.at(-1)?.tilt === "rotate-1" ? "-rotate-1" : "rotate-1"),
    };

    try {
      await saveNote(payload, noteForEdit?.id || null);
      closeModal();
      reset();
    } catch {
      // Toast handled in saveNote
    }
  };

  return {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    errors,
    selectedBg,
    selectedLanguage,
    noteSubmit,
    isSaving,
  };
};

export default useNoteModal;
