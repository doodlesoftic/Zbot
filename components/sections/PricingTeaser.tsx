import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";

export function PricingTeaser() {
  const { pricingTeaser } = homeContent;
  return (
    <section className="w-full bg-mist py-[72px] lg:py-[128px]">
      <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <TitleWithMarker
              text={pricingTeaser.headline}
              highlight={pricingTeaser.highlight}
              className="text-h2 text-midnight"
            />
            <p className="mt-4 text-lg text-midnight/80">{pricingTeaser.sub}</p>
          </div>
          <Button variant="secondary" href={pricingTeaser.cta.href}>
            {pricingTeaser.cta.label}
          </Button>
        </div>

        <div className="mt-10 divide-y divide-midnight/15 border-y border-midnight/15">
          {pricingTeaser.rows.map((row) => (
            <Link
              key={row.plan}
              href={row.href}
              className="group flex flex-col justify-between gap-2 py-6 px-4 -mx-4 rounded-tail-sm transition-colors hover:bg-paper sm:flex-row sm:items-center"
            >
              <span className="text-2xl font-medium text-midnight">{row.plan}</span>
              <div className="flex items-center gap-4">
                <span className="text-lg text-midnight/80">{row.price}</span>
                <ArrowRight
                  className="h-5 w-5 text-forest transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
