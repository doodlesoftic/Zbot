import { isDemoAuthMode } from "@/lib/auth";
import { QuadrantArt } from "@/components/ui/QuadrantArt";
import { Badge } from "@/components/ui/Badge";
import { Logo } from "@/components/ui/Logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const demoMode = isDemoAuthMode();

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-paper">
      {/* Left 45% Midnight Panel (5 cols on lg) */}
      <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-midnight p-10 text-white relative overflow-hidden">
        <QuadrantArt
          dark
          className="pointer-events-none absolute -right-12 -bottom-12 h-72 w-72 opacity-35"
        />
        <div className="relative z-10 flex items-center justify-between">
          <div className="rounded-tail-sm bg-paper px-3 py-1.5">
            <Logo priority />
          </div>
          {demoMode && <Badge variant="lime">Demo mode</Badge>}
        </div>

        <div className="relative z-10 space-y-6">
          <p className="text-2xl font-medium leading-snug text-white">
            WhatsApp marketing, chatbots, team inbox and checkout in one workspace.
          </p>
          <div className="rounded-tail-sm border border-white/15 bg-white/5 p-4 space-y-2.5">
            <div className="text-xs text-white/60">Sample data · Team Inbox</div>
            <div className="max-w-[85%] rounded-tail-sm bg-white/10 px-3 py-2 text-xs text-white">
              Hi, can I book a walkthrough for our sales team?
            </div>
            <div className="ml-auto max-w-[85%] rounded-tail-sm bg-lime px-3 py-2 text-xs font-medium text-midnight">
              Yes — pick a slot right here in chat.
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-white/60">
          Built on the WhatsApp Business Platform.
        </div>
      </aside>

      {/* Right Form Panel */}
      <main className="lg:col-span-7 flex flex-col justify-center px-5 py-12 md:px-12">
        <div className="mx-auto w-full max-w-[420px]">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Logo priority />
            {demoMode && <Badge variant="lime">Demo mode</Badge>}
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
