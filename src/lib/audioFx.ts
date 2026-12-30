import { withBasePath } from "@/lib/basePath";

const CLICK = withBasePath("/audio/click.mp3");

let clickEl: HTMLAudioElement | null = null;

function getAudioPrefs(): { muted: boolean; volume: number } {
  if (typeof window === "undefined") return { muted: false, volume: 0.65 };
  try {
    const raw = localStorage.getItem("athariq_audio_prefs");
    if (raw) {
      const p = JSON.parse(raw) as { muted?: boolean; volume?: number };
      return {
        muted: Boolean(p.muted),
        volume:
          typeof p.volume === "number" && p.volume >= 0 && p.volume <= 1
            ? p.volume
            : 0.65,
      };
    }
  } catch {
    /* ignore */
  }
  return { muted: false, volume: 0.65 };
}

function getClickAudio() {
  if (typeof window === "undefined") return null;
  if (!clickEl) {
    clickEl = new Audio(CLICK);
  }
  return clickEl;
}

export function playClickSound() {
  try {
    const prefs = getAudioPrefs();
    if (prefs.muted) return;
    const a = getClickAudio();
    if (!a) return;
    a.volume = Math.max(0.05, prefs.volume * 0.55);
    a.currentTime = 0;
    void a.play();
  } catch {
    /* autoplay / missing file */
  }
}
