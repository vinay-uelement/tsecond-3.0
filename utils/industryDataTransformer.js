/**
 * Transform raw API industry data → component-ready shape
 * Handles both snake_case (DB) and camelCase field names
 */
export function transformIndustryData(data) {
  if (!data) return null;

  return {
    id: data.slug || data.id,
    title: data.title || data.name || "",
    subtitle: data.subtitle || "",

    // Hero
    heroImage: data.hero_image || data.heroImage || data.image || "",
    features: ensureStringArray(data.features), // ["Feature A", "Feature B"]

    // Intro section
    intro: {
      title: data.intro?.title || "",
      subtitle: data.intro?.subtitle || "",
      description: data.intro?.description || data.description || "",
      image: data.intro?.image || data.hero_image || "",
      features: ensureObjectArray(data.intro?.features), // [{title, description}]
    },

    // Content section
    heading: data.heading || data.section_heading || "",
    content: {
      title: data.content?.title || "",
      description: data.content?.description || "",
      image: data.content?.image || "",
    },
    iswhitepaper: data.iswhitepaper ?? data.is_whitepaper ?? false,

    // Use cases
    useCases: ensureUseCasesArray(data.use_cases || data.useCases),
  };
}

// ── Helpers ────────────────────────────────────────────────

function ensureStringArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value.map(String);
  return [];
}

function ensureObjectArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  // Handle old {key: value} object format
  if (typeof value === "object") {
    return Object.entries(value).map(([title, description]) => ({
      title,
      description,
    }));
  }
  return [];
}

function ensureUseCasesArray(value) {
  if (!value) return [];
  if (!Array.isArray(value)) return [];
  return value.map((item) => ({
    title: item.title || "",
    description: item.description || item.desc || "",
    points: Array.isArray(item.points) ? item.points : [],
  }));
}
