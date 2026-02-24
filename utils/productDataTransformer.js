// Category mapping: API kebab-case → Component display format
const CATEGORY_MAP = {
  "edge-ai": "Edge AI",
  "edge-storage": "Edge Storage",
  "data-center": "Data Center",
  drive: "Drive",
  networking: "Networking",
  security: "Security",
  // fallback: capitalize if no mapping found
};

function mapCategory(apiCategory) {
  if (!apiCategory) return "Other";
  return (
    CATEGORY_MAP[apiCategory.toLowerCase()] ||
    apiCategory
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ")
  );
}

export function transformProductData(apiData) {
  if (!Array.isArray(apiData) || apiData.length === 0) {
    return [];
  }

  return apiData.map((item) => {
    const title = item.hero?.title || item.content?.hero?.title || item.name;
    const description =
      item.hero?.desc ||
      item.content?.description ||
      `${item.name}`;

    return {
      name: item.slug,
      displayName: item.name,
      title: title,
      category: mapCategory(item.category), // ✅ mapped correctly
      description: description,
      img: item.image || "/products/placeholder.webp",
      logoImg: item.logoimage || null,
      link: `/products/${item.category}?id=${item.id}`,
      id: item.id,
      isAi: item.isAi,
      isCube: item.isCube,
      datasheet: item.datasheet,
      content: item.content || {},
    };
  });
}
