import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/PageShell";

const features = [
  "Monthly entry into 5-, 4- & 3-match draws",
  "Jackpot rollover access",
  "Last-5 score management",
  "Charity contribution (10% min, raise anytime)",
  "Winner verification & fast payouts",
  "Email alerts for draws & results",
];

const Subscribe = () => {
  return (
    <PageShell
      eyebrow="Membership"
      title="Pick your cadence."
      description="Authentication and payments connect in the next phase. For now, this is the page your Subscribe CTA lands on."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {[
          { name: "Monthly", price: 12, sub: "billed monthly", tag: "Flexible" },
          { name: "Yearly", price: 9, sub: "£108 billed yearly · save 25%", tag: "Best value", featured: true },
        ].map((p) => (
          <div
            key={p.name}
            className={`relative overflow-hidden rounded-3xl border p-7 ${
              p.featured
                ? "border-primary/40 bg-gradient-to-br from-primary/15 via-surface-1 to-surface-1 shadow-glow-soft"
                : "border-border bg-surface-1"
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-lg font-semibold">{p.name}</p>
              <span className="rounded-full border border-border bg-surface-2 px-2 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
                {p.tag}
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-5xl font-bold">£{p.price}</span>
              <span className="text-muted-foreground">/ month</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{p.sub}</p>

            <Button variant={p.featured ? "hero" : "cta"} className="mt-6 w-full">
              Continue with {p.name}
            </Button>

            <ul className="mt-6 space-y-2 text-sm">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-muted-foreground">
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-10 text-sm text-muted-foreground">
        Already a member?{" "}
        <Link to="/signin" className="text-primary underline-offset-4 hover:underline">Sign in</Link>
      </p>
    </PageShell>
  );
};

export default Subscribe;
