"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { chapters } from "@/data/chapters";
import { useAudio } from "@/context/AudioContext";
import { useGame } from "@/context/GameContext";

export function DesktopSidebar() {
  const pathname = usePathname();
  const { state } = useGame();
  const { enabled, volume, setVolume } = useAudio();
  const completedCount = state.completedChapters.length;
  const totalChapters = chapters.length;
  const pct =
    totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  return (
    <aside
      aria-label="Journey overview"
      className="hidden lg:sticky lg:top-20 lg:flex lg:flex-col lg:gap-4"
    >
      <div className="rounded-2xl border border-ds-line bg-ds-card p-5 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
          Your Journey
        </p>
        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-2xl font-semibold tabular-nums text-ds-text">
            {completedCount} / {totalChapters}
          </span>
          <span className="text-xs text-ds-muted">{pct}% complete</span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-ds-line/60">
          <div
            className="h-full rounded-full bg-[var(--primary)] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-ds-line/70 pt-4 text-center">
          <div>
            <dt className="text-[11px] text-ds-muted">Knowledge</dt>
            <dd className="mt-0.5 text-base font-semibold tabular-nums text-ds-text">
              {state.metrics.knowledge}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-ds-muted">Reflection</dt>
            <dd className="mt-0.5 text-base font-semibold tabular-nums text-ds-text">
              {state.metrics.reflection}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-ds-muted">Awareness</dt>
            <dd className="mt-0.5 text-base font-semibold tabular-nums text-ds-text">
              {state.metrics.awareness}
            </dd>
          </div>
        </dl>

        <div className="mt-4 flex items-center justify-between border-t border-ds-line/70 pt-3 text-xs text-ds-muted">
          <span>Streak: {state.streak} day{state.streak === 1 ? "" : "s"}</span>
          <span>Badges: {state.badgesUnlocked.length}</span>
        </div>
      </div>

      <div className="rounded-2xl border border-ds-line bg-ds-card p-5 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ds-muted">
          Navigation
        </p>
        <div className="mt-3 flex flex-col gap-1.5">
          {[
            { href: "/", label: "Overview" },
            { href: "/game", label: "Current Chapter" },
            { href: "/progress", label: "Progress & Badges" },
            { href: "/start", label: "Journey Profile" },
          ].map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-h-11 items-center rounded-xl px-3 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                    : "text-ds-text hover:bg-ds-bg"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-ds-line bg-ds-card p-5 shadow-soft">
        <label
          htmlFor="desktop-volume"
          className="flex items-center justify-between text-xs font-medium text-ds-muted"
        >
          <span>Ambient & SFX Volume</span>
          <span className="tabular-nums">{enabled ? `${Math.round(volume * 100)}%` : "Muted"}</span>
        </label>
        <input
          id="desktop-volume"
          type="range"
          min={0}
          max={100}
          value={Math.round(volume * 100)}
          onChange={(e) => setVolume(Number(e.target.value) / 100)}
          className="mt-2.5 w-full accent-[var(--primary)]"
        />
      </div>
    </aside>
  );
}
