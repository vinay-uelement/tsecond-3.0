/**
 * Transform API testimonial data to component format
 * @param {Array} apiData - Raw data from API
 * @returns {Array} - Transformed data for component
 */
export function transformTestimonialData(apiData) {
  if (!Array.isArray(apiData) || apiData.length === 0) {
    return [];
  }

  return apiData.map((item) => ({
    id: item.id,
    name: item.name,
    designation: item.designation,
    text: item.testimonial, // Map 'testimonial' field to 'text'
    logo: item.company_logo_url || "/placeholder-logo.png", // Fallback logo
    company: item.company,
  }));
}
