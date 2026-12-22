import { Button } from "@/components/ui/Button";
import { QuadrantArt } from "@/components/ui/QuadrantArt";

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
      <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
        <div
          className={
            dark
              ? "relative overflow-hidden rounded-tail bg-midnight/90 backdrop-blur-xl border border-white/15 px-6 py-16 text-center text-white shadow-[0_30px_80px_rgba(0,31,63,0.28)] md:px-12 lg:py-24"
              : "relative overflow-hidden rounded-tail border-2 border-lime bg-mist px-6 py-16 text-center text-midnight md:px-12 lg:py-24"
          }
          style={
            dark
              ? {
                  backgroundImage:
                    "radial-gradient(circle at 15% 20%, rgba(219, 230, 76, 0.22), transparent 50%), radial-gradient(circle at 85% 80%, rgba(116, 195, 101, 0.22), transparent 50%)",
                }
              : undefined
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
      </div>
    </section>
  );
}
