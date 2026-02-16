"use client";

import { createContext, useContext, useState, useEffect } from "react";

// Supported countries
const SUPPORTED_COUNTRIES = ["IN", "US", "GB"];
const DEFAULT_COUNTRY = "IN";

const CountryContext = createContext(null);

export function CountryProvider({ children }) {
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize country from localStorage or detect from IP
  useEffect(() => {
    const initializeCountry = async () => {
      // Try to get from localStorage first
      const savedCountry = localStorage.getItem("selectedCountry");

      if (savedCountry && SUPPORTED_COUNTRIES.includes(savedCountry)) {
        setCountry(savedCountry);
        setIsInitialized(true);
        return;
      }

      // If no saved country, try to detect from IP
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        const countryCode = data?.country?.toUpperCase();

        if (SUPPORTED_COUNTRIES.includes(countryCode)) {
          setCountry(countryCode);
          localStorage.setItem("selectedCountry", countryCode);
        } else {
          // Default to US for unsupported countries
          setCountry("US");
          localStorage.setItem("selectedCountry", "US");
        }
      } catch (err) {
        console.error("Error fetching country:", err);
        setCountry(DEFAULT_COUNTRY);
        localStorage.setItem("selectedCountry", DEFAULT_COUNTRY);
      }

      setIsInitialized(true);
    };

    initializeCountry();
  }, []);

  const changeCountry = (newCountry) => {
    if (!SUPPORTED_COUNTRIES.includes(newCountry)) {
      console.warn(`Country ${newCountry} is not supported`);
      return;
    }

    setCountry(newCountry);
    localStorage.setItem("selectedCountry", newCountry);

    // Dispatch custom event for other components
    window.dispatchEvent(
      new CustomEvent("countryChange", { detail: newCountry }),
    );
  };

  return (
    <CountryContext.Provider value={{ country, changeCountry, isInitialized }}>
      {children}
    </CountryContext.Provider>
  );
}

export function useCountry() {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error("useCountry must be used within CountryProvider");
  }
  return context;
}

// Helper function to check if country is India
export const isIndian = (country) => country === "IN";

// Helper function to check if country is US
export const isUS = (country) => country === "US";

// Helper function to check if country is UK
export const isUK = (country) => country === "GB";
