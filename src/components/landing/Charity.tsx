import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const causes = [
  {
    name: "Ocean Rescue",
    tag: "Environment",
    pct: 72,
    img: "https://www.northwaleswildlifetrust.org.uk/sites/default/files/styles/scaled_default/public/2023-11/Ocean%20rescue%20champion%20mentors%20ii.jpg?itok=HfxEUxKh",
  },
  {
    name: "Bright Futures",
    tag: "Education",
    pct: 58,
    img: "https://www.vedantu.com/seo/content-images/b0642f15-83dd-4d2b-ad2b-2ba141f78c7f_ChatGPT_Image_Feb_27,_2026,_05_07_46_PM.png",
  },
  {
    name: "Hope Kitchens",
    tag: "Food security",
    pct: 84,
    img: "https://static3.grubbio.com/70951g-albums-9.jpg",
  },
  {
    name: "Mind Matters",
    tag: "Mental health",
    pct: 41,
    img: "https://media.gettyimages.com/id/1396103779/vector/mental-health-awareness-month.jpg?s=612x612&w=0&k=20&c=k-Jges1rMdZF77k24xzS7hXpGv1vMXPuO3yYnAtfjpU=",
  },
];

export const Charity = () => {
  return (
    <section id="charity" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-surface-2 via-surface-1 to-background p-8 md:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* LEFT CONTENT */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-xs font-medium text-accent">
                <Heart className="h-3.5 w-3.5" /> Charity-first
              </span>

              <h2 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                Every membership lifts a cause you{" "}
                <span className="bg-gradient-charity bg-clip-text text-transparent">
                  actually care about.
                </span>
              </h2>

              <p className="mt-5 text-muted-foreground md:text-lg">
                Pick a charity at signup. A minimum of 10% of your fee goes there — and you can dial it
                higher whenever you want. Or send a one-off donation, no game required.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="charity" size="lg" className="group">
                  <Link to="/charities">
                    Browse the directory
                    <ArrowRight className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>

                <Button asChild variant="outline" size="lg">
                  <Link to="/charities/submit">Submit a charity</Link>
                </Button>
              </div>
            </div>

            {/* RIGHT CARDS */}
            <div className="space-y-3">
              {causes.map((c, i) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  {/* ✅ CLICKABLE CARD */}
                  <Link
                    to={`/charities/${c.name.toLowerCase().replace(/\s+/g, "-")}`}
                    className="block rounded-2xl border border-border bg-surface-1/70 p-5 backdrop-blur transition hover:border-primary/40 hover:shadow-lg"
                  >
                    {/* HEADER */}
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

                      <span className="font-display text-sm text-muted-foreground">
                        {c.pct}% funded
                      </span>
                    </div>

                    {/* PROGRESS BAR */}
                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${c.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.15 + i * 0.08 }}
                        className="h-full bg-gradient-charity"
                      />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};