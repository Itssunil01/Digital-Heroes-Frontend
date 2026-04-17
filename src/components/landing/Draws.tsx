import { motion } from "framer-motion";

const tiers = [
  { match: "5", share: 40, label: "Jackpot Match", note: "Rolls over if unclaimed", accent: true },
  { match: "4", share: 35, label: "Four-Number Match", note: "Split equally between winners" },
  { match: "3", share: 25, label: "Three-Number Match", note: "Split equally between winners" },
];

export const Draws = () => {
  return (
    <section id="draws" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">The draw engine</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              A prize pool that{" "}
              <span className="text-gradient-lime">scales with the community.</span>
            </h2>
            <p className="mt-6 text-muted-foreground md:text-lg">
              Every month, a fixed portion of subscriptions becomes the prize pool.
              Three tiers, transparent maths, automatic payouts after winner verification.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {[
                "Random or algorithmic draw — admin selects per month",
                "Pre-publish simulation mode for full transparency",
                "Jackpot rolls if no one matches all five",
                "Equal split across multiple winners in the same tier",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-3">
              {tiers.map((t, i) => (
                <motion.div
                  key={t.match}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative overflow-hidden rounded-3xl border p-6 md:p-8 ${
                    t.accent
                      ? "border-primary/40 bg-gradient-to-br from-primary/15 via-surface-1 to-surface-1 shadow-glow-soft"
                      : "border-border bg-surface-1"
                  }`}
                >
                  <div className="flex items-center justify-between gap-6">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-display text-6xl font-bold leading-none md:text-7xl">
                          {t.match}
                        </span>
                        <div>
                          <p className="font-display text-lg font-semibold">{t.label}</p>
                          <p className="text-sm text-muted-foreground">{t.note}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">Pool share</p>
                      <p className={`font-display text-4xl font-bold md:text-5xl ${t.accent ? "text-primary" : "text-foreground"}`}>
                        {t.share}%
                      </p>
                    </div>
                  </div>

                  {/* progress bar */}
                  <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-surface-3">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${t.share}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className={t.accent ? "h-full bg-gradient-lime" : "h-full bg-foreground/70"}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
