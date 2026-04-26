// Centralized API configuration
export const BACKEND_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const formatImageUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  // Ensure we don't have double slashes
  const baseUrl = BACKEND_URL.replace(/\/$/, "");
  const path = url.replace(/^\/+/, "");
  return `${baseUrl}/${path}`;
};
