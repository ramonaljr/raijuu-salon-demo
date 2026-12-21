"use client";

import { useEffect, useState, type ReactNode } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";

/**
 * Hydration-safe wrapper around Motion's useReducedMotion().
 * Always returns `false` on SSR and the initial hydration pass so server and
 * client markup match cleanly (zero React #418 mismatches), then reflects the
 * user's reduced-motion preference after mount.
 */
export function useSafeReducedMotion(): boolean {
  const [mounted, setMounted] = useState(false);
  const raw = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted && Boolean(raw);
}

export function PremiumShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink">
        {children}
      </div>
    </MotionConfig>
  );
}
