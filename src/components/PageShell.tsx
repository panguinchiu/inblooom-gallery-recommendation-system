import { Navigation } from "@/components/Navigation";

type PageShellProps = {
  children: React.ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <Navigation />
      <main>{children}</main>
      <footer className="px-6 py-16 text-xs tracking-[0.16em] text-text-primary/45 sm:px-10">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-6">
          <span>Carol · QHHT · Taipei</span>
          <a className="text-[12px] tracking-[0.12em] opacity-55 hover:opacity-80" href="/admin">
            管理入口
          </a>
        </div>
      </footer>
    </div>
  );
}
