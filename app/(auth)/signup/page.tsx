"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

function SignupFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") || "growth";

  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [whatsapp, setWhatsapp] = useState("+91 ");
  const [teamSize, setTeamSize] = useState("1-5");
  const [goal, setGoal] = useState("Marketing");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [updatesOptIn, setUpdatesOptIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !email.includes("@") || password.length < 8) {
      setError("Enter your name, work email, and a password of 8+ characters.");
      return;
    }
    setError("");
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) {
      setError("Please accept the Terms and Privacy Policy.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          businessName,
          whatsapp,
          teamSize,
          goal,
          plan,
          termsAccepted,
          updatesOptIn,
        }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setError(json.error || "Could not create workspace.");
        setLoading(false);
        return;
      }
      router.push("/verify-email");
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-h2 text-midnight">Start your 7-day free trial</h1>
      <p className="mt-2 text-base text-midnight/75">No credit card needed.</p>

      {/* Progress bar */}
      <div className="mt-6 h-1.5 w-full rounded-full bg-mist overflow-hidden">
        <div
          className="h-full bg-forest transition-all duration-200"
          style={{ width: step === 1 ? "50%" : "100%" }}
        />
      </div>

      {step === 1 ? (
        <form onSubmit={handleNext} className="mt-6 space-y-5">
          <Input
            label="Full name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Priya Sharma"
          />
          <Input
            label="Work email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="priya@company.com"
          />
          <Input
            label="Password (8+ characters)"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
          />
          {error && (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" variant="primary" className="w-full">
            Continue
          </Button>
        </form>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <Input
            label="Business name"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Acme Retail"
          />
          <Input
            label="WhatsApp number"
            required
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="signup-team" className="text-sm font-medium text-midnight">
                Team size
              </label>
              <select
                id="signup-team"
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
                className="h-[52px] rounded-tail-sm bg-mist px-3 text-base text-midnight border border-midnight/10"
              >
                <option value="1-5">1-5</option>
                <option value="6-20">6-20</option>
                <option value="21-50">21-50</option>
                <option value="50+">50+</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="signup-goal" className="text-sm font-medium text-midnight">
                Main goal
              </label>
              <select
                id="signup-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="h-[52px] rounded-tail-sm bg-mist px-3 text-base text-midnight border border-midnight/10"
              >
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Support">Support</option>
              </select>
            </div>
          </div>

          <label className="flex items-start gap-3 text-sm text-midnight/85 cursor-pointer">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="mt-1 h-4 w-4"
            />
            <span>
              I agree to the{" "}
              <Link href="/legal/terms" className="text-forest underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/legal/privacy" className="text-forest underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          <label className="flex items-start gap-3 text-sm text-midnight/75 cursor-pointer">
            <input
              type="checkbox"
              checked={updatesOptIn}
              onChange={(e) => setUpdatesOptIn(e.target.checked)}
              className="mt-1 h-4 w-4"
            />
            <span>Send me occasional product updates.</span>
          </label>

          {error && (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <Button type="button" variant="secondary" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button type="submit" variant="primary" className="flex-1" disabled={loading}>
              {loading ? "Creating..." : "Create my workspace"}
            </Button>
          </div>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-midnight/75">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-forest hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-[300px]" />}>
      <SignupFormInner />
    </Suspense>
  );
}
