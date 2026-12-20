const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;

// In-memory cache mapping userId -> { tokenHash, expiresAt }
const refreshTokenStore = new Map();

export const setRefreshTokenCache = (userId, tokenHash, ttlMs = REFRESH_TTL_MS) => {
  if (!userId || !tokenHash) return;
  refreshTokenStore.set(String(userId), {
    tokenHash,
    expiresAt: Date.now() + ttlMs,
  });
};

export const getRefreshTokenCache = (userId) => {
  const key = String(userId);
  const entry = refreshTokenStore.get(key);
  if (!entry) return null;

  if (Date.now() > entry.expiresAt) {
    refreshTokenStore.delete(key);
    return null;
  }

  return entry.tokenHash;
};

export const deleteRefreshTokenCache = (userId) => {
  if (!userId) return;
  refreshTokenStore.delete(String(userId));
};
