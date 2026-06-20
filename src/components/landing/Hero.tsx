import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroGlow from "@/assets/hero-glow.jpg";

export const Hero = () => {
  const navigate = useNavigate();

  // ✅ HANDLE SUBSCRIBE CLICK
  const handleStartMembership = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login"); // 🚀 redirect if not logged in
    } else {
      navigate("/subscribe"); // ✅ go to subscription
    }
  };

  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      {/* background layers */}
      <div className="absolute inset-0 -z-10 bg-grid opacity-60" />
      <div
        className="absolute inset-0 -z-10"
        style={{ backgroundImage: "var(--gradient-radial-glow)" }}
      />
      <img
        src={heroGlow}
        alt=""
        aria-hidden="true"
        width={1600}
        height={1200}
        className="pointer-events-none absolute -right-40 -top-32 -z-10 hidden w-[900px] opacity-60 mix-blend-screen md:block"
      />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Monthly draws · Real charity impact
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-5xl font-display text-5xl font-bold leading-[0.95] tracking-tight text-balance md:text-7xl lg:text-[5.5rem]"
        >
          Play your scores.{" "}
          <span className="text-gradient-lime">Win the month.</span>{" "}
          Give back every time.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-7 max-w-2xl text-lg text-muted-foreground md:text-xl"
        >
          A subscription that turns your last five Stableford scores into entries for monthly
          prize draws — while a portion of every membership fuels the charity you choose.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          {/* 🔥 UPDATED BUTTON */}
          <Button variant="hero" size="xl" className="group" onClick={handleStartMembership}>
            Start your membership
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Button>

          <Button asChild variant="outline" size="xl">
            <a href="#draws">See how draws work</a>
          </Button>
        </motion.div>

        {/* stat band */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4"
        >
          {[
            { k: "10%+", v: "of every sub to charity" },
            { k: "5", v: "scores power your entry" },
            { k: "Monthly", v: "draws & jackpot rollover" },
            { k: "100%", v: "transparent prize pool" },
          ].map((s) => (
            <div key={s.v} className="bg-surface-1 p-6 md:p-8">
              <dt className="font-display text-3xl font-bold text-foreground md:text-4xl">
                {s.k}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">{s.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};