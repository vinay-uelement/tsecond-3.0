// services/publicBlogService.js

const getRuntimeEnv = () =>
  typeof window !== "undefined" && window.__ENV__ ? window.__ENV__ : {};

const getBuildEnv = () =>
  typeof process !== "undefined" && process.env ? process.env : {};

const readEnv = (key, fallback = "") => {
  const runtimeValue = getRuntimeEnv()?.[key];
  if (runtimeValue !== undefined && runtimeValue !== "") return runtimeValue;
  const buildValue = getBuildEnv()?.[key];
  if (buildValue !== undefined && buildValue !== "") return buildValue;
  return fallback;
};

const trimTrailingSlash = (v = "") =>
  typeof v === "string" ? v.replace(/\/+$/, "") : "";

const getBlogApiBaseUrl = () =>
  trimTrailingSlash(
    readEnv(
      "NEXT_PUBLIC_API_URL",
      readEnv("NEXT_PUBLIC_API_BASE_URL", "http://localhost:8000/api/v1"),
    ),
  );

export const getTenantSlug = () =>
  readEnv("NEXT_PUBLIC_TENANT_SLUG", "my-store");

const fetchJson = async (url, { signal } = {}) => {
  const res = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
    signal,
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
};

/**
 * Fetches categorized blog page data:
 * { hero, topBlogs, articles }
 */
export const fetchBlogPage = async ({ signal } = {}) => {
  const slug = getTenantSlug();
  const url = `${getBlogApiBaseUrl()}/blog/page?slug=${encodeURIComponent(slug)}`;
  return fetchJson(url, { signal });
};

/**
 * Fetches all published blogs as a flat list
 */
export const fetchActiveBlogs = async ({ signal } = {}) => {
  const slug = getTenantSlug();
  const url = `${getBlogApiBaseUrl()}/blog/active?slug=${encodeURIComponent(slug)}`;
  return fetchJson(url, { signal });
};

/**
 * Fetches a single blog by its slug
 */
export const fetchBlogBySlug = async (blogSlug, { signal } = {}) => {
  const tenantSlug = getTenantSlug();
  const url = `${getBlogApiBaseUrl()}/blog/slug/${encodeURIComponent(blogSlug)}?slug=${encodeURIComponent(tenantSlug)}`;
  return fetchJson(url, { signal });
};
