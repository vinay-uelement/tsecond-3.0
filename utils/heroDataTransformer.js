export const transformHeroData = (apiData) => {
  if (!apiData) {
    return [];
  }

  // Handle both single object and array responses
  const dataArray = Array.isArray(apiData) ? apiData : [apiData];

  return dataArray
    .filter((item) => item && item.is_active) // Only active items
    .sort((a, b) => (a.display_order || 0) - (b.display_order || 0)) // Sort by display order
    .map((item) => ({
      id: item.id,
      title: item.title || '',
      subtitle: item.subtitle || '',
      ctaText: item.cta_text || '',
      ctaLink: item.cta_link || '#',
      type: item.media_type || 'image', // Maps to 'type' prop in HeroMedia
      src: item.media_url || '', // Maps to 'src' prop in HeroMedia
      displayOrder: item.display_order || 0,
      isActive: item.is_active || false,
    }));
};
