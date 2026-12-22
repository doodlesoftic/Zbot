import { Accordion, type AccordionItemData } from "@/components/ui/Accordion";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Eyebrow } from "@/components/ui/Eyebrow";

interface FaqSectionProps {
  eyebrow?: string;
  headline: string;
  highlight?: string;
  items: AccordionItemData[];
}

export function FaqSection({
  eyebrow = "FAQ",
  headline,
  highlight,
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
      <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>{eyebrow}</Eyebrow>
              <TitleWithMarker
                text={headline}
                highlight={highlight}
                className="mt-4 text-h2 text-midnight"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <Accordion items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}
