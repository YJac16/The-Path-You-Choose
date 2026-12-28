"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const LEGACY_KEY = "tphyc-audio-enabled";
const SHARED_PREFS_KEY = "athariq_audio_prefs";

type AudioContextValue = {
  enabled: boolean;
  volume: number;
  setEnabled: (next: boolean | ((v: boolean) => boolean)) => void;
  setVolume: (next: number) => void;
};

const AudioContext = createContext<AudioContextValue | null>(null);

function persistPrefs(enabled: boolean, volume: number) {
  try {
    localStorage.setItem(LEGACY_KEY, String(enabled));
    localStorage.setItem(
      SHARED_PREFS_KEY,
      JSON.stringify({ muted: !enabled, volume })
    );
  } catch {
    /* ignore */
  }
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabledState] = useState(true);
  const [volume, setVolumeState] = useState(0.65);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const sharedRaw = localStorage.getItem(SHARED_PREFS_KEY);
      if (sharedRaw) {
        const parsed = JSON.parse(sharedRaw) as {
          muted?: boolean;
          volume?: number;
        };
        setEnabledState(!Boolean(parsed.muted));
        if (
          typeof parsed.volume === "number" &&
          parsed.volume >= 0 &&
          parsed.volume <= 1
        ) {
          setVolumeState(parsed.volume);
        }
      } else {
        const legacy = localStorage.getItem(LEGACY_KEY);
        if (legacy !== null) setEnabledState(legacy === "true");
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const setEnabled = useCallback(
    (next: boolean | ((v: boolean) => boolean)) => {
      setEnabledState((prev) => {
        const v = typeof next === "function" ? next(prev) : next;
        persistPrefs(v, volume);
        return v;
      });
    },
    [volume]
  );

  const setVolume = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(1, next));
      setVolumeState(clamped);
      persistPrefs(enabled, clamped);
    },
    [enabled]
  );

  const value = useMemo(
    () => ({
      enabled: ready ? enabled : true,
      volume,
      setEnabled,
      setVolume,
    }),
    [enabled, ready, volume, setEnabled, setVolume]
  );

  return (
    <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}
