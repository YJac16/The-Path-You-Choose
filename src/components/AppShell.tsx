import { AthariqBar } from "@/components/AthariqBar";
import { DesktopSidebar } from "@/components/DesktopSidebar";
import { FooterNav } from "@/components/FooterNav";
import { Header } from "@/components/Header";

export function AppShell({
  children,
  showFooter = true,
}: {
  children: React.ReactNode;
  showFooter?: boolean;
}) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-ds-bg text-ds-text">
      <div className="ds-pattern" aria-hidden />
      <div className="relative z-10 flex min-h-dvh flex-col">
        <AthariqBar />
        <Header />
        <main
          className={`mx-auto w-full max-w-md flex-1 px-4 py-6 leading-[1.65] lg:max-w-5xl lg:px-8 lg:py-8 ${
            showFooter ? "pb-nav lg:pb-12" : "pb-8"
          }`}
        >
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start lg:gap-8">
            <div className="min-w-0">{children}</div>
            <DesktopSidebar />
          </div>
        </main>
        {showFooter ? <FooterNav /> : null}
      </div>
    </div>
  );
}
