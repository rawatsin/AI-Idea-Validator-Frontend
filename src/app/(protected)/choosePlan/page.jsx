"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { Check, Crown, Rocket, Sparkles, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { sendPlan, verifyPayment, failPayment } from "@/lib/api/plan.api";
import { useAuth } from "@/hooks/useAuth";

const plans = [
  {
    id: "free",
    name: "Free",
    price: "0",
    description: "Test the waters with a single idea.",
    icon: Sparkles,
    features: [
      "1 idea per month",
      "Basic AI validation report",
      "Core market signals",
      "Community support",
    ],
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "200",
    description: "For builders ready to ship with confidence.",
    icon: Rocket,
    features: [
      "5 ideas per month",
      "Detailed AI validation report",
      "Competitor & risk analysis",
      "Growth angles & positioning",
      "Private idea vault",
      "Email support",
    ],
    highlighted: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: "500",
    description: "Deep insight for serious founders.",
    icon: Crown,
    features: [
      "Unlimited ideas",
      "Deep market research reports",
      "Priority AI processing",
      "Export to PDF",
      "Early access to new features",
      "Priority support",
    ],
    highlighted: false,
  },
];

export default function ChoosePlanPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState("free");
  const [loading, setLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  useEffect(() => {
    if (window.Razorpay) {
      setRazorpayLoaded(true);
    }
  }, []);

  // Handle Razorpay Checkout

  const openRazorpayCheckout = (orderData) => {
    if (!razorpayLoaded || !window.Razorpay) {
      toast.error("Payment system is still loading. Please try again.");
      return;
    }

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,

      amount: orderData.amount,

      currency: orderData.currency,

      name: "AI Idea Validator",

      description: `${orderData.requestedPlan} Plan`,

      order_id: orderData.razorpayOrderId,

      handler: async function (response) {
        try {
          setLoading(true);

          // Verify payment

          const result = await verifyPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });

          toast.success(result.message);
          await refreshUser();
          router.push("/dashboard");
        } catch (error) {
          toast.error(error.message || "Payment verification failed");
        } finally {
          setLoading(false);
        }
      },

      modal: {
        ondismiss: function () {
          setLoading(false);
        },
      },

      theme: {
        color: "#2563eb",
      },
    };

    const razorpay = new window.Razorpay(options);


    // Payment failed


    razorpay.on("payment.failed", async function (response) {
      try {
        await failPayment({
          razorpay_order_id: orderData.razorpayOrderId,
        });

        toast.error(response.error?.description || "Payment failed");
      } catch (error) {
        toast.error(error.message || "Payment failed");
      } finally {
        setLoading(false);
      }
    });

    razorpay.open();
  };

  // Continue button

  const handleContinue = async () => {
    try {
      setLoading(true);

      const plan = selectedPlan;
    
      // Send selected plan

      const res = await sendPlan({
        plan,
      });

      console.log("Plan response:", res);

      // FREE PLAN

      if (plan === "free") {
        toast.success(res.message);
        await refreshUser();
        router.push("/dashboard");

        return;
      }
      
      // PAID PLAN

      openRazorpayCheckout(res);
    } catch (error) {
      console.error(error);

      toast.error(error.message || "Something went wrong");

      setLoading(false);
    }
  };

  return (
    <>
      {/* Razorpay Checkout Script */}

      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => {
          setRazorpayLoaded(true);
          console.log("Razorpay loaded");
        }}
        onError={() => {
          toast.error("Failed to load payment system");
        }}
      />

      <main className="relative min-h-screen overflow-hidden bg-background">
        {/* Background */}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,color-mix(in_srgb,var(--primary)_10%,transparent),transparent_40%)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-12 sm:py-16">
          {/* Header */}

          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25">
              <svg
                className="size-6 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 0-2.5-2.5" />
                <path d="M6.5 17.5H20" />
              </svg>
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              One last step
            </p>

            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Choose your plan.
            </h1>

            <p className="mt-4 text-pretty text-base leading-7 text-muted-foreground">
              Pick the plan that fits your pace. You can upgrade whenever your
              ideas need deeper clarity.
            </p>
          </div>

          {/* Plans */}

          <div className="mx-auto mt-12 grid max-w-6xl gap-5 lg:grid-cols-3 lg:gap-6">
            {plans.map((plan) => {
              const Icon = plan.icon;

              const isSelected = selectedPlan === plan.id;

              const isHighlighted = plan.highlighted;

              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  className="text-left"
                >
                  <div
                    className={`relative flex h-full flex-col rounded-3xl p-6 transition-all sm:p-7 ${
                      isHighlighted
                        ? "border border-primary bg-primary text-primary-foreground shadow-2xl shadow-primary/25 lg:scale-[1.03]"
                        : "border border-border bg-card shadow-lg shadow-foreground/5"
                    } ${
                      isSelected
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : "hover:-translate-y-1"
                    }`}
                  >
                    {/* Selected indicator */}

                    <div className="absolute right-5 top-5">
                      <span
                        className={`flex size-6 items-center justify-center rounded-full border ${
                          isSelected
                            ? isHighlighted
                              ? "border-primary-foreground bg-primary-foreground text-primary"
                              : "border-primary bg-primary text-primary-foreground"
                            : isHighlighted
                              ? "border-primary-foreground/30"
                              : "border-border"
                        }`}
                      >
                        {isSelected && (
                          <Check className="size-3.5" strokeWidth={3} />
                        )}
                      </span>
                    </div>

                    {/* Popular badge */}

                    {isHighlighted && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary shadow-md ring-1 ring-border">
                          <Sparkles className="size-3" />
                          Most popular
                        </span>
                      </div>
                    )}

                    {/* Plan heading */}

                    <div className="flex items-center gap-3">
                      <span
                        className={`flex size-10 items-center justify-center rounded-xl ${
                          isHighlighted
                            ? "bg-primary-foreground/15 text-primary-foreground"
                            : "bg-muted text-primary"
                        }`}
                      >
                        <Icon className="size-5" />
                      </span>

                      <h2 className="text-lg font-semibold">{plan.name}</h2>
                    </div>

                    {/* Price */}

                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span className="text-sm font-medium opacity-70">₹</span>

                      <span className="text-4xl font-semibold tracking-[-0.04em]">
                        {plan.price}
                      </span>

                      <span className="text-sm opacity-70">/month</span>
                    </div>

                    <p
                      className={`mt-2.5 text-sm leading-6 ${
                        isHighlighted
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground"
                      }`}
                    >
                      {plan.description}
                    </p>

                    <div
                      className={`my-5 h-px w-full ${
                        isHighlighted ? "bg-primary-foreground/15" : "bg-border"
                      }`}
                    />

                    {/* Features */}

                    <ul className="flex-1 space-y-2.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                              isHighlighted
                                ? "bg-primary-foreground/15 text-primary-foreground"
                                : "bg-accent/20 text-accent-foreground"
                            }`}
                          >
                            <Check className="size-3.5" strokeWidth={3} />
                          </span>

                          <span
                            className={`text-sm leading-6 ${
                              isHighlighted
                                ? "text-primary-foreground/90"
                                : "text-foreground"
                            }`}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Selection button */}

                    <div
                      className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                        isHighlighted
                          ? "bg-background text-foreground shadow-lg"
                          : isSelected
                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                            : "bg-muted text-foreground"
                      }`}
                    >
                      {isSelected ? "Selected" : "Choose"}

                      <ArrowRight className="size-4" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Continue */}

          <div className="mx-auto mt-10 max-w-md">
            <button
              type="button"
              onClick={handleContinue}
              disabled={loading || !razorpayLoaded}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <svg
                    className="size-5 animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />

                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  Continue with{" "}
                  {plans.find((plan) => plan.id === selectedPlan)?.name}
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs leading-5 text-muted-foreground">
              You can change or upgrade your plan later from your account.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
