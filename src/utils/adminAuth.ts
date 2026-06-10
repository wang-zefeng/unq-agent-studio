export function withAdminToken(headers: Record<string, string> = {}) {
  if (typeof window === "undefined") {
    return headers;
  }

  const token = window.localStorage.getItem("ADMIN_API_TOKEN")?.trim();
  if (!token) {
    return headers;
  }

  return {
    ...headers,
    "x-admin-token": token,
  };
}
