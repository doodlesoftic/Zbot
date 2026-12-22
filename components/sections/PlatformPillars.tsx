import { homeContent } from "@/content/home";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { Container } from "@/components/ui/Container";

export function PlatformPillars() {
  const { pillars } = homeContent;
  return (
    <section className="w-full bg-midnight text-white py-[56px] md:py-[88px] lg:py-[120px]">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <TitleWithMarker
              text={pillars.headline}
              highlight={pillars.highlight}
              dark
              className="text-h2 text-white"
            />
            <p className="mt-4 text-lg text-white/75">{pillars.sub}</p>
          </div>
          <Button variant="dark" darkSurface href={pillars.cta.href}>
            {pillars.cta.label}
          </Button>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {pillars.items.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between border-t border-white/15 pt-8">
                <div>
                  <div className="text-5xl font-medium tracking-tight text-lime">
                    {item.num}
                  </div>
                  <h3 className="mt-6 text-h3 text-white">{item.title}</h3>
                  <p className="mt-3 text-base text-white/75">{item.description}</p>
                </div>
                <div className="mt-8 rounded-tail-sm border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>{item.tag}</span>
                    <span className="text-lime">Sample data</span>
                  </div>
                  <div className="mt-2 h-2 w-3/4 rounded-full bg-lime/30">
                    <div className="h-2 w-2/3 rounded-full bg-lime" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
