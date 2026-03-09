"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
  theme: "dark",
  setTheme: () => {},
});

export function ThemeProvider({ children, initialTheme = "light" }) {
  // initialTheme comes from server (layout.js) — no flash ✅
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    // Apply to DOM immediately on mount
    document.documentElement.setAttribute("data-theme", initialTheme);
    // Cache it so subsequent navigations are instant
    localStorage.setItem("theme", initialTheme);
  }, [initialTheme]);

  // changeTheme kept for any future manual override (optional)
  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme: changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
