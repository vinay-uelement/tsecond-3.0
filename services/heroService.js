import { buildApiUrl, getTenantId, getTenantSlug } from "../utils/runtimeEnv";

const getTenantContext = (slugOverride = "") => {
  const slug = (slugOverride || getTenantSlug() || "").trim();
  if (slug) {
    return { slug, tenantId: "" };
  }

  const tenantId = (getTenantId() || "").trim();
  return { slug: "", tenantId };
};

const buildHeaders = ({ slug, tenantId }) => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (slug) {
    headers["X-Tenant-Slug"] = slug;
  } else if (tenantId) {
    headers["X-Tenant-Id"] = tenantId;
  }

  return headers;
};

const buildTenantQuery = ({ slug, tenantId }) => {
  const params = new URLSearchParams();
  if (slug) {
    params.set("slug", slug);
  } else if (tenantId) {
    params.set("tenant_id", tenantId);
  }
  return params.toString();
};

export const heroService = {
  async getActiveHeroSections(slug) {
    try {
      const tenantContext = getTenantContext(slug);
      const query = buildTenantQuery(tenantContext);
      const url = buildApiUrl(
        `/hero-sections/active${query ? `?${query}` : ""}`,
      );
      const response = await fetch(url, {
        method: "GET",
        headers: buildHeaders(tenantContext),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        throw new Error(`Request failed for ${url} with status ${response.status}`);
      }

      const data = await response.json();

      // Handle both single object and array responses
      const heroData = Array.isArray(data) ? data : [data];

      return heroData;
    } catch (error) {
      console.error("Error fetching hero sections:", error);

      // Return empty array instead of throwing
      return [];
    }
  },

  async getAllHeroSections(slug) {
    try {
      const tenantContext = getTenantContext(slug);
      const query = buildTenantQuery(tenantContext);
      const url = buildApiUrl(`/hero-sections${query ? `?${query}` : ""}`);
      const response = await fetch(url, {
        method: "GET",
        headers: buildHeaders(tenantContext),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        throw new Error(`Request failed for ${url} with status ${response.status}`);
      }

      const data = await response.json();
      return Array.isArray(data) ? data : [data];
    } catch (error) {
      console.error("Error fetching all hero sections:", error);
      return [];
    }
  },
};
