"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }).catch(() => {});
    setDone(true);
  };

  return (
    <div>
      <h1 className="text-h2 text-midnight">Choose a new password</h1>
      {done ? (
        <div className="mt-6 space-y-5">
          <p className="rounded-tail-sm bg-mist p-4 text-sm text-midnight">
            Your password has been updated.
          </p>
          <Button variant="primary" href="/login" className="w-full">
            Log in
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input
            label="New password (8+ characters)"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" variant="primary" className="w-full">
            Update password
          </Button>
        </form>
      )}
      <p className="mt-6 text-center text-sm text-midnight/75">
        <Link href="/login" className="text-forest hover:underline">
          Back to log in
        </Link>
      </p>
    </div>
  );
}
