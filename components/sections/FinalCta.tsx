import { Button } from "@/components/ui/Button";
import { QuadrantArt } from "@/components/ui/QuadrantArt";
import { Container } from "@/components/ui/Container";

interface FinalCtaProps {
  headline: string;
  sub: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  dark?: boolean;
}

export function FinalCta({
  headline,
  sub,
  primaryCta,
  secondaryCta,
  dark = true,
}: FinalCtaProps) {
  return (
    <section className="w-full bg-paper py-12 lg:py-20">
      <Container>
        <div
          className={
            dark
              ? "relative overflow-hidden rounded-tail bg-midnight px-5 py-14 text-center text-white sm:px-8 md:px-12 lg:py-24"
              : "relative overflow-hidden rounded-tail border-2 border-lime bg-mist px-5 py-14 text-center text-midnight sm:px-8 md:px-12 lg:py-24"
          }
        >
          {dark && (
            <QuadrantArt
              dark
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 opacity-40"
            />
          )}
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-h2">{headline}</h2>
            <p
              className={
                dark
                  ? "mt-4 text-lg text-white/80"
                  : "mt-4 text-lg text-midnight/80"
              }
            >
              {sub}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {dark ? (
                <Button variant="dark" darkSurface href={primaryCta.href}>
                  {primaryCta.label}
                </Button>
              ) : (
                <Button variant="primary" href={primaryCta.href}>
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button
                  variant="secondary"
                  darkSurface={dark}
                  href={secondaryCta.href}
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
