import { motion } from "framer-motion";
import { UserPlus, ListChecks, Trophy, Heart } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Subscribe",
    body: "Pick monthly or yearly. Choose the charity that gets a share of every payment.",
  },
  {
    icon: ListChecks,
    title: "Log your last 5",
    body: "Enter your most recent Stableford scores (1–45). New scores replace your oldest automatically.",
  },
  {
    icon: Trophy,
    title: "Enter the draw",
    body: "Each month, your numbers go into 5-, 4- and 3-match draws. Jackpot rolls if no one hits five.",
  },
  {
    icon: Heart,
    title: "Charity wins too",
    body: "A guaranteed slice of every membership goes to your chosen cause — increase it whenever you like.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">How it works</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Four steps. Real prizes. Real impact.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            We replaced the lottery ticket with the round you already played. Your scores
            become your entries — every month.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-surface-1 p-7 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/5 blur-2xl transition-opacity group-hover:bg-primary/15" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
