import { ANIMATION_CONFIG } from "@/lib/constants";
import { useEffect, useState } from "react";

export const useSceneTransition = () => {
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    // 10秒後にプロフィールに遷移
    const transitionTimer = setTimeout(() => {
      setShowProfile(true);
    }, ANIMATION_CONFIG.sceneTransitionDelay);

    return () => {
      clearTimeout(transitionTimer);
    };
  }, []);

  // ループ機能: プロフィールシーン表示後に目のシーンに戻る遷移
  useEffect(() => {
    if (!showProfile) return;

    const loopTimer = setTimeout(() => {
      setShowProfile(false);
    }, ANIMATION_CONFIG.sceneTransitionDelay);

    return () => {
      clearTimeout(loopTimer);
    };
  }, [showProfile]);

  // ループ機能: 目のシーン表示後にプロフィールシーンに戻る遷移
  useEffect(() => {
    if (showProfile) return;

    const returnTimer = setTimeout(() => {
      setShowProfile(true);
    }, ANIMATION_CONFIG.sceneTransitionDelay);

    return () => {
      clearTimeout(returnTimer);
    };
  }, [showProfile]);

  return { showProfile };
};
