import apiClient from "../../../shared/api/apiClient";

const STATUS_META = {
  FINAL: {
    statusBadge: "FINAL FORM ✅",
    statusBadgeStyle: "bg-primary-container text-on-primary-fixed",
    quoteStyle: "border-primary bg-primary-container/15",
  },
  MID: {
    statusBadge: "MID-ARC ⚡",
    statusBadgeStyle: "bg-secondary-container text-on-secondary-container font-black",
    quoteStyle: "border-secondary bg-secondary-container/15",
  },
  VILLAIN: {
    statusBadge: "VILLAIN ERA 💀",
    statusBadgeStyle: "bg-inverse-surface text-inverse-on-surface",
    quoteStyle: "border-on-surface bg-surface-container-low",
  },
};

export const normalizeArc = (doc) => {
  if (!doc) return null;
  const status = doc.status || "VILLAIN";
  const meta = STATUS_META[status] || STATUS_META.VILLAIN;
  return {
    ...doc,
    id: doc._id || doc.id,
    description: doc.quote || doc.description || "",
    quote: doc.quote || doc.description || "",
    status,
    statusBadge: meta.statusBadge,
    statusBadgeStyle: meta.statusBadgeStyle,
    quoteStyle: doc.quoteStyle || meta.quoteStyle,
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    approachArr: Array.isArray(doc.approachArr) ? doc.approachArr : [],
    tapeColor: doc.tapeColor || "lime",
    tapeText: doc.tapeText || "",
  };
};

export const fetchArcsApi = async ({
  page = 1,
  limit = 9,
  status = "ALL",
  topic = "",
  search = "",
}) => {
  const { data } = await apiClient.get("/arcs", {
    params: {
      page,
      limit,
      status,
      ...(topic ? { topic } : {}),
      ...(search ? { search } : {}),
    },
  });

  const payload = data?.data || {};
  return {
    items: (payload.items || []).map(normalizeArc),
    pagination: payload.pagination || {
      page,
      limit,
      totalItems: 0,
      totalAll: 0,
      totalPages: 1,
      hasNextPage: false,
      hasPrevPage: false,
    },
  };
};

export const createArcApi = async (payload) => {
  const { data } = await apiClient.post("/arcs", payload);
  return normalizeArc(data?.data?.arc);
};

export const updateArcApi = async (id, payload) => {
  const { data } = await apiClient.patch(`/arcs/${id}`, payload);
  return normalizeArc(data?.data?.arc);
};

export const deleteArcApi = async (id) => {
  const { data } = await apiClient.delete(`/arcs/${id}`);
  return data?.data?.id || id;
};
