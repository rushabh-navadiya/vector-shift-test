const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL ||
  (typeof window !== "undefined" && window.__APP_API_BASE_URL__) ||
  "http://localhost:8000";

const joinUrl = (base, path) => {
  if (!base.endsWith("/")) base += "/";
  if (path.startsWith("/")) path = path.slice(1);
  return base + path;
};

const buildQueryString = (query) => {
  if (!query) return "";
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, String(v)));
    } else {
      params.set(key, String(value));
    }
  });
  const s = params.toString();
  return s ? `?${s}` : "";
};

export const createHttpClient = ({
  baseUrl = API_BASE_URL,
  defaultHeaders = {},
} = {}) => {
  const request = async (
    path,
    { method = "GET", headers = {}, query, body, signal, timeoutMs } = {}
  ) => {
    const url = joinUrl(baseUrl, path) + buildQueryString(query);

    const controller = new AbortController();
    const timeoutId = timeoutMs
      ? setTimeout(() => controller.abort(), timeoutMs)
      : undefined;

    const isJsonBody =
      body && typeof body === "object" && !(body instanceof FormData);
    const finalHeaders = {
      ...(isJsonBody ? { "Content-Type": "application/json" } : {}),
      ...defaultHeaders,
      ...headers,
    };

    try {
      const res = await fetch(url, {
        method,
        headers: finalHeaders,
        body: isJsonBody ? JSON.stringify(body) : body,
        signal: signal || controller.signal,
      });

      const contentType = res.headers.get("content-type") || "";
      const isJson = contentType.includes("application/json");
      const payload = isJson ? await res.json() : await res.text();

      if (!res.ok) {
        const error = new Error(`HTTP ${res.status}`);
        error.status = res.status;
        error.payload = payload;
        throw error;
      }
      return payload;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  };

  return {
    request,
    get: (path, options) => request(path, { ...options, method: "GET" }),
    delete: (path, options) => request(path, { ...options, method: "DELETE" }),
    post: (path, body, options) =>
      request(path, { ...options, method: "POST", body }),
    put: (path, body, options) =>
      request(path, { ...options, method: "PUT", body }),
    patch: (path, body, options) =>
      request(path, { ...options, method: "PATCH", body }),
  };
};

export const apiClient = createHttpClient();
