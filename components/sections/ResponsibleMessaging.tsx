import { homeContent } from "@/content/home";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";

export function ResponsibleMessaging() {
  const { responsible } = homeContent;
  return (
    <section className="w-full bg-midnight text-white py-[72px] lg:py-[128px]">
      <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <TitleWithMarker
              text={responsible.headline}
              highlight={responsible.highlight}
              dark
              className="text-h2 text-white"
            />
            <ul className="mt-8 space-y-5">
              {responsible.items.map((item) => (
                <li key={item.title} className="border-l-2 border-lime pl-4">
                  <div className="font-medium text-white">{item.title}</div>
                  <div className="mt-1 text-sm text-white/75">{item.text}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-tail border border-white/15 bg-white/5 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-sm font-medium text-white">Consent Record</span>
                <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-medium text-midnight">
                  Sample data
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-white/55">Contact</div>
                  <div className="mt-1 font-medium">Aarav Mehta</div>
                </div>
                <div>
                  <div className="text-white/55">Opt-in date</div>
                  <div className="mt-1 font-medium">14 Dec 2026</div>
                </div>
                <div>
                  <div className="text-white/55">Source</div>
                  <div className="mt-1 font-medium">Checkout form</div>
                </div>
                <div>
                  <div className="text-white/55">Opt-out</div>
                  <div className="mt-1 font-medium text-lime">Honour STOP</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
