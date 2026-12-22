"use client";

import { homeContent } from "@/content/home";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function SolutionsSection() {
  const { solutions } = homeContent;
  return (
    <section className="w-full bg-paper py-[72px] lg:py-[128px]">
      <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
        <TitleWithMarker
          text={solutions.headline}
          highlight={solutions.highlight}
          className="text-h2 text-midnight"
        />

        <Tabs defaultValue={solutions.tabs[0].id} className="mt-8">
          <TabsList>
            {solutions.tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {solutions.tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id}>
              <Card variant="mist" className="grid gap-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-6">
                  <h3 className="text-h3 text-midnight">{tab.label}</h3>
                  <p className="mt-3 text-lg text-midnight/80">{tab.summary}</p>
                  <div className="mt-6">
                    <Button variant="primary" href={tab.href}>
                      {solutions.cta.label}
                    </Button>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <div className="rounded-tail-sm bg-paper p-5 border border-midnight/10 space-y-3">
                    <div className="flex items-center justify-between text-xs text-midnight/60">
                      <span>Zbot for {tab.label}</span>
                      <span>Sample data</span>
                    </div>
                    <div className="h-3 w-2/3 rounded-full bg-mist" />
                    <div className="h-3 w-1/2 rounded-full bg-lime/60" />
                    <div className="h-3 w-3/4 rounded-full bg-mist" />
                  </div>
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
