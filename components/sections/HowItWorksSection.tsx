import { homeContent } from "@/content/home";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { Container } from "@/components/ui/Container";

export function HowItWorksSection() {
  const { howItWorks } = homeContent;
  return (
    <section className="w-full bg-paper py-[56px] md:py-[88px] lg:py-[120px]">
      <Container>
        <TitleWithMarker
          text={howItWorks.headline}
          highlight={howItWorks.highlight}
          className="text-h2 text-midnight max-w-[20ch]"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {howItWorks.steps.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 0.06}>
              <div className="relative flex h-full flex-col justify-between rounded-tail border border-midnight/10 bg-paper p-6">
                <div>
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-tail-sm bg-lime text-sm font-bold text-midnight">
                    {step.num}
                  </div>
                  <h3 className="mt-5 text-h3 text-midnight">{step.title}</h3>
                  <p className="mt-2 text-base text-midnight/75">{step.description}</p>
                </div>
                <div className="mt-6 h-1.5 w-full rounded-full bg-mist overflow-hidden">
                  <div
                    className="h-full bg-forest"
                    style={{ width: `${(idx + 1) * 25}%` }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
