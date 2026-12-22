import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { QuadrantArt } from "@/components/ui/QuadrantArt";
import { Accordion } from "@/components/ui/Accordion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Zbot Styleguide | Design System & UI Kit",
  description: "Design tokens, typography, buttons, cards, and interactive primitives.",
};

const tokens = [
  { name: "paper", hex: "#FFFFFF", className: "bg-paper border border-midnight/15", text: "text-midnight" },
  { name: "mist", hex: "#F6F7ED", className: "bg-mist border border-midnight/10", text: "text-midnight" },
  { name: "midnight", hex: "#001F3F", className: "bg-midnight", text: "text-white" },
  { name: "forest", hex: "#00804C", className: "bg-forest", text: "text-white" },
  { name: "mantis", hex: "#74C365", className: "bg-mantis", text: "text-midnight" },
  { name: "lime", hex: "#DBE64C", className: "bg-lime", text: "text-midnight" },
  { name: "nuit", hex: "#1E488F", className: "bg-nuit", text: "text-white" },
];

export default function StyleguidePage() {
  return (
    <main className="min-h-screen bg-paper text-midnight">
      <div className="mx-auto max-w-[1390px] px-5 py-16 md:px-8 lg:px-12 lg:py-24">
        <Eyebrow>Zbot Design System</Eyebrow>
        <TitleWithMarker
          as="h1"
          text="UI Kit & Tokens"
          highlight="Tokens"
          className="mt-4 text-display"
        />
        <p className="mt-6 max-w-[56ch] text-lg text-midnight/80">
          Reference implementation of Zbot&apos;s colour tokens, Neue Montreal type scale,
          message-tail geometry, and accessible interactive primitives.
        </p>

        {/* Colour Tokens */}
        <section className="mt-16 border-t border-midnight/10 pt-12">
          <h2 className="text-h3">Colour tokens</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {tokens.map((t) => (
              <div key={t.name} className="flex flex-col gap-2">
                <div
                  className={`flex h-24 items-end rounded-tail-sm p-3 text-xs font-medium ${t.className} ${t.text}`}
                >
                  {t.hex}
                </div>
                <span className="text-sm font-medium capitalize">{t.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="mt-16 border-t border-midnight/10 pt-12">
          <h2 className="text-h3">Typography</h2>
          <div className="mt-6 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-midnight/50">Display</span>
              <p className="text-display">WhatsApp marketing, run like a serious business.</p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-midnight/50">H2</span>
              <TitleWithMarker
                text="Reach. Respond. Revenue."
                highlight="Respond."
                className="text-h2"
              />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-midnight/50">H3</span>
              <p className="text-h3">Three connected engines sharing one contact record.</p>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="mt-16 border-t border-midnight/10 pt-12">
          <h2 className="text-h3">Buttons</h2>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button variant="primary" href="/contact?topic=demo">
              Book a walkthrough
            </Button>
            <Button variant="secondary" href="/contact?topic=demo">
              Book a walkthrough
            </Button>
            <Button variant="link" href="/features">
              See all features
            </Button>
          </div>
          <div className="mt-6 rounded-tail bg-midnight p-6 text-white">
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="dark" darkSurface href="/contact?topic=demo">
                Book a walkthrough
              </Button>
              <Button variant="secondary" darkSurface href="/contact?topic=sales">
                Talk to us
              </Button>
              <Button variant="link" darkSurface href="/pricing">
                Compare plans
              </Button>
            </div>
          </div>
        </section>

        {/* Cards & Quadrant Art */}
        <section className="mt-16 border-t border-midnight/10 pt-12">
          <h2 className="text-h3">Cards &amp; Quadrant Art</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Reveal>
              <Card variant="paper">
                <Badge variant="mist">Paper</Badge>
                <h3 className="mt-4 text-h3">Paper card</h3>
                <p className="mt-2 text-sm text-midnight/75">
                  White fill, 1px border, lifts 4px on hover.
                </p>
              </Card>
            </Reveal>
            <Reveal delay={0.06}>
              <Card variant="mist">
                <Badge variant="lime">Mist</Badge>
                <h3 className="mt-4 text-h3">Mist card</h3>
                <p className="mt-2 text-sm text-midnight/75">
                  Mist fill, no border, message-tail radius.
                </p>
              </Card>
            </Reveal>
            <Reveal delay={0.12}>
              <Card variant="midnight" indexNumber="01">
                <h3 className="text-h3">Midnight card</h3>
                <p className="mt-2 text-sm text-white/75">
                  Dark surface with lime index number.
                </p>
              </Card>
            </Reveal>
            <Reveal delay={0.18}>
              <Card variant="product">
                <QuadrantArt className="h-28 w-full" />
                <p className="mt-3 text-sm font-medium">Product card + Quadrant art</p>
              </Card>
            </Reveal>
          </div>
        </section>

        {/* Inputs, Tabs & Accordion */}
        <section className="mt-16 border-t border-midnight/10 pt-12">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-h3">Inputs</h2>
              <div className="mt-6 space-y-5">
                <Input label="Work email" placeholder="you@company.com" />
                <Input
                  label="WhatsApp number"
                  defaultValue="123"
                  error="Enter a valid WhatsApp number with country code."
                />
              </div>
            </div>
            <div>
              <h2 className="text-h3">Tabs &amp; Accordion</h2>
              <Tabs defaultValue="marketing" className="mt-6">
                <TabsList>
                  <TabsTrigger value="marketing">Marketing</TabsTrigger>
                  <TabsTrigger value="sales">Sales</TabsTrigger>
                  <TabsTrigger value="support">Support</TabsTrigger>
                </TabsList>
                <TabsContent value="marketing">
                  <p className="text-base text-midnight/80">
                    Campaigns that reach the right people.
                  </p>
                </TabsContent>
                <TabsContent value="sales">
                  <p className="text-base text-midnight/80">
                    Qualify, route and follow up.
                  </p>
                </TabsContent>
                <TabsContent value="support">
                  <p className="text-base text-midnight/80">
                    Faster answers with full context.
                  </p>
                </TabsContent>
              </Tabs>

              <Accordion
                className="mt-6"
                items={[
                  {
                    question: "Do I need to code?",
                    answer: "No. Flows are built visually.",
                  },
                  {
                    question: "Can I keep my number?",
                    answer:
                      "Coexistence lets eligible numbers use the app and the platform together.",
                  },
                ]}
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
