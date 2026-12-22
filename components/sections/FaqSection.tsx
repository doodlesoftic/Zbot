import { Accordion, type AccordionItemData } from "@/components/ui/Accordion";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface FaqSectionProps {
  eyebrow?: string;
  headline: string;
  highlight?: string;
  sub?: string;
  items: AccordionItemData[];
}

export function FaqSection({
  eyebrow = "FAQ",
  headline,
  highlight,
  sub,
  items,
}: FaqSectionProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="w-full bg-paper py-[72px] lg:py-[128px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-6">
              <div>
                <Eyebrow>{eyebrow}</Eyebrow>
                <TitleWithMarker
                  text={headline}
                  highlight={highlight}
                  className="mt-4 text-h2 text-midnight"
                />
                {sub && (
                  <p className="mt-4 text-base text-midnight/75 max-w-[42ch]">{sub}</p>
                )}
              </div>

              <div className="rounded-tail bg-midnight p-6 text-white">
                <h3 className="text-lg font-medium text-white">Still have questions?</h3>
                <p className="mt-2 text-sm text-white/75">
                  Can&apos;t find the answer you&apos;re looking for? Our support team is here to help.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button variant="dark" darkSurface href="/contact?topic=support">
                    Contact Support
                  </Button>
                  <Button variant="secondary" darkSurface href="/signup">
                    Start Free Trial
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <Accordion items={items} />
          </div>
        </div>
      </Container>
    </section>
  );
}
