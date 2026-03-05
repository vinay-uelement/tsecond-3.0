import { buildApiUrl, getTenantId, getTenantSlug } from "../utils/runtimeEnv";

const getTenantContext = (tenantIdOverride = "") => {
  const slug = (getTenantSlug() || "").trim();
  if (slug) {
    return { slug, tenantId: "" };
  }

  const tenantId = (tenantIdOverride || getTenantId() || "").trim();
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

export const showcaseService = {
  async getShowcaseSlides(section = null) {
    try {
      const tenantContext = getTenantContext();

      const params = new URLSearchParams();

      if (tenantContext.slug) {
        params.set("slug", tenantContext.slug);
      } else if (tenantContext.tenantId) {
        params.set("tenant_id", tenantContext.tenantId);
      }

      if (section) {
        params.set("section", section);
      }

      const query = params.toString();
      const url = buildApiUrl(`/showcases/active${query ? `?${query}` : ""}`);

      const response = await fetch(url, {
        method: "GET",
        headers: buildHeaders(tenantContext),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        throw new Error(
          `Request failed for ${url} with status ${response.status}`,
        );
      }

      const data = await response.json();
      console.log("✅ Showcase slides loaded from API:", data);

      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Error fetching showcase slides:", error);
      return [];
    }
  },
};
