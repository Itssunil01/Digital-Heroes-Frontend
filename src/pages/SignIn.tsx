import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageShell } from "@/components/PageShell";

const SignIn = () => {
  return (
    <PageShell
      eyebrow="Welcome back"
      title="Sign in to your account."
      description="Real authentication arrives in the next phase. This page is wired up so navigation works today."
    >
      <form
        onSubmit={(e) => e.preventDefault()}
        className="max-w-md space-y-5 rounded-3xl border border-border bg-surface-1 p-7 shadow-card"
      >
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="••••••••" />
        </div>
        <Button variant="hero" className="w-full" type="submit">Sign in</Button>
        <p className="text-center text-sm text-muted-foreground">
          New here?{" "}
          <Link to="/subscribe" className="text-primary underline-offset-4 hover:underline">
            Start your membership
          </Link>
        </p>
      </form>
    </PageShell>
  );
};

export default SignIn;
