import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const FinalCTA = () => {
  const navigate = useNavigate();

  // ✅ HANDLE CTA CLICK
  const handleStartMembership = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/signin"); // 🚀 redirect if not logged in
    } else {
      navigate("/subscribe"); // ✅ go to subscription
    }
  };

  return (
    <section className="relative px-5 pb-24 md:px-8 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] border border-primary/30 bg-surface-1 p-10 text-center md:p-20"
          style={{ backgroundImage: "var(--gradient-radial-glow)" }}
        >
          <div className="absolute inset-0 -z-10 bg-grid opacity-40" />

          <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl">
            Your next round could change someone&apos;s month.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-muted-foreground md:text-lg">
            Join Digital Heroes and turn the game you already love into prizes, purpose, and impact.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            
            {/* 🔥 UPDATED BUTTON */}
            <Button
              variant="hero"
              size="xl"
              className="group"
              onClick={handleStartMembership}
            >
              Start your membership
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Button>

            {/* <Button asChild variant="ghost" size="xl">
              <a href="#faq">Read the FAQ</a>
            </Button> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const SiteFooter = () => (
  <footer className="border-t border-border bg-surface-1/60">
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
      <div className="flex items-center gap-2 font-display text-sm font-semibold">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground">
          <span className="block h-1.5 w-1.5 rounded-full bg-background" />
        </span>
        Digital Heroes
      </div>

      <p className="text-xs text-muted-foreground">
        © {new Date().getFullYear()} Digital Heroes. Play responsibly.
      </p>

      <div className="flex gap-6 text-xs text-muted-foreground">
        <a href="#" className="hover:text-foreground">Privacy</a>
        <a href="#" className="hover:text-foreground">Terms</a>
        <a href="#" className="hover:text-foreground">Contact</a>
      </div>
    </div>
  </footer>
);