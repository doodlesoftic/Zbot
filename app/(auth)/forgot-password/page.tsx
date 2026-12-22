"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    }).catch(() => {});
    setSubmitted(true);
  };

  return (
    <div>
      <h1 className="text-h2 text-midnight">Reset your password</h1>
      <p className="mt-2 text-base text-midnight/75">
        Enter your work email and we will send reset instructions.
      </p>

      {submitted ? (
        <div className="mt-8 rounded-tail-sm bg-mist p-5 text-sm text-midnight">
          If an account exists for that email, we have sent a password reset link.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input
            label="Work email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
          />
          <Button type="submit" variant="primary" className="w-full">
            Send reset link
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-midnight/75">
        <Link href="/login" className="font-medium text-forest hover:underline">
          Back to log in
        </Link>
      </p>
    </div>
  );
}
