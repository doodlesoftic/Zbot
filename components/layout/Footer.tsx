import Link from "next/link";
import { footerContent } from "@/content/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-midnight text-white overflow-hidden">
      <Container className="pt-16 pb-10 lg:pt-24">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-12 lg:flex-row lg:items-end">
          <h2 className="text-h2 max-w-[16ch] text-white">
            {footerContent.headline}
          </h2>
          <Button variant="dark" darkSurface href={footerContent.ctaHref}>
            {footerContent.ctaLabel}
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-lime">
              Product
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {footerContent.columns.product.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-lime transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-lime">
              Solutions
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {footerContent.columns.solutions.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-lime transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-lime">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {footerContent.columns.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-lime transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-lime">
              Legal
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {footerContent.columns.legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-lime transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-lime/40 pt-6 flex flex-col gap-2 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{footerContent.trademark}</p>
          <p>Built for the WhatsApp Business Platform.</p>
        </div>

        {/* Giant cropped Zbot wordmark */}
        <div
          aria-hidden="true"
          className="mt-8 select-none text-[clamp(64px,20vw,240px)] font-bold leading-[0.8] tracking-[-0.05em] text-white/10 -mb-6 sm:-mb-10"
        >
          Zbot
        </div>
      </Container>
    </footer>
  );
}
