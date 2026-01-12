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

// New function to process text with placeholders
export const processDefenceText = (text) => {
  if (!text) return text;

  // Only process on client-side
  if (typeof window === "undefined") {
    return text.replace(/\{\{DEFENCE_TEXT\}\}/g, "defense");
  }

  const defenceWord = defenceText();
  return text.replace(/\{\{DEFENCE_TEXT\}\}/g, defenceWord);
};

// Process entire objects recursively
export const processProductData = (data) => {
  if (typeof data === "string") {
    return processDefenceText(data);
  }

  if (Array.isArray(data)) {
    return data.map(processProductData);
  }

  if (data && typeof data === "object") {
    const processed = {};
    for (const [key, value] of Object.entries(data)) {
      processed[key] = processProductData(value);
    }
    return processed;
  }

  return data;
};
