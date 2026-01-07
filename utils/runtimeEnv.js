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

const defaultApiBase =
  (typeof process !== "undefined" && process.env?.NODE_ENV === "production"
    ? ""
    : "http://localhost:5000") || "";

const resolveApiBaseUrl = () =>
  trimTrailingSlash(readValue("NEXT_PUBLIC_API_BASE_URL", defaultApiBase));

export const getApiBaseUrl = () => resolveApiBaseUrl();

export const API_BASE_URL = getApiBaseUrl();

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
