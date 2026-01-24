"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import PageLoader2 from "./PageLoader2";

export default function ClientLayoutWrapper({ children }) {
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (loading) {
    return <PageLoader2 />;
  }

  return <>{children}</>;
}
