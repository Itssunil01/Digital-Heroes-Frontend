import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  "Monthly entry into 5-, 4- & 3-match draws",
  "Jackpot rollover access",
  "Last-5 score management",
  "Charity contribution (10% minimum, raise anytime)",
  "Winner verification & fast payouts",
  "Email alerts for draws and results",
];

export const Pricing = () => {
  const [yearly, setYearly] = useState(true);
  const navigate = useNavigate();

  const monthly = 1500;
  const yearlyPrice = 1140; // ~25% off
  const displayPrice = yearly ? Math.round(yearlyPrice / 12) : monthly;

  // ✅ SUBSCRIBE HANDLER
  const handleSubscribe = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      // 🚀 Not logged in → go to signup
      navigate("/signin");
    } else {
      // ✅ Logged in → go to payment page
      navigate("/subscribe");
    }
  };

  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Membership
        </p>

        <h2 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
          One plan. Two cadences.{" "}
          <span className="text-gradient-lime">Zero gimmicks.</span>
        </h2>

        <p className="mt-5 text-muted-foreground md:text-lg">
          Cancel anytime. Switch your charity anytime. Increase your contribution anytime.
        </p>

        {/* Toggle */}
        <div className="mt-8 inline-flex rounded-full border border-border bg-surface-1 p-1 text-sm">
          <button
            onClick={() => setYearly(false)}
            className={`rounded-full px-4 py-2 transition ${
              !yearly
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground"
            }`}
          >
            Monthly
          </button>

          <button
            onClick={() => setYearly(true)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 transition ${
              yearly
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground"
            }`}
          >
            Yearly
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                yearly
                  ? "bg-primary-foreground/15 text-primary-foreground"
                  : "bg-primary/15 text-primary"
              }`}
            >
              −25%
            </span>
          </button>
        </div>
      </div>

      {/* Card */}
      <div className="mx-auto mt-12 max-w-2xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-gradient-to-br from-surface-2 via-surface-1 to-surface-1 p-8 shadow-glow-soft md:p-12"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <div>
              <p className="font-display text-sm uppercase tracking-widest text-muted-foreground">
                Hero Membership
              </p>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-6xl font-bold tracking-tight md:text-7xl">
                  RS {displayPrice}
                </span>
                <span className="text-muted-foreground">/ month</span>
              </div>

              {yearly && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Billed RS{yearlyPrice} yearly
                </p>
              )}
            </div>

            {/* 🔥 UPDATED BUTTON */}
            <Button variant="hero" size="lg" onClick={handleSubscribe}>
              Subscribe now
            </Button>
          </div>

          <div className="my-8 h-px w-full bg-border" />

          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-3 w-3" />
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};