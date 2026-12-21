import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  createVisionArc,
  deleteVisionArc,
  fetchAllVisionArcs,
  updateVisionArc,
} from "../state/visionBoardSlice";

const PAGE_SIZE = 9;

const useVisionBoard = () => {
  const dispatch = useDispatch();
  const { allItems, hasLoaded, isLoading, isSaving, error } = useSelector(
    (state) => state.visionBoard,
  );

  const [page, setPage] = useState(1);
  const [activeStatus, setActiveStatusState] = useState("ALL");
  const [activeTopic, setActiveTopicState] = useState("");
  const [searchQuery, setSearchQueryState] = useState("");

  useEffect(() => {
    dispatch(fetchAllVisionArcs());
  }, [dispatch]);

  const filteredAll = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return allItems.filter((problem) => {
      const statusMatch =
        activeStatus === "ALL" || problem.status === activeStatus;
      const topicMatch =
        !activeTopic || (problem.tags || []).includes(activeTopic);
      const queryMatch =
        !normalizedQuery ||
        (problem.title || "").toLowerCase().includes(normalizedQuery) ||
        (problem.quote || "").toLowerCase().includes(normalizedQuery) ||
        (problem.tags || []).some((tag) =>
          tag.toLowerCase().includes(normalizedQuery),
        );

      return statusMatch && topicMatch && queryMatch;
    });
  }, [allItems, activeStatus, activeTopic, searchQuery]);

  const totalItems = filteredAll.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const arcs = useMemo(() => {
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

  const setActiveStatus = useCallback((nextStatus) => {
    setActiveStatusState(nextStatus);
    setPage(1);
  }, []);

  const setActiveTopic = useCallback((nextTopic) => {
    setActiveTopicState(nextTopic);
    setPage(1);
  }, []);

  const setSearchQuery = useCallback((nextSearch) => {
    setSearchQueryState(nextSearch);
    setPage(1);
  }, []);

  const saveArc = useCallback(
    async (payload, existingId = null) => {
      try {
        if (existingId) {
          const updated = await dispatch(
            updateVisionArc({ id: existingId, payload }),
          ).unwrap();
          toast.success("Arc updated!");
          return updated;
        }
        const created = await dispatch(createVisionArc(payload)).unwrap();
        setPage(1);
        toast.success("Arc pinned to your Vision Board!");
        return created;
      } catch (err) {
        toast.error(err?.message || "Could not save arc.");
        throw err;
      }
    },
    [dispatch],
  );

  const removeArc = useCallback(
    async (id) => {
      try {
        await dispatch(deleteVisionArc(id)).unwrap();
        toast.success("Arc deleted.");
      } catch (err) {
        toast.error(err?.message || "Could not delete arc.");
      }
    },
    [dispatch],
  );

  return {
    arcs,
    pagination,
    isLoading: isLoading && !hasLoaded,
    isFetching: false,
    isSaving,
    error,
    page: safePage,
    setPage,
    activeStatus,
    setActiveStatus,
    activeTopic,
    setActiveTopic,
    searchQuery,
    setSearchQuery,
    saveArc,
    removeArc,
  };
};

export default useVisionBoard;
