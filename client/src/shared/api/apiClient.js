import axios from "axios";

let inMemoryAccessToken = null;

export const setAuthHeaderToken = (token) => {
  inMemoryAccessToken = token || null;
};

export const getAuthHeaderToken = () => inMemoryAccessToken;

const apiClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  if (inMemoryAccessToken) {
    config.headers.Authorization = `Bearer ${inMemoryAccessToken}`;
  }
  return config;
});

let refreshPromise = null;

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error?.config;
    const isAuthEndpoint =
      originalRequest?.url?.includes("/auth/login") ||
      originalRequest?.url?.includes("/auth/register") ||
      originalRequest?.url?.includes("/auth/refresh");

    if (
      error?.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthEndpoint
    ) {
      originalRequest._retry = true;
      try {
        if (!refreshPromise) {
          refreshPromise = apiClient
            .post("/auth/refresh")
            .then((res) => {
              const nextToken = res?.data?.data?.accessToken || null;
              setAuthHeaderToken(nextToken);
              return res;
            })
            .finally(() => {
              refreshPromise = null;
            });
        }
        await refreshPromise;
        return apiClient(originalRequest);
      } catch (refreshErr) {
        setAuthHeaderToken(null);
        return Promise.reject(refreshErr);
      }
    }

    return Promise.reject(error);
  },
);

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

export default apiClient;
