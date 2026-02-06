/**
 * Transform solution highlight data from API to component format
 * @param {Array} apiData - Raw data from API
 * @returns {Array} Transformed data for component
 */
export function transformSolutionHighlightData(apiData) {
  if (!Array.isArray(apiData) || apiData.length === 0) {
    return [];
  }

  return apiData.map((item) => ({
    id: item.id,
    title: item.logo_url || "/products/white_logo/default.png", // Logo URL
    subtitle: item.title,
    shortDescription: item.description.substring(0, 150) + "...",
    description: item.description,
    image: item.image_url || "/landing/dashboardDemo/default.webp",
    primaryBtn: item.primary_cta_label || "Know More",
    redirectlink: item.primary_cta_url || "#",
    secondaryBtn: item.secondary_cta_label || "Schedule a Demo",
    secondaryLink: item.secondary_cta_url,
    highlights: item.features || [],
    badge: item.badge,
    displayOrder: item.display_order || 0,
  }));
}
