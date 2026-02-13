"use client";

import { useEffect } from "react";

export function useSmoothScroll() {
  useEffect(() => {
    // Native smooth scrolling with CSS - no library needed
    document.documentElement.style.scrollBehavior = "smooth";

    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);
}
