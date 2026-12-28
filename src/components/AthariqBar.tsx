"use client";

import { useEffect, useState } from "react";
import { useAudio } from "@/context/AudioContext";
import { STORAGE_KEY } from "@/types/game";

const HUB_GAME_URL = "https://www.athariqgames.com/play/path/";

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(b64: string): string {
  const padded =
    b64.replace(/-/g, "+").replace(/_/g, "/") +
    "===".slice((b64.length + 3) % 4);
  const bin = atob(padded);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function AthariqBar() {
  const { enabled: soundOn, setEnabled: setSoundOn } = useAudio();
  const [handoffUrl, setHandoffUrl] = useState<string | null>(null);

  useEffect(() => {
    // 1. Handle #import=<base64url> save migration
    const hash = window.location.hash || "";
    if (hash.startsWith("#import=")) {
      const payload = hash.slice("#import=".length);
      try {
        const json = fromBase64Url(payload);
        const parsed = JSON.parse(json) as Record<string, unknown>;
        if (parsed && typeof parsed === "object") {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          window.history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search
          );
          window.location.reload();
          return;
        }
      } catch {
        /* ignore invalid import */
      }
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }

    // 2. Show handoff banner on old standalone *.vercel.app URL if save exists
    const isOldStandalone =
      window.location.hostname === "the-path-you-choose.vercel.app" &&
      !window.location.pathname.startsWith("/play/");
    if (isOldStandalone) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          setHandoffUrl(`${HUB_GAME_URL}#import=${toBase64Url(raw)}`);
        }
      } catch {
        /* ignore */
      }
    }
  }, []);

  return (
    <>
      {handoffUrl ? (
        <div
          role="region"
          aria-label="Move save to Athariq Games"
          className="flex flex-wrap items-center justify-center gap-2 border-b border-ds-line bg-[#1c1d1f] px-3 py-2 text-xs text-[#f3f1ee] sm:text-sm"
        >
          <span>Playing on an older link?</span>
          <a
            href={handoffUrl}
            className="font-semibold text-[#9fd8a9] underline underline-offset-2"
          >
            Move my save to Athariq Games →
          </a>
          <button
            type="button"
            onClick={() => setHandoffUrl(null)}
            className="ml-1 min-h-9 min-w-9 text-base text-[#b8b4ae]"
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      ) : null}
      <nav
        aria-label="Āthariq Games navigation"
        className="safe-top sticky top-0 z-50 flex min-h-11 items-center justify-between gap-2 border-b border-ds-line/90 bg-ds-bg/95 px-3 backdrop-blur-md sm:px-6"
      >
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          href="/"
          className="inline-flex min-h-11 min-w-11 items-center gap-1 rounded-lg px-2 text-sm font-medium text-ds-text transition-colors hover:bg-ds-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary)]"
        >
          ← Athariq
        </a>
        <span className="truncate text-xs font-semibold uppercase tracking-[0.12em] text-ds-muted">
          The Path You Choose
        </span>
        <button
          type="button"
          onClick={() => setSoundOn((v) => !v)}
          aria-pressed={!soundOn}
          aria-label={soundOn ? "Mute audio" : "Unmute audio"}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2.5 text-xs font-medium text-ds-text transition-colors hover:bg-ds-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary)] sm:text-sm"
        >
          {soundOn ? "🔊 Audio" : "🔇 Muted"}
        </button>
      </nav>
    </>
  );
}
