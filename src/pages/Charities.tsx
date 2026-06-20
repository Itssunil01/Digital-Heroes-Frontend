import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Heart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/PageShell";

const ALL = [
  "All",
  "Environment",
  "Education",
  "Food security",
  "Mental health",
  "Animal welfare",
];

const charities = [
  {
    name: "Ocean Rescue",
    tag: "Environment",
    pct: 72,
    blurb: "Cleaning coastlines and protecting marine life.",
    img: "https://www.northwaleswildlifetrust.org.uk/sites/default/files/styles/scaled_default/public/2023-11/Ocean%20rescue%20champion%20mentors%20ii.jpg?itok=HfxEUxKh",
  },
  {
    name: "Bright Futures",
    tag: "Education",
    pct: 58,
    blurb: "Scholarships and tutoring for underserved kids.",
    img: "https://www.vedantu.com/seo/content-images/b0642f15-83dd-4d2b-ad2b-2ba141f78c7f_ChatGPT_Image_Feb_27,_2026,_05_07_46_PM.png",
  },
  {
    name: "Hope Kitchens",
    tag: "Food security",
    pct: 84,
    blurb: "Hot meals and pantries for families in need.",
    img: "https://static3.grubbio.com/70951g-albums-9.jpg",
  },
  {
    name: "Mind Matters",
    tag: "Mental health",
    pct: 41,
    blurb: "Free counselling and crisis support lines.",
    img: "https://media.gettyimages.com/id/1396103779/vector/mental-health-awareness-month.jpg?s=612x612&w=0&k=20&c=k-Jges1rMdZF77k24xzS7hXpGv1vMXPuO3yYnAtfjpU=",
  },
  {
    name: "Pawprints",
    tag: "Animal welfare",
    pct: 63,
    blurb: "Rescue, rehab and rehoming for abandoned animals.",
    img: "https://media.gettyimages.com/id/2238388901/photo/farmer-petting-cow-on-a-farm-with-clipboard.jpg?s=612x612&w=0&k=20&c=D1qce_Z79GIbxZiXDiwy3fP1KoqZzt44iD68Fp7HJAA=",
  },
  {
    name: "Green Roots",
    tag: "Environment",
    pct: 35,
    blurb: "Reforestation and urban green spaces.",
    img: "https://media.gettyimages.com/id/1505830843/photo/man-using-remote-control-next-to-wind-turbines-and-solar-panels.jpg?s=612x612&w=0&k=20&c=3fPg5HXISdXydLLBJj11lIZMVpEaS2riCKzGE4sLEl4=",
  },
];

const Charities = () => {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = charities.filter(
    (c) =>
      (filter === "All" || c.tag === filter) &&
      c.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <PageShell
      eyebrow="Charity directory"
      title="Find a cause to back."
      description="Pick one when you subscribe — or send a one-off donation right from a charity profile."
    >
      {/* SEARCH + FILTER */}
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

      {/* CARDS */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {filtered.map((c) => (
          <Link
            key={c.name}
            to={`/charities/${c.name.toLowerCase().replace(/\s+/g, "-")}`}
            className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-1 p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
          >
            {/* TOP CONTENT */}
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {/* IMAGE */}
                  <img
                    src={c.img}
                    alt={c.name}
                    className="h-12 w-12 rounded-xl object-cover border border-border transition group-hover:scale-105"
                  />

                  <div>
                    <p className="font-display text-lg font-semibold">
                      {c.name}
                    </p>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">
                      {c.tag}
                    </p>
                  </div>
                </div>

                <Heart className="h-4 w-4 text-accent" />
              </div>

              <p className="mt-3 text-sm text-muted-foreground">
                {c.blurb}
              </p>
            </div>

            {/* PROGRESS */}
            <div className="mt-5">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
                <div
                  className="h-full bg-gradient-charity transition-all duration-500"
                  style={{ width: `${c.pct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {c.pct}% funded this month
              </p>
            </div>
          </Link>
        ))}

        {filtered.length === 0 && (
          <p className="col-span-full py-12 text-center text-muted-foreground">
            No charities match.
          </p>
        )}
      </div>

      {/* CTA */}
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