const apiOrigin = import.meta.env.VITE_API_URL;

if (!apiOrigin) {
  throw new Error("VITE_API_URL is not configured");
}

export const API_BASE_URL = `${apiOrigin.replace(/\/+$/, "")}/api`;
