import axios from "axios";

const apiClient = axios.create({
  baseURL: "/api/auth",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const normalizeApiError = (err) => {
  const resData = err?.response?.data;
  const fieldErrors = {};

  if (Array.isArray(resData?.errors)) {
    resData.errors.forEach((item) => {
      if (item?.field && item?.message && !fieldErrors[item.field]) {
        fieldErrors[item.field] = item.message;
      }
    });
  }

  return {
    message:
      resData?.message ||
      (err?.code === "ERR_NETWORK"
        ? "Cannot reach ARC server. Make sure the backend is running."
        : "Request failed. Please try again."),
    code: resData?.code || "REQUEST_FAILED",
    statusCode: err?.response?.status || 500,
    fieldErrors,
  };
};

export const registerUser = async ({ handle, email, archetype, password }) => {
  const { data } = await apiClient.post("/register", {
    handle,
    email,
    archetype,
    password,
  });
  return data.data;
};

export const loginUser = async ({ mode, identifier, password, remember }) => {
  const { data } = await apiClient.post("/login", {
    mode,
    identifier,
    password,
    remember,
  });
  return data.data;
};

export const refreshSession = async () => {
  const { data } = await apiClient.post("/refresh");
  return data.data;
};

export const fetchCurrentUser = async () => {
  try {
    const { data } = await apiClient.get("/me");
    return data.data;
  } catch (err) {
    if (err?.response?.status === 401) {
      const refreshed = await refreshSession();
      return refreshed;
    }
    throw err;
  }
};

export const logoutUser = async () => {
  const { data } = await apiClient.post("/logout");
  return data;
};
