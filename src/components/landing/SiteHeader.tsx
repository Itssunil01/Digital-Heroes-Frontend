import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#draws", label: "Draws" },
  { href: "#charity", label: "Charity" },
  { href: "#pricing", label: "Pricing" },
];

export const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ✅ Detect logged-in user
  useEffect(() => {
    const loadUser = () => {
      const token = localStorage.getItem("token");

      if (token) {
        try {
          const payload = JSON.parse(atob(token.split(".")[1]));
          setUser(payload);
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    loadUser();
    window.addEventListener("storage", loadUser);

    return () => window.removeEventListener("storage", loadUser);
  }, []);

  // ✅ LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground">
            <span className="block h-2 w-2 rounded-full bg-background" />
          </span>
          Digital&nbsp;Heroes
        </a>

        {/* Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* RIGHT SIDE */}
        <div className="hidden items-center gap-3 md:flex">
          {!user ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link to="/signin">Sign in</Link>
              </Button>

              {/* ✅ NEW LOGIN BUTTON */}
              <Button asChild variant="outline" size="sm">
                <Link to="/login">Login</Link>
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="hero" size="sm">
                <Link to="/subscribe">Subscribe</Link>
              </Button>

              {/* Avatar */}
              <div
                onClick={() => navigate("/admin")}
                className="w-9 h-9 rounded-full bg-[#A3FF12] text-black flex items-center justify-center font-bold cursor-pointer hover:scale-105 transition"
              >
                {user?.email?.[0]?.toUpperCase() || "U"}
              </div>

              {/* ✅ UPDATED LOGOUT UI */}
              <button
                onClick={handleLogout}
                className="px-4 py-1.5 rounded-full border border-red-400 text-red-400 hover:bg-red-400 hover:text-black transition text-sm font-medium"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          aria-label="Open menu"
          className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base text-foreground hover:bg-surface-2"
                >
                  {l.label}
                </a>
              ))}

              <div className="mt-2 flex gap-2">
                {!user ? (
                  <>
                    <Button asChild variant="outline" className="flex-1">
                      <Link to="/signin" onClick={() => setOpen(false)}>
                        Sign in
                      </Link>
                    </Button>

                    <Button asChild variant="ghost" className="flex-1">
                      <Link to="/login" onClick={() => setOpen(false)}>
                        Login
                      </Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button asChild variant="hero" className="flex-1">
                      <Link to="/subscribe" onClick={() => setOpen(false)}>
                        Subscribe
                      </Link>
                    </Button>

                    <div
                      onClick={() => {
                        navigate("/admin");
                        setOpen(false);
                      }}
                      className="flex-1 flex items-center justify-center rounded-lg bg-[#A3FF12] text-black font-bold cursor-pointer"
                    >
                      {user?.email?.[0]?.toUpperCase() || "U"}
                    </div>

                    {/* MOBILE LOGOUT */}
                    <button
                      onClick={() => {
                        handleLogout();
                        setOpen(false);
                      }}
                      className="flex-1 rounded-lg border border-red-400 text-red-400 hover:bg-red-400 hover:text-black transition py-2"
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};