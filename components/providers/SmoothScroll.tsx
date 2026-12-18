"use client";

import * as React from "react";
import "locomotive-scroll/locomotive-scroll.css";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    let instance: { destroy: () => void } | null = null;

    (async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;
      instance = new LocomotiveScroll({
        lenisOptions: {
          duration: 1.2,
          smoothWheel: true,
        },
      });
    })();

    return () => {
      instance?.destroy();
    };
  }, []);

  return <>{children}</>;
}
