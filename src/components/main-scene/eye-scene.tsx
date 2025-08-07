"use client";

import { useEyeFadeIn } from "@/hooks/useEyeFadeIn";
import { useResponsive } from "@/hooks/useResponsive";
import {
  ANIMATION_CONFIG,
  CASUAL_GREETINGS,
  EYE_CONFIG,
  STYLES,
  SVG_CONFIG,
} from "@/lib/constants";
import { useEffect, useRef, useState } from "react";
import Eyelashes from "./eyelashes";
import Iris from "./iris";

interface EyeSceneProps {
  showProfile: boolean;
}

export default function EyeScene({ showProfile }: EyeSceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [isClient, setIsClient] = useState(false);
  const [showScrollText, setShowScrollText] = useState(false);
  const [textPosition, setTextPosition] = useState({ x: 200, y: 600 });
  const [currentText, setCurrentText] = useState("Hey");
  const isBlinkingRef = useRef(false);
  const { isMobile, getSvgStyle } = useResponsive();
  const { eyeOpacity } = useEyeFadeIn();

  useEffect(() => {
    setIsClient(true);
  }, []);

  // 目のシーン表示時にテキスト表示を1回実行
  useEffect(() => {
    if (showProfile) return;

    const textTimer = setTimeout(() => {
      const showTextAtRandomPosition = () => {
        const displayText =
          CASUAL_GREETINGS[Math.floor(Math.random() * CASUAL_GREETINGS.length)];
        setCurrentText(displayText);

        let angle: number;
        const currentIsMobile = window.innerWidth < 640;

        if (currentIsMobile) {
          const ranges = EYE_CONFIG.mobileAngleRanges;
          const selectedRange =
            ranges[Math.floor(Math.random() * ranges.length)];
          const degrees =
            selectedRange.min +
            Math.random() * (selectedRange.max - selectedRange.min);
          angle = (degrees * Math.PI) / 180;
        } else {
          angle = Math.random() * Math.PI * 2;
        }

        const baseDistance = EYE_CONFIG.textDistanceBase;
        const randomOffset = currentIsMobile
          ? EYE_CONFIG.textDistanceVariance.mobile
          : EYE_CONFIG.textDistanceVariance.desktop;
        const distance = baseDistance + Math.random() * randomOffset;

        const centerX = SVG_CONFIG.center.x;
        const centerY = SVG_CONFIG.center.y;
        const x = centerX + Math.cos(angle) * distance - 50;
        const y = centerY + Math.sin(angle) * distance;

        setTextPosition({ x, y });

        setShowScrollText(true);
        setTimeout(() => {
          setShowScrollText(false);
        }, ANIMATION_CONFIG.textDisplayDuration);
      };

      showTextAtRandomPosition();
    }, ANIMATION_CONFIG.textShowDelay);

    return () => {
      clearTimeout(textTimer);
    };
  }, [showProfile]);

  // アニメーションロジック（後でカスタムフックに移行予定）
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // まばたきアニメーション
    const blink = (isDouble = false) => {
      if (isBlinkingRef.current) return;

      isBlinkingRef.current = true;
      const eyelids = svg.querySelectorAll(".eyelash-line");
      const centerX = SVG_CONFIG.center.x;
      const centerY = SVG_CONFIG.center.y;

      const originalPositions: { x2: string; y2: string }[] = [];
      for (const line of eyelids) {
        originalPositions.push({
          x2: line.getAttribute("x2") || centerX.toString(),
          y2: line.getAttribute("y2") || centerY.toString(),
        });
      }

      const centralEye = svg.querySelector("#central-eye");
      const eyelashesGroup = svg.querySelector("#eyelashes-group");
      const iris = svg.querySelector("#iris");

      if (centralEye && eyelashesGroup && iris) {
        centralEye.appendChild(eyelashesGroup);
      }

      for (const line of eyelids) {
        line.setAttribute("y2", centerY.toString());
      }

      const pupil = svg.querySelector("#pupil");
      const irisTexture = svg.querySelector("#iris-texture");
      let eyeScaleY = 0;

      if (iris) iris.setAttribute("transform", `scale(1, ${eyeScaleY})`);
      if (pupil) pupil.setAttribute("transform", `scale(1, ${eyeScaleY})`);
      if (irisTexture)
        irisTexture.setAttribute("transform", `scale(1, ${eyeScaleY})`);

      setTimeout(() => {
        let index = 0;
        for (const line of eyelids) {
          line.setAttribute("y2", originalPositions[index].y2);
          index++;
        }

        eyeScaleY = 1;
        if (iris) iris.setAttribute("transform", `scale(1, ${eyeScaleY})`);
        if (pupil) pupil.setAttribute("transform", `scale(1, ${eyeScaleY})`);
        if (irisTexture)
          irisTexture.setAttribute("transform", `scale(1, ${eyeScaleY})`);

        if (isDouble) {
          setTimeout(() => {
            for (const line of eyelids) {
              line.setAttribute("y2", centerY.toString());
            }

            eyeScaleY = 0;
            const iris2 = svg.querySelector("#iris");
            const pupil2 = svg.querySelector("#pupil");
            const irisTexture2 = svg.querySelector("#iris-texture");
            if (iris2)
              iris2.setAttribute("transform", `scale(1, ${eyeScaleY})`);
            if (pupil2)
              pupil2.setAttribute("transform", `scale(1, ${eyeScaleY})`);
            if (irisTexture2)
              irisTexture2.setAttribute("transform", `scale(1, ${eyeScaleY})`);

            setTimeout(() => {
              let idx = 0;
              for (const line of eyelids) {
                line.setAttribute("y2", originalPositions[idx].y2);
                idx++;
              }

              eyeScaleY = 1;
              if (iris2)
                iris2.setAttribute("transform", `scale(1, ${eyeScaleY})`);
              if (pupil2)
                pupil2.setAttribute("transform", `scale(1, ${eyeScaleY})`);
              if (irisTexture2)
                irisTexture2.setAttribute(
                  "transform",
                  `scale(1, ${eyeScaleY})`,
                );

              isBlinkingRef.current = false;

              const centralEye = svg.querySelector("#central-eye");
              const eyelashesGroup = svg.querySelector("#eyelashes-group");
              const iris = svg.querySelector("#iris");
              if (centralEye && eyelashesGroup && iris) {
                centralEye.insertBefore(eyelashesGroup, iris);
              }
            }, ANIMATION_CONFIG.blinkDuration);
          }, ANIMATION_CONFIG.doubleBlinkDelay);
        } else {
          isBlinkingRef.current = false;
        }

        if (centralEye && eyelashesGroup && iris) {
          centralEye.insertBefore(eyelashesGroup, iris);
        }
      }, ANIMATION_CONFIG.blinkDuration);
    };

    // まばたきタイマー
    let blinkCount = 0;
    const blinkInterval = setInterval(
      () => {
        if (Math.random() > 0.3) {
          blinkCount++;
          const isDoubleBlink = blinkCount % 3 === 0;
          blink(isDoubleBlink);
        }
      },
      ANIMATION_CONFIG.blinkInterval.base +
        Math.random() * ANIMATION_CONFIG.blinkInterval.variance,
    );

    // 目の浮遊アニメーション
    const eye = svg.querySelector("#central-eye");
    if (eye) {
      const startTime = Date.now();

      const animate = () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const floatY =
          Math.sin(elapsed * 1.5) * 8 + Math.cos(elapsed * 0.8) * 3;
        const floatX =
          Math.cos(elapsed * 1.2) * 6 + Math.sin(elapsed * 0.6) * 2;
        const scale =
          1 + Math.sin(elapsed * 2) * 0.08 + Math.cos(elapsed * 1.3) * 0.04;
        const rotation = Math.sin(elapsed * 0.5) * 2;

        eye.setAttribute(
          "transform",
          `translate(${floatX}, ${floatY}) scale(${scale}) rotate(${rotation})`,
        );
        requestAnimationFrame(animate);
      };

      animate();
    }

    // 色変化アニメーション
    const irisCircle = svg.querySelector("#iris circle");
    if (irisCircle) {
      const startTime = Date.now();

      const animateColor = () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const loopDuration = ANIMATION_CONFIG.colorLoopDuration;
        const loopTime = elapsed % loopDuration;

        if (loopTime < 5) {
          irisCircle.setAttribute("fill", "hsl(0, 0%, 20%)");
        } else if (loopTime < 8) {
          const fadeProgress = (loopTime - 5) / 3;
          const lightness = 20 + fadeProgress * 20;
          irisCircle.setAttribute("fill", `hsl(0, 0%, ${lightness}%)`);
        } else if (loopTime < 17) {
          const adjustedTime = loopTime - 8;
          const lightness = 40 + Math.sin(adjustedTime * 0.8) * 15;
          irisCircle.setAttribute("fill", `hsl(0, 0%, ${lightness}%)`);
        } else {
          const endGradientValue = 40 + Math.sin(9 * 0.8) * 15;
          const fadeProgress = (loopTime - 17) / 3;
          const lightness =
            endGradientValue - (endGradientValue - 20) * fadeProgress;
          irisCircle.setAttribute("fill", `hsl(0, 0%, ${lightness}%)`);
        }

        requestAnimationFrame(animateColor);
      };

      animateColor();
    }

    // まつげアニメーション
    const animateEyelashes = () => {
      const eyelashLines = svg.querySelectorAll(".eyelash-line");
      const startTime = Date.now();
      const centerX = SVG_CONFIG.center.x;
      const centerY = SVG_CONFIG.center.y;

      const animate = () => {
        const elapsed = (Date.now() - startTime) / 1000;
        let index = 0;
        for (const line of eyelashLines) {
          if (isBlinkingRef.current) {
            index++;
            continue;
          }

          const x1 = Number.parseFloat(
            line.getAttribute("x1") || centerX.toString(),
          );
          const y1 = Number.parseFloat(
            line.getAttribute("y1") || centerY.toString(),
          );
          const angle = Math.atan2(y1 - centerY, x1 - centerX);

          const wavePhase = elapsed * 2 + index * 0.2;
          const lengthMultiplier = 1 + Math.sin(wavePhase) * 0.3;

          const baseLength = index < 60 ? 40 + Math.sin(index * 0.5) * 20 : 35;
          const newLength = baseLength * lengthMultiplier;
          const x2 = x1 + Math.cos(angle) * newLength;
          const y2 = y1 + Math.sin(angle) * newLength;

          line.setAttribute("x2", x2.toString());
          line.setAttribute("y2", y2.toString());
          index++;
        }

        requestAnimationFrame(animate);
      };

      animate();
    };

    setTimeout(() => {
      animateEyelashes();
    }, 100);

    return () => {
      clearInterval(blinkInterval);
    };
  }, []);

  return (
    <div
      style={{
        ...STYLES.scene,
        padding: 0,
        overflow: "hidden",
        opacity: showProfile ? 0 : 1,
        transition: STYLES.transition,
      }}
    >
      <svg
        ref={svgRef}
        width={SVG_CONFIG.size.width}
        height={SVG_CONFIG.size.height}
        viewBox={
          isMobile ? SVG_CONFIG.viewBox.mobile : SVG_CONFIG.viewBox.desktop
        }
        style={getSvgStyle()}
      >
        <title>nasjp.dev's watching you</title>
        <rect
          width={SVG_CONFIG.size.width}
          height={SVG_CONFIG.size.height}
          fill="#ffffff"
        />

        <g
          id="central-eye"
          style={{
            transformOrigin: `${SVG_CONFIG.center.x}px ${SVG_CONFIG.center.y}px`,
            transition: "transform 0.3s ease",
            opacity: eyeOpacity,
          }}
        >
          <Eyelashes isClient={isClient} />
          <Iris isClient={isClient} />

          {/* 挨拶テキスト */}
          <text
            x={textPosition.x}
            y={textPosition.y}
            fontSize="28"
            fontFamily="inherit"
            fontWeight="700"
            fill="#000000"
            opacity={showScrollText ? 0.9 : 0}
            style={{
              transition: "opacity 0.3s ease-in-out",
            }}
          >
            {currentText}
          </text>
        </g>
      </svg>
    </div>
  );
}
