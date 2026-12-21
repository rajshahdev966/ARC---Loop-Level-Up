import apiClient, {
  getAuthHeaderToken,
  normalizeApiError,
  setAuthHeaderToken,
} from "../../../shared/api/apiClient";

export { getAuthHeaderToken, normalizeApiError, setAuthHeaderToken };

export const registerUser = async ({ handle, email, archetype, password }) => {
  const { data } = await apiClient.post("/auth/register", {
    handle,
    email,
    archetype,
    password,
  });
  setAuthHeaderToken(data?.data?.accessToken);
  return data.data;
};

export const loginUser = async ({ mode, identifier, password, remember }) => {
  const { data } = await apiClient.post("/auth/login", {
    mode,
    identifier,
    password,
    remember,
  });
  setAuthHeaderToken(data?.data?.accessToken);
  return data.data;
};

export const refreshSession = async () => {
  const { data } = await apiClient.post("/auth/refresh");
  setAuthHeaderToken(data?.data?.accessToken);
  return data.data;
};

export const fetchCurrentUser = async () => {
  const { data } = await apiClient.get("/auth/me");
  return {
    ...data.data,
    accessToken: getAuthHeaderToken(),
  };
};

export const completeUserProfile = async ({ handle, archetype }) => {
  const { data } = await apiClient.patch("/auth/complete-profile", {
    handle,
    archetype,
  });
  return data.data;
};

export const logoutUser = async () => {
  try {
    const { data } = await apiClient.post("/auth/logout");
    return data;
  } finally {
    setAuthHeaderToken(null);
  }
};
