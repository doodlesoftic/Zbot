import Link from "next/link";
import { SolutionPageData } from "@/content/solutions";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export function SolutionTemplate({ solution }: { solution: SolutionPageData }) {
  return (
    <main>
      {/* 1. Hero */}
      <section className="w-full bg-paper pt-14 pb-16 lg:pt-24 lg:pb-24">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12 text-center">
          <Eyebrow>{solution.name}</Eyebrow>
          <TitleWithMarker
            as="h1"
            text={solution.hero.headline}
            className="mx-auto mt-5 max-w-[18ch] text-display text-midnight"
          />
          <p className="mx-auto mt-6 max-w-[52ch] text-lg text-midnight/80">
            {solution.hero.text}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button variant="primary" href={solution.hero.primaryCta.href}>
              {solution.hero.primaryCta.label}
            </Button>
            <Button variant="secondary" href={solution.hero.secondaryCta.href}>
              {solution.hero.secondaryCta.label}
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Challenges */}
      <section className="w-full bg-mist py-[72px] lg:py-[128px] border-y border-midnight/10">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <h2 className="text-h2 text-midnight">{solution.challenges.headline}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {solution.challenges.items.map((c) => (
              <Card key={c.title} variant="paper">
                <h3 className="text-h3 text-midnight">{c.title}</h3>
                <p className="mt-2 text-base text-midnight/75">{c.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Playbooks */}
      <section className="w-full bg-paper py-[72px] lg:py-[128px]">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <h2 className="text-h2 text-midnight">{solution.playbooks.headline}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {solution.playbooks.items.map((p) => (
              <Card key={p.title} variant="mist" className="hover:bg-lime/25 transition-colors">
                <h3 className="text-h3 text-midnight">{p.title}</h3>
                <p className="mt-2 text-base text-midnight/80">{p.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Workflow */}
      <section className="w-full bg-midnight text-white py-[72px] lg:py-[128px]">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <h2 className="text-h2 text-white">{solution.workflow.headline}</h2>
          <p className="mt-4 max-w-[54ch] text-lg text-white/75">
            {solution.workflow.text}
          </p>
          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center">
            {solution.workflow.nodes.map((node, idx) => (
              <div key={node} className="flex items-center gap-4">
                <div className="rounded-tail-sm border border-lime/40 bg-white/5 px-5 py-3 text-sm font-medium text-white">
                  {node}
                </div>
                {idx < solution.workflow.nodes.length - 1 && (
                  <span className="hidden h-0.5 w-8 bg-lime md:inline-block" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Metrics */}
      <section className="w-full bg-paper py-[72px] lg:py-[128px]">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <h2 className="text-h2 text-midnight">{solution.metrics.headline}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {solution.metrics.items.map((m) => (
              <Card key={m.label} variant="paper">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-midnight/65">{m.label}</span>
                  <Badge variant="mist">Illustrative</Badge>
                </div>
                <div className="mt-4 text-4xl font-medium text-midnight">{m.value}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Toolkit */}
      <section className="w-full bg-mist py-16 border-y border-midnight/10">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <h2 className="text-h3 text-midnight">{solution.toolkit.headline}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {solution.toolkit.items.map((tool) => (
              <Link
                key={tool.label}
                href={tool.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-midnight/15 bg-paper px-5 py-2 text-sm font-medium text-midnight hover:border-forest hover:text-forest transition-colors"
              >
                <span>{tool.label}</span>
                {tool.comingSoon && <Badge variant="lime">Coming soon</Badge>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <FaqSection headline={solution.faq.headline} items={solution.faq.items} />

      {/* 8. Final CTA */}
      <FinalCta
        headline={solution.finalCta.headline}
        sub={solution.finalCta.text}
        primaryCta={solution.finalCta.primaryCta}
        secondaryCta={solution.finalCta.secondaryCta}
      />
    </main>
  );
}
