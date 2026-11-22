"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { DragonCanvas } from "./DragonCanvas";
import { soundSystem } from "./soundEffects";
import { personalData } from "@/data/personal";
import styles from "./DragonIntro.module.scss";
import { Volume2, VolumeX, FastForward, RotateCcw, ArrowDown } from "lucide-react";

const INITIAL_SCENE_STATE = {
  cameraZ: 14,
  cameraY: 0,
  mouthOpenProgress: 0,
  glowIntensity: 0.15,
  eyeIntensity: 0,
  dragonZ: -6,
  dragonY: -0.3,
  dragonScale: 1.1,
};

interface DragonIntroProps {
  onIntroComplete?: () => void;
  onEnterPortfolio?: () => void;
}

export const DragonIntro: React.FC<DragonIntroProps> = ({
  onIntroComplete,
  onEnterPortfolio,
}) => {
  const [sceneIndex, setSceneIndex] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isComplete, setIsComplete] = useState<boolean>(false);

  // Dragon 3D Scene Animation State
  const sceneStateRef = useRef({ ...INITIAL_SCENE_STATE });
  const [sceneState, setSceneState] = useState({ ...INITIAL_SCENE_STATE });

  const containerRef = useRef<HTMLDivElement>(null);
  const darknessOverlayRef = useRef<HTMLDivElement>(null);
  const foregroundRevealRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Sync state into React state for Three.js render loop
  const updateState = () => {
    setSceneState({ ...sceneStateRef.current });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onUpdate: updateState,
        onComplete: () => {
          setIsComplete(true);
          setSceneIndex(6);
          onIntroComplete?.();
        },
      });

      timelineRef.current = tl;

      // ================= SCENE 1: DARKNESS (0s - 2.5s) =================
      tl.set(darknessOverlayRef.current, { opacity: 0.98 })
        .set(foregroundRevealRef.current, { opacity: 0, pointerEvents: "none" })
        .set(scrollIndicatorRef.current, { opacity: 0 })
        .to({}, { duration: 1.5, onStart: () => setSceneIndex(1) });

      // ================= SCENE 2: DRAGON EMERGENCE (2.5s - 6s) =================
      tl.to(
        darknessOverlayRef.current,
        { opacity: 0.15, duration: 3.5, ease: "power2.inOut" },
        "scene2"
      )
        .to(
          sceneStateRef.current,
          {
            cameraZ: 6.5,
            dragonZ: -0.5,
            dragonY: 0,
            eyeIntensity: 1.2,
            glowIntensity: 0.75,
            duration: 3.5,
            ease: "power2.out",
            onStart: () => {
              setSceneIndex(2);
              soundSystem.playEmergenceDrone();
            },
          },
          "scene2"
        );

      // ================= SCENE 3: MOUTH OPENING (6s - 9s) =================
      tl.to(
        sceneStateRef.current,
        {
          mouthOpenProgress: 1.0,
          glowIntensity: 1.0,
          cameraZ: 5.5,
          cameraY: 0.2,
          duration: 2.8,
          ease: "power3.inOut",
          onStart: () => {
            setSceneIndex(3);
            soundSystem.playRoarShimmer();
          },
        },
        "scene3"
      );

      // ================= SCENE 4: PERSONAL REVEAL (9s - 12s) =================
      tl.to(
        foregroundRevealRef.current,
        {
          opacity: 1,
          duration: 1.8,
          pointerEvents: "auto",
          ease: "power2.out",
          onStart: () => setSceneIndex(4),
        },
        "scene4"
      )
        .fromTo(
          portraitRef.current,
          { scale: 0.88, opacity: 0, y: 30 },
          { scale: 1, opacity: 1, y: 0, duration: 1.6, ease: "power3.out" },
          "scene4"
        )
        .fromTo(
          textContentRef.current,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 1.6, ease: "power3.out" },
          "scene4+=0.3"
        );

      // ================= SCENE 5: DRAGON RETREAT (12s - 15s) =================
      tl.to(
        sceneStateRef.current,
        {
          dragonZ: -5.8,
          dragonY: 1.1,
          dragonScale: 0.82,
          mouthOpenProgress: 0.22,
          cameraZ: 7.2,
          cameraY: 0,
          glowIntensity: 0.45,
          eyeIntensity: 0.8,
          duration: 3.2,
          ease: "power2.inOut",
          onStart: () => setSceneIndex(5),
        },
        "scene5"
      );

      // ================= SCENE 6: ENTER PORTFOLIO (15s+) =================
      tl.to(
        scrollIndicatorRef.current,
        {
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
          onStart: () => setSceneIndex(6),
        },
        "scene6"
      );
    }, containerRef);

    return () => {
      ctx.revert();
      soundSystem.stopDrone();
    };
  }, [onIntroComplete]);

  // Skip Intro Action
  const handleSkipIntro = () => {
    if (timelineRef.current) {
      timelineRef.current.progress(1);
    }
    sceneStateRef.current = {
      cameraZ: 7.2,
      cameraY: 0,
      mouthOpenProgress: 0.22,
      glowIntensity: 0.45,
      eyeIntensity: 0.8,
      dragonZ: -5.8,
      dragonY: 1.1,
      dragonScale: 0.82,
    };
    updateState();
    setIsComplete(true);
    setSceneIndex(6);
    if (darknessOverlayRef.current) {
      darknessOverlayRef.current.style.opacity = "0.15";
    }
    if (foregroundRevealRef.current) {
      foregroundRevealRef.current.style.opacity = "1";
      foregroundRevealRef.current.style.pointerEvents = "auto";
    }
    if (scrollIndicatorRef.current) {
      scrollIndicatorRef.current.style.opacity = "1";
    }
    onIntroComplete?.();
  };

  // Video End Action – show personal board at 4th sec
  const handleVideoEnd = () => {
    setIsComplete(true);
    setSceneIndex(4);
    // Dim overlay like after scene 2
    if (darknessOverlayRef.current) {
      darknessOverlayRef.current.style.opacity = "0.15";
    }
    // Reveal foreground content
    if (foregroundRevealRef.current) {
      foregroundRevealRef.current.style.opacity = "1";
      foregroundRevealRef.current.style.pointerEvents = "auto";
    }
    // Show scroll indicator
    if (scrollIndicatorRef.current) {
      scrollIndicatorRef.current.style.opacity = "1";
    }
    onIntroComplete?.();
  };


  // Replay Intro Action
  const handleReplayIntro = () => {
    setIsComplete(false);
    setSceneIndex(1);
    timelineRef.current?.restart();
  };

  // Sound Toggle
  const handleToggleSound = () => {
    const active = soundSystem.toggleMute();
    setIsMuted(!active);
  };

  const handleScrollDown = () => {
    onEnterPortfolio?.();
    const target = document.getElementById("about");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const sceneTitles = [
    "",
    "Scene 1: Primordial Darkness",
    "Scene 2: Dragon Emergence",
    "Scene 3: Awakening Roar",
    "Scene 4: The Creator Revealed",
    "Scene 5: Guardian In The Shadows",
    "Scene 6: Enter The Portfolio",
  ];

  return (
    <section ref={containerRef} className={styles.introContainer} id="home">
      <DragonCanvas
        sceneState={sceneState}
        isBackgroundMode={isComplete || sceneIndex >= 5}
      />

      {/* Cinematic Darkness Veil */}
      <div ref={darknessOverlayRef} className={styles.darknessOverlay} />

      {/* Top HUD Controls */}
      <div className={styles.introControls}>
        <div className={styles.sceneBadge}>
          <span className="bullet" style={{ width: 6, height: 6, borderRadius: "50%", background: "#00e5ff" }} />
          {sceneTitles[sceneIndex]}
        </div>

        <div className={styles.buttonGroup}>
          <button
            type="button"
            className={styles.controlButton}
            onClick={handleToggleSound}
            aria-label={isMuted ? "Unmute atmospheric sound" : "Mute sound"}
            title="Toggle synthesized atmospheric audio"
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            <span>{isMuted ? "Sound: Off" : "Sound: On"}</span>
          </button>

          {!isComplete ? (
            <button
              type="button"
              className={styles.controlButton}
              onClick={handleSkipIntro}
              aria-label="Skip cinematic introduction"
            >
              <FastForward size={14} />
              <span>Skip Intro</span>
            </button>
          ) : (
            <button
              type="button"
              className={styles.controlButton}
              onClick={handleReplayIntro}
              aria-label="Replay cinematic introduction"
            >
              <RotateCcw size={14} />
              <span>Replay Intro</span>
            </button>
          )}
        </div>
      </div>

      {/* Foreground Personal Reveal (Scenes 4, 5, 6) */}
      <div ref={foregroundRevealRef} className={styles.foregroundReveal}>
        <div className={styles.revealContent}>
          {/* Central Portrait of Abhinav Raj */}
          <div ref={portraitRef} className={styles.portraitWrapper}>
            <Image
              src={personalData.portrait}
              alt="Abhinav Raj — Personal Portrait"
              width={560}
              height={700}
              priority
              className={styles.portraitImage}
            />
          </div>

          {/* Editorial Headline & Identity */}
          <div ref={textContentRef} className={styles.revealText}>
            <div className={styles.heroEyebrow}>
              <span className="bullet" style={{ width: 6, height: 6, borderRadius: "50%", background: "#00e5ff" }} />
              Personal Portfolio
            </div>
            <h1 className={styles.heroName}>Abhinav Raj</h1>
            <p className={styles.heroTagline}>{personalData.tagline}</p>
            <p className={styles.heroRole}>{personalData.role}</p>

            <div className={styles.ctaGroup}>
              <a href="#projects" className={styles.primaryButton}>
                <span>View My Work</span>
              </a>
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryButton}
              >
                <span>GitHub</span>
              </a>
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryButton}
              >
                <span>LinkedIn</span>
              </a>
              <a
                href={personalData.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryButton}
              >
                <span>Instagram</span>
              </a>
              <a href="#contact" className={styles.secondaryButton}>
                <span>Contact Me</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Down Indicator (Scene 6) */}
      <div
        ref={scrollIndicatorRef}
        className={styles.scrollIndicator}
        onClick={handleScrollDown}
        role="button"
        tabIndex={0}
        aria-label="Scroll down to portfolio contents"
      >
        <div className={styles.scrollMouse} />
        <span>Scroll to Explore</span>
        <ArrowDown size={14} />
      </div>
    </section>
  );
};
