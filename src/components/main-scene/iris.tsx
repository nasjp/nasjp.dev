import { IRIS_CONFIG, SVG_CONFIG } from "@/lib/constants";

interface IrisProps {
  isClient: boolean;
}

export default function Iris({ isClient }: IrisProps) {
  const centerX = SVG_CONFIG.center.x;
  const centerY = SVG_CONFIG.center.y;

  return (
    <>
      {/* 虹彩 */}
      <g
        id="iris"
        style={{
          transformOrigin: `${centerX}px ${centerY}px`,
          transition: "transform 0.15s ease-out",
        }}
      >
        <circle
          cx={centerX}
          cy={centerY}
          r={IRIS_CONFIG.radius}
          fill="#4a4a4a"
          stroke="#2c3e50"
          strokeWidth="2"
        />
        {IRIS_CONFIG.innerCircles.map((circle, index) => (
          <circle
            key={`iris-circle-radius-${circle.radius}-opacity-${circle.opacity}`}
            cx={centerX}
            cy={centerY}
            r={circle.radius}
            fill="none"
            stroke={
              index === 0 ? "#707070" : index === 1 ? "#909090" : "#b0b0b0"
            }
            strokeWidth={circle.strokeWidth}
            opacity={circle.opacity}
          >
            {circle.animate && (
              <>
                <animate
                  attributeName="r"
                  values={`${circle.radius};${circle.radius - 10};${circle.radius}`}
                  dur={index === 1 ? "3s" : "2s"}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values={`${circle.opacity};${circle.opacity + 0.4};${circle.opacity}`}
                  dur={index === 1 ? "3s" : "2s"}
                  repeatCount="indefinite"
                />
              </>
            )}
          </circle>
        ))}
      </g>

      {/* 虹彩のテクスチャ */}
      <g
        id="iris-texture"
        style={{
          transformOrigin: `${centerX}px ${centerY}px`,
          transition: "transform 0.15s ease-out",
        }}
      >
        {isClient &&
          Array.from({ length: IRIS_CONFIG.textureLines }, (_, i) => {
            const angle = (i * IRIS_CONFIG.textureAngleStep * Math.PI) / 180;
            const x1 =
              centerX + Math.cos(angle) * IRIS_CONFIG.textureInnerRadius;
            const y1 =
              centerY + Math.sin(angle) * IRIS_CONFIG.textureInnerRadius;
            const x2 =
              centerX + Math.cos(angle) * IRIS_CONFIG.textureOuterRadius;
            const y2 =
              centerY + Math.sin(angle) * IRIS_CONFIG.textureOuterRadius;

            return (
              <line
                key={`iris-texture-${angle.toFixed(4)}-${x1.toFixed(1)}-${y1.toFixed(1)}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#707070"
                strokeWidth="0.8"
                opacity="0.7"
              />
            );
          })}
      </g>

      {/* 瞳孔のハイライト */}
      <g
        id="pupil"
        style={{
          transformOrigin: `${centerX}px ${centerY}px`,
          transition: "transform 0.15s ease-out",
        }}
      >
        <circle
          cx={centerX - 10}
          cy={centerY - 10}
          r="8"
          fill="#d0d0d0"
          opacity="0.8"
        />
      </g>
    </>
  );
}
