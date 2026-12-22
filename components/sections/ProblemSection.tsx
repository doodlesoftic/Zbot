import { homeContent } from "@/content/home";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ProblemSection() {
  const { problem } = homeContent;
  return (
    <section className="w-full bg-paper py-[72px] lg:py-[128px]">
      <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <TitleWithMarker
              text={problem.headline}
              highlight={problem.highlight}
              className="text-h2 text-midnight"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-midnight/80">{problem.intro}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {problem.cards.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 0.06}>
              <Card variant="mist" className="h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-h3 text-midnight">{card.title}</h3>
                  <p className="mt-4 text-sm text-midnight/50 line-through">
                    {card.oldHabit}
                  </p>
                </div>
                <div className="mt-6 border-t border-midnight/10 pt-4">
                  <p className="text-base font-medium text-midnight">{card.zbotWay}</p>
                  <p className="mt-1 text-sm text-forest">{card.fix}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
