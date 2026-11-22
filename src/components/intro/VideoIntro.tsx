// src/components/intro/VideoIntro.tsx
"use client";

import React, { useEffect, useRef } from "react";
import styles from "./DragonIntro.module.scss";

/**
 * Props for the video intro component.
 * - `onIntroComplete`: called after the intro sequence is considered finished.
 * - `onEnterPortfolio`: called when the user clicks the "Skip Intro" button.
 * - `onVideoEnd`: called **3 seconds after the video starts** to reveal the personal panel.
 */
export interface VideoIntroProps {
  onIntroComplete?: () => void;
  onEnterPortfolio?: () => void;
  onVideoEnd?: () => void;
}

export const VideoIntro: React.FC<VideoIntroProps> = ({
  onIntroComplete,
  onEnterPortfolio,
  onVideoEnd,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      // First trigger any early‑board logic
      onVideoEnd?.();
      // Then notify the parent that the intro sequence is done
      requestAnimationFrame(() => {
        onIntroComplete?.();
      });
    };

    video.addEventListener("ended", handleEnded);
    // Autoplay may be blocked; muted + playsInline helps.
    video.play().catch(() => {});

    return () => {
      video.removeEventListener("ended", handleEnded);
    };
  }, [onIntroComplete, onVideoEnd]);

  return (
    <section className={styles.introContainer} id="home">
      <video
        ref={videoRef}
        className={styles.videoBg}
        src="/video/dragon-intro.mp4"
        muted
        playsInline
      loop={false}
      />
      {/* Controls – reuse existing markup */}
      <div className={styles.introControls}>
        <div className={styles.sceneBadge}>
          <span
            className="bullet"
            style={{ width: 6, height: 6, borderRadius: "50%", background: "#00e5ff" }}
          />
          <span>Intro Video</span>
        </div>
        <div className={styles.buttonGroup}>
          {/* Skip button – jumps straight to portfolio */}
          <button
            type="button"
            className={styles.controlButton}
            aria-label="Skip intro"
            onClick={() => {
              onEnterPortfolio?.();
            }}
          >
            <span>Skip Intro</span>
          </button>
        </div>
      </div>
    </section>
  );
};
