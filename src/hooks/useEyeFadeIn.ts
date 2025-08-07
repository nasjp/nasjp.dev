import { ANIMATION_CONFIG } from "@/lib/constants";
import { useEffect, useState } from "react";

export const useEyeFadeIn = () => {
  const [eyeOpacity, setEyeOpacity] = useState(0);

  useEffect(() => {
    const fadeInStartTime = Date.now();

    const fadeIn = () => {
      const elapsed = Date.now() - fadeInStartTime;
      const progress = Math.min(elapsed / ANIMATION_CONFIG.fadeInDuration, 1);
      setEyeOpacity(progress);

      if (progress < 1) {
        requestAnimationFrame(fadeIn);
      }
    };

    fadeIn();
  }, []);

  return { eyeOpacity };
};
