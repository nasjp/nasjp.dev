// アニメーション設定
export const ANIMATION_CONFIG = {
  fadeInDuration: 3000,
  sceneTransitionDelay: 10000,
  textShowDelay: 6000,
  textDisplayDuration: 1000,
  blinkInterval: {
    base: 1500,
    variance: 1500,
  },
  blinkDuration: 150,
  doubleBlinkDelay: 100,
  colorLoopDuration: 20,
} as const;

// SVG座標
export const SVG_CONFIG = {
  viewBox: {
    desktop: "0 0 800 800",
    mobile: "100 100 600 600",
  },
  center: {
    x: 400,
    y: 400,
  },
  size: {
    width: 800,
    height: 800,
  },
} as const;

// アイ（目）のアニメーション設定
export const EYE_CONFIG = {
  innerRadius: 120,
  outerRadiusBase: 160,
  outerRadiusVariance: 20,
  innerEyelashRadius: 80,
  innerEyelashOuterRadius: 115,
  textDistanceBase: 180,
  textDistanceVariance: {
    desktop: 40,
    mobile: 30,
  },
  mobileAngleRanges: [
    { min: 45, max: 135 },
    { min: 225, max: 315 },
  ],
} as const;

// 虹彩の設定
export const IRIS_CONFIG = {
  radius: 75,
  innerCircles: [
    { radius: 65, strokeWidth: 1, opacity: 0.6 },
    { radius: 55, strokeWidth: 0.5, opacity: 0.4, animate: true },
    { radius: 35, strokeWidth: 0.5, opacity: 0.3, animate: true },
  ],
  textureLines: 16,
  textureAngleStep: 22.5,
  textureInnerRadius: 45,
  textureOuterRadius: 70,
} as const;

// カジュアルな挨拶
export const CASUAL_GREETINGS = [
  "Hey",
  "Yo",
  "Sup?",
  "Howdy",
  "Hey there",
  "Morning!",
  "Evening!",
  "You good?",
  "All good?",
  "Yo dude",
  "Hey you",
  "Hiya",
  "OK?",
  "Heya",
  "You there?",
] as const;

// レスポンシブブレークポイント
export const BREAKPOINTS = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
} as const;

// スタイル設定
export const STYLES = {
  container: {
    height: "100dvh",
    backgroundColor: "white",
    position: "relative" as const,
    overflow: "hidden",
  },
  scene: {
    position: "absolute" as const,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  transition: "opacity 5s ease-in-out",
} as const;
