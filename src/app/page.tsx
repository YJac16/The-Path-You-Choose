import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { DailyJourneyPrompt } from "@/components/DailyJourneyPrompt";
import { LandingActions } from "@/components/LandingActions";

export default function HomePage() {
  return (
    <AppShell>
      <div className="space-y-6 pt-2 pb-12 lg:rounded-3xl lg:border lg:border-ds-line lg:bg-ds-card/80 lg:p-8 lg:shadow-soft">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-[var(--primary)] lg:text-left">
          Interactive reflection · Āthariq Games
        </p>
        <h1 className="text-center text-3xl font-semibold leading-tight tracking-tight text-ds-text sm:text-4xl lg:text-left">
          The Path You Choose
        </h1>
        <p className="mx-auto max-w-xl text-center text-lg font-medium leading-spacious text-ds-text lg:mx-0 lg:text-left">
          Learn through choices. Grow through reflection.
        </p>
        <DailyJourneyPrompt />
        <LandingActions />
        <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-spacious text-ds-muted lg:mx-0 lg:text-left">
          A respectful space for new Muslims, lifelong learners, and curious
          explorers — paced for calm, not noise.
        </p>
        <div className="pt-1 text-center lg:text-left">
          <Link
            href="/start"
            className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-[var(--primary)] underline-offset-4 transition-opacity hover:underline"
          >
            Set or change your journey profile
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
