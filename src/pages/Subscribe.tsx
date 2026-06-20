import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/PageShell";
import { useState } from "react";

// 👇 Razorpay global type
interface RazorpayInstance {
  open: () => void;
}

interface RazorpayConstructor {
  new (options: any): RazorpayInstance;
}

declare global {
  interface Window {
    Razorpay: RazorpayConstructor;
  }
}

const features = [
  "Monthly entry into 5-, 4- & 3-match draws",
  "Jackpot rollover access",
  "Last-5 score management",
  "Charity contribution (10% min, raise anytime)",
  "Winner verification & fast payouts",
  "Email alerts for draws & results",
];

type Plan = {
  name: string;
  price: number;
  sub: string;
  tag: string;
  featured?: boolean;
};

const plans: Plan[] = [
  { name: "Monthly", price: 999, sub: "billed monthly", tag: "Flexible" },
  {
    name: "Yearly",
    price: 8999,
    sub: "₹8999 billed yearly · save 25%",
    tag: "Best value",
    featured: true,
  },
];

const Subscribe = () => {
  const [loading, setLoading] = useState<string | null>(null);

  //  Load Razorpay SDK
  const loadRazorpayScript = () => {
    return new Promise<boolean>((resolve) => {
      if (window.Razorpay) return resolve(true);

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async (plan: Plan) => {
    setLoading(plan.name);

    try {
      //  Check key
      const key = import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (!key) {
        alert("Razorpay key missing. Check .env");
        return;
      }

      // 1. Load SDK
      const isLoaded = await loadRazorpayScript();
      if (!isLoaded) {
        alert("Failed to load Razorpay SDK");
        return;
      }

      // 2. Create Order
      const res = await fetch(
        "https://digital-hero-project.onrender.com/api/payment/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ amount: plan.price }),
        }
      );

      if (!res.ok) {
        const text = await res.text();
        console.error("Backend error:", text);
        throw new Error("Order creation failed");
      }

      const order = await res.json();
      console.log("ORDER:", order);

      if (!order?.id || !order?.amount) {
        throw new Error("Invalid order response");
      }

      // 3. Razorpay config
      const options = {
        key,
        amount: order.amount,
        currency: "INR",
        name: "Digital Heroes",
        description: `${plan.name} Subscription`,
        order_id: order.id,

        handler: async function (response: any) {
          try {
            const verifyRes = await fetch(
              "https://digital-hero-project.onrender.com/api/payment/verify",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(response),
              }
            );

            if (!verifyRes.ok) {
              throw new Error("Verification failed");
            }

            const data = await verifyRes.json();

            if (data.success) {
              alert(" Payment successful!");
            } else {
              alert(" Payment verification failed");
            }
          } catch (err) {
            console.error(err);
            alert("Verification error");
          }
        },

        modal: {
          ondismiss: () => {
            console.log("Payment popup closed");
          },
        },

        prefill: {
          name: "User Name",
          email: "user@example.com",
        },

        theme: {
          color: "#6366f1",
        },
      };

      // 4. Open Razorpay
      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(null);
    }
  };

  return (
    <PageShell
      eyebrow="Membership"
      title="Pick your cadence."
      description="Secure payments powered by Razorpay."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative overflow-hidden rounded-3xl border p-7 ${
              p.featured
                ? "border-primary/40 bg-gradient-to-br from-primary/15 via-surface-1 to-surface-1 shadow-glow-soft"
                : "border-border bg-surface-1"
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-lg font-semibold">{p.name}</p>
              <span className="rounded-full border border-border bg-surface-2 px-2 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
                {p.tag}
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-5xl font-bold">
                ₹{p.price}
              </span>
              <span className="text-muted-foreground">
                / {p.name === "Monthly" ? "month" : "year"}
              </span>
            </div>

            <p className="mt-1 text-xs text-muted-foreground">{p.sub}</p>

            <Button
              variant={p.featured ? "hero" : "cta"}
              className="mt-6 w-full"
              onClick={() => handlePayment(p)}
              disabled={loading === p.name}
            >
              {loading === p.name
                ? "Processing..."
                : `Continue with ${p.name}`}
            </Button>

            <ul className="mt-6 space-y-2 text-sm">
              {features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-muted-foreground"
                >
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* <p className="mt-10 text-sm text-muted-foreground">
        Already a member?{" "}
        <Link
          to="/signin"
          className="text-primary underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p> */}
    </PageShell>
  );
};

export default Subscribe;