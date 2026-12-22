import { homeContent } from "@/content/home";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

export function AiAssistantSection() {
  const { aiAssistant } = homeContent;
  return (
    <section className="w-full bg-mist py-[56px] md:py-[88px] lg:py-[120px]">
      <Container>
        <div className="grid items-center gap-10 lg:gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <TitleWithMarker
              text={aiAssistant.headline}
              highlight={aiAssistant.highlight}
              className="text-h2 text-midnight"
            />
            <p className="mt-5 text-lg text-midnight/80">{aiAssistant.sub}</p>
            <ul className="mt-8 space-y-4">
              {aiAssistant.bullets.map((b) => (
                <li key={b.title} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 bg-lime" aria-hidden="true" />
                  <div>
                    <span className="font-medium text-midnight">{b.title}: </span>
                    <span className="text-midnight/80">{b.text}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button variant="primary" href={aiAssistant.cta.href}>
                {aiAssistant.cta.label}
              </Button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <Card variant="product">
              <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-midnight/10">
                {aiAssistant.sources.map((src) => (
                  <span
                    key={src}
                    className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-midnight border border-midnight/10"
                  >
                    {src}
                  </span>
                ))}
                <span className="ml-auto text-xs text-midnight/50">Sample data</span>
              </div>
              <div className="mt-4 space-y-3">
                <div className="max-w-[85%] rounded-tail-sm bg-mist p-3 text-sm text-midnight">
                  What is your return window for custom orders?
                </div>
                <div className="ml-auto max-w-[85%] rounded-tail-sm bg-midnight p-3 text-sm text-white">
                  Custom orders can be adjusted within 24 hours of confirmation. Want me to connect you with our team?
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-tail-sm border border-forest/30 bg-forest/5 px-3 py-2 text-xs text-forest">
                  <span>Handover rule ready: Escalate to Support</span>
                  <span>Full history attached</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
