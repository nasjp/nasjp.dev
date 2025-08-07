import { EYE_CONFIG, SVG_CONFIG } from "@/lib/constants";

interface EyelashesProps {
  isClient: boolean;
}

export default function Eyelashes({ isClient }: EyelashesProps) {
  const centerX = SVG_CONFIG.center.x;
  const centerY = SVG_CONFIG.center.y;

  return (
    <g id="eyelashes-group">
      {/* 外側のまつげ */}
      {isClient &&
        Array.from({ length: 60 }, (_, i) => {
          const angle = (i * 6 * Math.PI) / 180;
          const innerRadius = EYE_CONFIG.innerRadius;
          const outerRadius =
            EYE_CONFIG.outerRadiusBase +
            Math.sin(i * 0.5) * EYE_CONFIG.outerRadiusVariance;
          const x1 = centerX + Math.cos(angle) * innerRadius;
          const y1 = centerY + Math.sin(angle) * innerRadius;
          const x2 = centerX + Math.cos(angle) * outerRadius;
          const y2 = centerY + Math.sin(angle) * outerRadius;

          return (
            <line
              key={`eyelash-outer-${angle.toFixed(4)}-${innerRadius}-${outerRadius.toFixed(2)}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#2c3e50"
              strokeWidth="1.5"
              opacity={0.8}
              className="eyelash-line"
            />
          );
        })}

      {/* 内側のまつげ */}
      {isClient &&
        Array.from({ length: 40 }, (_, i) => {
          const angle = (i * 9 * Math.PI) / 180;
          const innerRadius = EYE_CONFIG.innerEyelashRadius;
          const outerRadius = EYE_CONFIG.innerEyelashOuterRadius;
          const x1 = centerX + Math.cos(angle) * innerRadius;
          const y1 = centerY + Math.sin(angle) * innerRadius;
          const x2 = centerX + Math.cos(angle) * outerRadius;
          const y2 = centerY + Math.sin(angle) * outerRadius;

          return (
            <line
              key={`eyelash-inner-${angle.toFixed(4)}-${innerRadius}-${outerRadius}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#2c3e50"
              strokeWidth="1"
              opacity={0.9}
            />
          );
        })}
    </g>
  );
}
