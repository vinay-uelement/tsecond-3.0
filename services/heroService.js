const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const heroService = {
  async getActiveHeroSections(slug) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/hero-sections/active?slug=${slug}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          // Add timeout
          signal: AbortSignal.timeout(10000), // 10 second timeout
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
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
      const response = await fetch(
        `${API_BASE_URL}/hero-sections?slug=${slug}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          signal: AbortSignal.timeout(10000),
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return Array.isArray(data) ? data : [data];
    } catch (error) {
      console.error("Error fetching all hero sections:", error);
      return [];
    }
  },
};
