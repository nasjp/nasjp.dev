import { useResponsive } from "@/hooks/useResponsive";
import Image from "next/image";

interface ProfileSceneProps {
  showProfile: boolean;
}

export default function ProfileScene({ showProfile }: ProfileSceneProps) {
  const {
    getProfileContainerStyle,
    getImageContainerStyle,
    getGapStyle,
    getTitleStyle,
    getTextStyle,
  } = useResponsive();

  return (
    <div style={getProfileContainerStyle(showProfile)}>
      <div style={getGapStyle()}>
        <div style={getImageContainerStyle()}>
          <Image
            src="/gohan.webp"
            alt="Gohan"
            width={360}
            height={343}
            loading="lazy"
            style={{
              width: "100%",
              height: "auto",
              maxHeight: "100%",
              objectFit: "contain",
              filter: "contrast(1.25) brightness(1.1) saturate(0)",
            }}
          />
        </div>
        <h1 style={getTitleStyle()}>nasjp.dev</h1>
        <p style={getTextStyle()}>
          Software engineer, looking for
          <br />
          an adrenaline-pumping opportunity
        </p>
      </div>
    </div>
  );
}
