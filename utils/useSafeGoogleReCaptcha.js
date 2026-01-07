"use client";

import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

const warnOnce = (() => {
  let hasWarned = false;
  return (message, error) => {
    if (hasWarned) return;
    hasWarned = true;
    console.warn(message, error);
  };
})();

export default function useSafeGoogleReCaptcha() {
  try {
    return useGoogleReCaptcha();
  } catch (error) {
    warnOnce(
      "Google reCAPTCHA provider is not available. Ensure RecaptchaProvider wraps this component and a site key is configured.",
      error,
    );

    return { executeRecaptcha: null };
  }
}
