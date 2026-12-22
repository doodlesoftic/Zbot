"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function VerifyEmailPage() {
  const [cooldown, setCooldown] = useState(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleResend = async () => {
    setCooldown(30);
    setSent(true);
    await fetch("/api/auth/resend-verification", { method: "POST" }).catch(() => {});
  };

  return (
    <div>
      <h1 className="text-h2 text-midnight">Check your inbox</h1>
      <p className="mt-3 text-base text-midnight/80">
        We sent a verification link to your work email.
      </p>

      <div className="mt-8 space-y-4">
        <Button
          type="button"
          variant="secondary"
          className="w-full"
          disabled={cooldown > 0}
          onClick={handleResend}
        >
          {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend verification email"}
        </Button>
        {sent && (
          <p className="text-sm text-forest">Verification email sent.</p>
        )}
        <Button variant="primary" href="/welcome" className="w-full">
          Continue to workspace
        </Button>
      </div>

      <p className="mt-6 text-center text-sm text-midnight/70">
        <Link href="/login" className="text-forest hover:underline">
          Back to log in
        </Link>
      </p>
    </div>
  );
}
