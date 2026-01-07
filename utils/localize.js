export const defenceText = (options = {}) => {
  const { capitalize = false } = options;

  const text =
    typeof window === "undefined"
      ? "defense"
      : localStorage.getItem("selectedCountry") === "IN"
      ? "defence"
      : "defense";

  if (!capitalize) return text;

  return text.charAt(0).toUpperCase() + text.slice(1);
};
