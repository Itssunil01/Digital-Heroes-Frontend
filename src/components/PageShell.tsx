import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PageShellProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export const PageShell = ({ eyebrow, title, description, children }: PageShellProps) => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground">
              <span className="block h-2 w-2 rounded-full bg-background" />
            </span>
            Digital&nbsp;Heroes
          </Link>
          <Button asChild variant="ghost" size="sm">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" /> Back home
            </Link>
          </Button>
        </div>
      </header>

      <main className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid opacity-50" />
        <div className="absolute inset-0 -z-10" style={{ backgroundImage: "var(--gradient-radial-glow)" }} />

        <div className="mx-auto max-w-3xl px-5 pb-24 pt-20 md:px-8 md:pt-28">
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          )}
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-muted-foreground md:text-lg">{description}</p>
          )}
          {children && <div className="mt-12">{children}</div>}
        </div>
      </main>
    </div>
  );
};
