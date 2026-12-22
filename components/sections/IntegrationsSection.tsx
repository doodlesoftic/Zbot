import { Code, Webhook } from "lucide-react";
import { homeContent } from "@/content/home";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const toolMonograms: Record<string, string> = {
  Shopify: "S",
  WooCommerce: "W",
  Razorpay: "R",
  Stripe: "S",
  PhonePe: "P",
  Zapier: "Z",
  "Pabbly Connect": "PC",
  "Google Sheets": "GS",
  "Google Forms": "GF",
  OpenAI: "AI",
};

export function IntegrationsSection() {
  const { integrations } = homeContent;
  return (
    <section className="w-full bg-midnight text-white py-[72px] lg:py-[128px]">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <TitleWithMarker
              text={integrations.headline}
              highlight={integrations.highlight}
              dark
              className="text-h2 text-white"
            />
            <p className="mt-4 text-lg text-white/75">{integrations.sub}</p>
          </div>
          <Button variant="dark" darkSurface href={integrations.cta.href}>
            {integrations.cta.label}
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {integrations.categories.map((cat) => (
            <div
              key={cat.name}
              className="flex h-full flex-col rounded-tail border border-white/15 bg-white/5 p-6"
            >
              <div className="text-xs font-medium uppercase tracking-[0.14em] text-lime">
                {cat.name}
              </div>
              <ul className="mt-4 space-y-2.5 flex-1">
                {cat.tools.map((tool) => (
                  <li
                    key={tool}
                    className="flex h-[56px] items-center gap-3 rounded-tail-sm border border-white/10 bg-midnight/60 px-3.5 text-sm text-white/90"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-xs font-bold text-midnight">
                      {tool === "Webhooks" ? (
                        <Webhook className="h-4 w-4 text-midnight" strokeWidth={1.75} aria-hidden="true" />
                      ) : tool === "REST API" ? (
                        <Code className="h-4 w-4 text-midnight" strokeWidth={1.75} aria-hidden="true" />
                      ) : (
                        toolMonograms[tool] || tool.slice(0, 2).toUpperCase()
                      )}
                    </span>
                    <span className="font-medium">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
