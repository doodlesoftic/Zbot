import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSessionUser, isDemoAuthMode } from "@/lib/auth";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Logo } from "@/components/ui/Logo";

async function WelcomeContent() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  const demo = isDemoAuthMode();
  const checklist = [
    { num: "01", title: "Connect your number", desc: "Use Meta's embedded signup." },
    { num: "02", title: "Import contacts", desc: "Upload CSV or Excel with opt-in status." },
    { num: "03", title: "Send your first campaign", desc: "Pick an approved template and launch." },
  ];

  return (
    <main className="min-h-screen bg-paper px-5 py-16 md:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <Logo priority />
          {demo && <Badge variant="lime">Demo mode</Badge>}
        </div>
        <Eyebrow>Workspace setup</Eyebrow>
        <h1 className="mt-4 text-h2 text-midnight">
          Welcome, {user.name}
        </h1>
        <p className="mt-2 text-base text-midnight/75">
          7-day trial active ({user.trialStart} to {user.trialEnd}).
        </p>

        <div className="mt-10 space-y-4">
          {checklist.map((item) => (
            <Card key={item.num} variant="mist" className="flex items-start gap-4">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-tail-sm bg-lime text-xs font-bold text-midnight">
                {item.num}
              </span>
              <div>
                <h2 className="text-lg font-medium text-midnight">{item.title}</h2>
                <p className="mt-1 text-sm text-midnight/75">{item.desc}</p>
              </div>
            </Card>
          ))}
        </div>

        <form action="/api/auth/logout" method="POST" className="mt-10">
          <button
            type="submit"
            className="text-sm font-medium text-forest hover:underline cursor-pointer"
          >
            Log out
          </button>
        </form>
      </div>
    </main>
  );
}

export default function WelcomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <WelcomeContent />
    </Suspense>
  );
}
