import { BREAKPOINTS } from "@/lib/constants";
import { useEffect, useState } from "react";

export const useResponsive = () => {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateWindowSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setWindowSize({ width, height });
      setIsMobile(width < BREAKPOINTS.mobile);
    };

    updateWindowSize();
    window.addEventListener("resize", updateWindowSize);

    return () => {
      window.removeEventListener("resize", updateWindowSize);
    };
  }, []);

  const getSvgStyle = () => {
    const { width } = windowSize;
    if (width < BREAKPOINTS.mobile) {
      return { width: "85vw", height: "85vw" };
    }
    if (width < BREAKPOINTS.tablet) {
      return { width: "100%", height: "auto", maxWidth: "576px" };
    }
    if (width < BREAKPOINTS.desktop) {
      return { width: "100%", height: "auto", maxWidth: "672px" };
    }
    return { width: "100%", height: "auto", maxWidth: "768px" };
  };

  const getProfileContainerStyle = (showProfile: boolean) => {
    const { width } = windowSize;
    return {
      position: "absolute" as const,
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "white",
      padding: width >= BREAKPOINTS.mobile ? "16px" : "0",
      opacity: showProfile ? 1 : 0,
      transition: "opacity 5s ease-in-out",
    };
  };

  const getImageContainerStyle = () => {
    const { width } = windowSize;
    return {
      width: width >= BREAKPOINTS.mobile ? "300px" : "60vw",
      height: width >= BREAKPOINTS.mobile ? "300px" : "60vw",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    };
  };

  const getGapStyle = () => {
    const { width } = windowSize;
    return {
      display: "flex",
      flexDirection: "column" as const,
      alignItems: "center",
      gap: width >= BREAKPOINTS.mobile ? "24px" : "16px",
    };
  };

  const getTitleStyle = () => {
    const { width } = windowSize;
    return {
      fontSize: width >= BREAKPOINTS.mobile ? "3rem" : "2.25rem",
      lineHeight: "1",
      fontWeight: "bold" as const,
      margin: 0,
    };
  };

  const getTextStyle = () => {
    return {
      fontSize: "0.875rem",
      color: "#4b5563",
      textAlign: "center" as const,
      maxWidth: "28rem",
      lineHeight: "1.625",
      margin: 0,
    };
  };

  return {
    windowSize,
    isMobile,
    getSvgStyle,
    getProfileContainerStyle,
    getImageContainerStyle,
    getGapStyle,
    getTitleStyle,
    getTextStyle,
  };
};
