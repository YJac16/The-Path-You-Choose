"use client";

import { useEffect, useRef } from "react";
import { useAudio } from "@/context/AudioContext";
import { withBasePath } from "@/lib/basePath";

export function AmbientSound() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const { enabled, volume } = useAudio();

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = Math.max(0, Math.min(1, volume * 0.35));

    if (!enabled) {
      el.pause();
      return;
    }

    const tryPlay = () => {
      if (!audioRef.current) return;
      if (!audioRef.current.paused) return;
      void audioRef.current.play().catch(() => {
        /* wait for first user gesture */
      });
    };

    tryPlay();

    const onGesture = () => {
      tryPlay();
    };

    window.addEventListener("pointerdown", onGesture, { passive: true });
    window.addEventListener("keydown", onGesture, { passive: true });
    window.addEventListener("click", onGesture, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", onGesture);
      window.removeEventListener("keydown", onGesture);
      window.removeEventListener("click", onGesture);
    };
  }, [enabled, volume]);

  return (
    <audio
      ref={audioRef}
      loop
      preload="metadata"
      className="pointer-events-none fixed h-0 w-0 opacity-0"
      aria-hidden
    >
      <source src={withBasePath("/audio/calm-ambient.mp3")} type="audio/mpeg" />
    </audio>
  );
}
