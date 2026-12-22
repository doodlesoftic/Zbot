"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bot,
  CalendarCheck,
  ChevronDown,
  ClipboardList,
  Headset,
  IndianRupee,
  Layers,
  LayoutGrid,
  LogIn,
  Megaphone,
  Menu,
  MessageCircle,
  MessagesSquare,
  MousePointerClick,
  Plug,
  ShoppingBag,
  Smartphone,
  Store,
  Target,
  Timer,
  TrendingUp,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { featureGroups, solutionsNav } from "@/content/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const featureIconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  "chatbot-builder": Workflow,
  "ai-chatbot": Bot,
  "live-chat": MessagesSquare,
  "form-flows": ClipboardList,
  broadcasting: Megaphone,
  "drip-campaigns": Timer,
  "ctwa-ads": MousePointerClick,
  commerce: ShoppingBag,
  "appointment-booking": CalendarCheck,
  "shopify-automation": Store,
  automation: Zap,
  integrations: Plug,
  coexistence: Smartphone,
};

const solutionIconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Marketing: Target,
  Sales: TrendingUp,
  Support: Headset,
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductOpen, setMobileProductOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setSolutionsOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-[72px] w-full transition-all duration-150",
        scrolled
          ? "border-b border-midnight/10 bg-paper/90 backdrop-blur-md"
          : "bg-paper"
      )}
    >
      <Container className="flex h-full items-center justify-between">
        <Logo priority />

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {/* Product Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => {
              setMegaOpen(true);
              setSolutionsOpen(false);
            }}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              onClick={() => {
                setMegaOpen((v) => !v);
                setSolutionsOpen(false);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 px-4 text-[16px] font-medium text-midnight hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit rounded-md cursor-pointer"
            >
              <LayoutGrid className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              <span>Product</span>
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", megaOpen && "rotate-180")}
                aria-hidden="true"
              />
            </button>

            {megaOpen && (
              <div className="fixed left-0 right-0 top-[72px] z-50 pt-2">
                <Container>
                  <div className="rounded-tail border border-midnight/10 bg-paper p-8 shadow-2xl">
                    <div className="grid grid-cols-4 gap-8">
                      {featureGroups.map((group) => (
                        <div key={group.group}>
                          <div className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-midnight/50">
                            {group.group}
                          </div>
                          <ul className="space-y-3">
                            {group.items.map((item) => {
                              const Icon = featureIconMap[item.slug] || Zap;
                              return (
                                <li key={item.slug}>
                                  <Link
                                    href={`/features/${item.slug}`}
                                    onClick={() => setMegaOpen(false)}
                                    className="group flex items-start gap-3 rounded-lg p-1.5 -m-1.5 hover:bg-mist/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit"
                                  >
                                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-tail-sm bg-mist text-forest transition-colors group-hover:bg-forest group-hover:text-white">
                                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                                    </span>
                                    <div>
                                      <div className="flex items-center gap-1.5 text-sm font-medium text-midnight group-hover:text-forest">
                                        <span>{item.name}</span>
                                        {item.comingSoon && (
                                          <span className="rounded-full bg-lime px-1.5 py-0.5 text-[10px] font-medium text-midnight">
                                            Soon
                                          </span>
                                        )}
                                      </div>
                                      <p className="mt-0.5 text-xs leading-relaxed text-midnight/65">
                                        {item.description}
                                      </p>
                                    </div>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-midnight/10 pt-4">
                      <span className="text-sm text-midnight/70">
                        Thirteen tools sharing one contact record.
                      </span>
                      <Link
                        href="/features"
                        onClick={() => setMegaOpen(false)}
                        className="text-sm font-medium text-forest hover:underline"
                      >
                        See all features →
                      </Link>
                    </div>
                  </div>
                </Container>
              </div>
            )}
          </div>

          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              setSolutionsOpen(true);
              setMegaOpen(false);
            }}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={solutionsOpen}
              onClick={() => {
                setSolutionsOpen((v) => !v);
                setMegaOpen(false);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 px-4 text-[16px] font-medium text-midnight hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit rounded-md cursor-pointer"
            >
              <Layers className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              <span>Solutions</span>
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", solutionsOpen && "rotate-180")}
                aria-hidden="true"
              />
            </button>
            {solutionsOpen && (
              <div className="absolute left-0 top-full w-80 pt-2">
                <div className="rounded-tail border border-midnight/10 bg-paper p-3 shadow-xl">
                  <ul className="space-y-1">
                    {solutionsNav.map((item) => {
                      const Icon = solutionIconMap[item.name] || Target;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setSolutionsOpen(false)}
                            className="group flex items-start gap-3 rounded-lg p-2.5 hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit"
                          >
                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-tail-sm bg-mist text-forest transition-colors group-hover:bg-forest group-hover:text-white">
                              <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                            </span>
                            <div>
                              <div className="text-sm font-medium text-midnight">{item.name}</div>
                              <div className="text-xs text-midnight/65">{item.description}</div>
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/pricing"
            className="inline-flex min-h-[44px] items-center gap-2 px-4 text-[16px] font-medium text-midnight hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit rounded-md"
          >
            <IndianRupee className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            <span>Pricing</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center gap-2 px-4 text-[16px] font-medium text-midnight hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit rounded-md"
          >
            <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            <span>Contact</span>
          </Link>
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <Button
            variant="link"
            href="https://app.getaseed.com/auth/login"
            iconLeft={<LogIn className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />}
          >
            Log in
          </Button>
          <Button variant="primary" href="/signup">
            Start free trial
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-tail-sm text-midnight hover:bg-mist lg:hidden cursor-pointer"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </Container>

      {/* Mobile Full-screen Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-paper lg:hidden">
          <div className="flex h-[72px] items-center justify-between border-b border-midnight/10 px-5">
            <Logo priority />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-midnight hover:bg-mist cursor-pointer"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4">
            {/* Product Accordion */}
            <div className="border-b border-midnight/10 pb-4">
              <button
                type="button"
                onClick={() => setMobileProductOpen((v) => !v)}
                className="flex w-full min-h-[44px] items-center justify-between text-lg font-medium text-midnight"
              >
                <span className="inline-flex items-center gap-2">
                  <LayoutGrid className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Product</span>
                </span>
                <ChevronDown
                  className={cn("h-5 w-5 transition-transform", mobileProductOpen && "rotate-180")}
                />
              </button>
              {mobileProductOpen && (
                <div className="mt-3 space-y-4 pl-2">
                  {featureGroups.map((group) => (
                    <div key={group.group}>
                      <div className="text-xs font-medium uppercase tracking-widest text-midnight/50">
                        {group.group}
                      </div>
                      <ul className="mt-2 space-y-2">
                        {group.items.map((item) => {
                          const Icon = featureIconMap[item.slug] || Zap;
                          return (
                            <li key={item.slug}>
                              <Link
                                href={`/features/${item.slug}`}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-2.5 py-1.5 text-base text-midnight/85"
                              >
                                <Icon className="h-4 w-4 text-forest shrink-0" strokeWidth={1.75} aria-hidden="true" />
                                <span>{item.name}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Solutions Accordion */}
            <div className="border-b border-midnight/10 pb-4">
              <button
                type="button"
                onClick={() => setMobileSolutionsOpen((v) => !v)}
                className="flex w-full min-h-[44px] items-center justify-between text-lg font-medium text-midnight"
              >
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Solutions</span>
                </span>
                <ChevronDown
                  className={cn("h-5 w-5 transition-transform", mobileSolutionsOpen && "rotate-180")}
                />
              </button>
              {mobileSolutionsOpen && (
                <ul className="mt-2 space-y-2 pl-2">
                  {solutionsNav.map((item) => {
                    const Icon = solutionIconMap[item.name] || Target;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2.5 py-1.5 text-base text-midnight/85"
                        >
                          <Icon className="h-4 w-4 text-forest shrink-0" strokeWidth={1.75} aria-hidden="true" />
                          <span>{item.name}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <Link
              href="/pricing"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center gap-2 border-b border-midnight/10 pb-4 text-lg font-medium text-midnight"
            >
              <IndianRupee className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              <span>Pricing</span>
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center gap-2 border-b border-midnight/10 pb-4 text-lg font-medium text-midnight"
            >
              <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              <span>Contact</span>
            </Link>
          </div>

          <div className="border-t border-midnight/10 p-5 flex flex-col gap-3">
            <Button variant="secondary" href="https://app.getaseed.com/auth/login" className="w-full" onClick={() => setMobileOpen(false)}>
              Log in
            </Button>
            <Button variant="primary" href="/signup" className="w-full" onClick={() => setMobileOpen(false)}>
              Start free trial
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
