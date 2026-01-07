"use client";

import { RECAPTCHA_SITE_KEY } from "../utils/runtimeEnv";
import { useEffect, useState } from "react";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";


const sanitizeKey = (value) => {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return trimmed && trimmed !== "undefined" ? trimmed : "";
};

const resolveRuntimeKey = () => {
  if (typeof window === "undefined") return "";
  const runtimeKey =
    window.__ENV__?.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
    window.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  return sanitizeKey(runtimeKey);
};

const resolveBuildTimeKey = () => {
  return (
    sanitizeKey(RECAPTCHA_SITE_KEY) ||
    sanitizeKey(process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY)
  );
};

export default function RecaptchaProvider({ children }) {
  const [reCaptchaKey, setReCaptchaKey] = useState(resolveBuildTimeKey());

  useEffect(() => {
    if (reCaptchaKey) return;

    const runtimeKey = resolveRuntimeKey();
    if (runtimeKey) {
      setReCaptchaKey(runtimeKey);
    } else {
      console.warn(
        "reCAPTCHA site key is missing. The contact forms will stay disabled until NEXT_PUBLIC_RECAPTCHA_SITE_KEY is provided.",
      );
    }
  }, [reCaptchaKey]);

  if (!reCaptchaKey) {
    return <>{children}</>;
  }

  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={reCaptchaKey}
      scriptProps={{
        async: true,
        defer: true,
        appendTo: "head",
      }}
    >
      {children}
    </GoogleReCaptchaProvider>
  );
}
