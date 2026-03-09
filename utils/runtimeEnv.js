const getRuntimeEnv = () =>
  typeof window !== "undefined" && window.__ENV__ ? window.__ENV__ : {};

const buildEnv =
  typeof process !== "undefined" && process.env ? process.env : {};

const readValue = (key, fallback = "") => {
  const runtimeValue = getRuntimeEnv()?.[key];
  if (runtimeValue !== undefined && runtimeValue !== "") {
    return runtimeValue;
  }

  const builtValue = buildEnv[key];
  if (builtValue !== undefined && builtValue !== "") {
    return builtValue;
  }

  return fallback;
};

const trimTrailingSlash = (value) =>
  typeof value === "string" ? value.replace(/\/+$/, "") : value;

const looksLikeAdminUiUrl = (value = "") => {
  if (typeof value !== "string" || !value) return false;
  try {
    const parsed = new URL(value);
    const isLocalhost =
      parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
    return isLocalhost && parsed.port === "4000";
  } catch {
    return false;
  }
};

const defaultApiBase =
  (typeof process !== "undefined" && process.env?.NODE_ENV === "production"
    ? ""
    : "http://localhost:5000") || "";

const resolveApiBaseUrl = () => {
  // Prefer NEXT_PUBLIC_API_URL (gateway endpoint) over NEXT_PUBLIC_API_BASE_URL
  // because older setups sometimes point API_BASE_URL to admin UI (:4000).
  const fromApiUrl = trimTrailingSlash(readValue("NEXT_PUBLIC_API_URL", ""));
  const fromApiBaseUrl = trimTrailingSlash(
    readValue("NEXT_PUBLIC_API_BASE_URL", ""),
  );

  if (fromApiUrl && !looksLikeAdminUiUrl(fromApiUrl)) {
    return fromApiUrl;
  }

  if (fromApiBaseUrl && !looksLikeAdminUiUrl(fromApiBaseUrl)) {
    return fromApiBaseUrl;
  }

  return trimTrailingSlash(defaultApiBase);
};

export const getApiBaseUrl = () => resolveApiBaseUrl();

export const API_BASE_URL = getApiBaseUrl();

export const getTenantSlug = () => readValue("NEXT_PUBLIC_TENANT_SLUG", "");

export const TENANT_SLUG = getTenantSlug();

export const getTenantId = () => readValue("NEXT_PUBLIC_TENANT_ID", "");

export const TENANT_ID = getTenantId();

export const getInternalSecret = () =>
  readValue(
    "NEXT_PUBLIC_INTERNAL_SECRET",
    readValue("INTERNAL_SECRET", ""),
  );

export const INTERNAL_SECRET = getInternalSecret();

export const RECAPTCHA_SITE_KEY = readValue(
  "NEXT_PUBLIC_RECAPTCHA_SITE_KEY",
  "",
);

export const buildApiUrl = (path = "") => {
  const baseUrl = getApiBaseUrl();
  if (!path) return baseUrl || "";
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl || ""}${normalizedPath}`;
};
