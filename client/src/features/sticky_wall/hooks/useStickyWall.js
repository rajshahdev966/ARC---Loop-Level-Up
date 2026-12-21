import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  createStickyNote,
  deleteStickyNote,
  fetchAllStickyNotes,
  updateStickyNote,
} from "../state/stickyWallSlice";

const PAGE_SIZE = 9;

const useStickyWall = () => {
  const dispatch = useDispatch();
  const { allItems, hasLoaded, isLoading, isSaving, error } = useSelector(
    (state) => state.stickyWall,
  );

  const [page, setPage] = useState(1);
  const [filterType, setFilterTypeState] = useState("ALL");

  useEffect(() => {
    dispatch(fetchAllStickyNotes());
  }, [dispatch]);

  const filteredAll = useMemo(() => {
    if (filterType === "ALL") return allItems;
    return allItems.filter((note) => note.type === filterType);
  }, [allItems, filterType]);

  const totalItems = filteredAll.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const notes = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredAll.slice(start, start + PAGE_SIZE);
  }, [filteredAll, safePage]);

  const pagination = useMemo(
    () => ({
      page: safePage,
      limit: PAGE_SIZE,
      totalItems,
      totalAll: allItems.length,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    }),
    [safePage, totalItems, allItems.length, totalPages],
  );

  const setFilterType = useCallback((nextType) => {
    setFilterTypeState(nextType);
    setPage(1);
  }, []);

  const saveNote = useCallback(
    async (payload, existingId = null) => {
      try {
        if (existingId) {
          const updated = await dispatch(
            updateStickyNote({ id: existingId, payload }),
          ).unwrap();
          toast.success("Sticky note updated!");
          return updated;
        }
        const created = await dispatch(createStickyNote(payload)).unwrap();
        setPage(1);
        toast.success("Sticky note pinned!");
        return created;
      } catch (err) {
        toast.error(err?.message || "Could not save sticky note.");
        throw err;
      }
    },
    [dispatch],
  );

  const removeNote = useCallback(
    async (id) => {
      try {
        await dispatch(deleteStickyNote(id)).unwrap();
        toast.success("Sticky note removed.");
      } catch (err) {
        toast.error(err?.message || "Could not delete sticky note.");
      }
    },
    [dispatch],
  );

  return {
    notes,
    pagination,
    isLoading: isLoading && !hasLoaded,
    isFetching: false,
    isSaving,
    error,
    page: safePage,
    setPage,
    filterType,
    setFilterType,
    saveNote,
    removeNote,
  };
};

export default useStickyWall;
