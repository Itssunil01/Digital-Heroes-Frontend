import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Heart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/PageShell";

const ALL = ["All", "Environment", "Education", "Food security", "Mental health", "Animal welfare"];

const charities = [
  { name: "Ocean Rescue", tag: "Environment", pct: 72, blurb: "Cleaning coastlines and protecting marine life." },
  { name: "Bright Futures", tag: "Education", pct: 58, blurb: "Scholarships and tutoring for underserved kids." },
  { name: "Hope Kitchens", tag: "Food security", pct: 84, blurb: "Hot meals and pantries for families in need." },
  { name: "Mind Matters", tag: "Mental health", pct: 41, blurb: "Free counselling and crisis support lines." },
  { name: "Pawprints", tag: "Animal welfare", pct: 63, blurb: "Rescue, rehab and rehoming for abandoned animals." },
  { name: "Green Roots", tag: "Environment", pct: 35, blurb: "Reforestation and urban green spaces." },
];

const Charities = () => {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = charities.filter(
    (c) =>
      (filter === "All" || c.tag === filter) &&
      c.name.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <PageShell
      eyebrow="Charity directory"
      title="Find a cause to back."
      description="Pick one when you subscribe — or send a one-off donation right from a charity profile."
    >
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search charities…"
            className="h-12 rounded-full border-border bg-surface-1 pl-11"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {ALL.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`rounded-full border px-3 py-1.5 text-xs transition ${
                filter === t
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface-1 text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {filtered.map((c) => (
          <div
            key={c.name}
            className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-1 p-6 transition hover:-translate-y-1 hover:border-primary/40"
          >
            <div>
              <div className="flex items-center justify-between">
                <p className="font-display text-lg font-semibold">{c.name}</p>
                <Heart className="h-4 w-4 text-accent" />
              </div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.tag}</p>
              <p className="mt-3 text-sm text-muted-foreground">{c.blurb}</p>
            </div>
            <div className="mt-5">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
                <div
                  className="h-full bg-gradient-charity"
                  style={{ width: `${c.pct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{c.pct}% funded this month</p>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-12 text-center text-muted-foreground">No charities match.</p>
        )}
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-3">
        <Button asChild variant="charity" size="lg">
          <Link to="/subscribe">Subscribe & pick a charity</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link to="/charities/submit">Submit a charity</Link>
        </Button>
      </div>
    </PageShell>
  );
};

export default Charities;
