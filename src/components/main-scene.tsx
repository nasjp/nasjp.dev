"use client";

import { useSceneTransition } from "@/hooks/useSceneTransition";
import { STYLES } from "@/lib/constants";
import EyeScene from "./main-scene/eye-scene";
import ProfileScene from "./main-scene/profile-scene";

export default function MainScene() {
  const { showProfile } = useSceneTransition();

  return (
    <div style={STYLES.container}>
      <EyeScene showProfile={showProfile} />
      <ProfileScene showProfile={showProfile} />
    </div>
  );
}
