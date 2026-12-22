"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, isTodoValue } from "@/content/config";
import { contactContent } from "@/content/contact";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FaqSection } from "@/components/sections/FaqSection";

const schema = z.object({
  name: z.string().min(2, "Enter your name."),
  email: z.string().email("Enter a valid work email."),
  whatsapp: z.string().min(6, "Enter a valid WhatsApp number."),
  company: z.string().min(1, "Enter your company name."),
  teamSize: z.string().min(1, "Select team size."),
  topic: z.string().min(1, "Select a topic."),
  message: z.string().min(5, "Tell us a little about your goal."),
  consent: z.boolean().refine((v) => v === true, "Please accept to continue."),
  website: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

function ContactFormInner() {
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic");
  const defaultTopic =
    topicParam === "support"
      ? "Support"
      : topicParam === "partnership"
      ? "Partnership"
      : "Sales";

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      topic: defaultTopic,
      teamSize: "1-5",
      consent: false,
      website: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setStatus("error");
        setErrorMsg(json.error || "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  const isProd = process.env.NODE_ENV === "production";
  const channels = [
    { label: "WhatsApp", value: siteConfig.contact.whatsappNumber, icon: MessageCircle },
    { label: "Email", value: siteConfig.contact.email, icon: Mail },
    { label: "Office", value: siteConfig.contact.office, icon: MapPin },
  ].filter((c) => !(isProd && isTodoValue(c.value)));

  return (
    <main>
      {/* 1. Hero + Form */}
      <section className="w-full bg-paper pt-14 pb-16 lg:pt-24 lg:pb-24">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <div className="grid gap-10 lg:gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <Eyebrow>Contact</Eyebrow>
              <TitleWithMarker
                as="h1"
                text={contactContent.hero.headline}
                highlight={contactContent.hero.highlight}
                className="mt-5 text-display text-midnight"
              />
              <p className="mt-6 text-lg text-midnight/80">{contactContent.hero.text}</p>

              {channels.length > 0 && (
                <div className="mt-10 space-y-3">
                  <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-midnight/50">
                    {contactContent.directChannels.headline}
                  </h2>
                  {channels.map((ch) => (
                    <div
                      key={ch.label}
                      className="flex items-center gap-3 rounded-tail-sm border border-midnight/10 bg-mist p-4 text-sm text-midnight"
                    >
                      <ch.icon className="h-4 w-4 text-forest shrink-0" aria-hidden="true" />
                      <span className="font-medium">{ch.label}:</span>
                      <span className="text-midnight/80">{ch.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="min-w-0 lg:col-span-7">
              <Card variant="paper" className="p-5 sm:p-6 md:p-8">
                {status === "success" ? (
                  <div className="rounded-tail-sm bg-mist p-6 text-midnight">
                    <h2 className="text-h3 text-forest">Message received</h2>
                    <p className="mt-2 text-base">{contactContent.hero.successMessage}</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                    <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("website")} />
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Input label="Name" error={errors.name?.message} {...register("name")} />
                      <Input label="Work email" type="email" error={errors.email?.message} {...register("email")} />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Input label="WhatsApp number" error={errors.whatsapp?.message} {...register("whatsapp")} />
                      <Input label="Company" error={errors.company?.message} {...register("company")} />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="teamSize" className="text-sm font-medium text-midnight">
                          Team size
                        </label>
                        <select
                          id="teamSize"
                          className="h-[52px] rounded-tail-sm bg-mist px-4 text-base text-midnight border border-midnight/10"
                          {...register("teamSize")}
                        >
                          <option value="1-5">1-5</option>
                          <option value="6-20">6-20</option>
                          <option value="21-50">21-50</option>
                          <option value="50+">50+</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="topic" className="text-sm font-medium text-midnight">
                          Topic
                        </label>
                        <select
                          id="topic"
                          className="h-[52px] rounded-tail-sm bg-mist px-4 text-base text-midnight border border-midnight/10"
                          {...register("topic")}
                        >
                          <option value="Sales">Sales</option>
                          <option value="Support">Support</option>
                          <option value="Partnership">Partnership</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-sm font-medium text-midnight">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        className="w-full rounded-tail-sm bg-mist p-4 text-base text-midnight border border-midnight/10"
                        {...register("message")}
                      />
                      {errors.message && (
                        <p className="text-sm text-red-700">{errors.message.message}</p>
                      )}
                    </div>
                    <label className="flex items-start gap-3 text-sm text-midnight/80 cursor-pointer">
                      <input type="checkbox" className="mt-1 h-4 w-4" {...register("consent")} />
                      <span>I agree to Zbot contacting me about this enquiry.</span>
                    </label>
                    {errors.consent && (
                      <p className="text-sm text-red-700">{errors.consent.message}</p>
                    )}
                    {status === "error" && (
                      <p className="text-sm text-red-700" role="alert">{errorMsg}</p>
                    )}
                    <Button type="submit" variant="primary" disabled={status === "loading"}>
                      {status === "loading" ? "Sending..." : "Send message"}
                    </Button>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What happens next */}
      <section className="w-full bg-midnight text-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <h2 className="text-h2 text-white">{contactContent.nextSteps.headline}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {contactContent.nextSteps.steps.map((s) => (
              <div key={s.num} className="border-t border-white/15 pt-6">
                <div className="text-2xl font-medium text-lime">{s.num}</div>
                <p className="mt-3 text-lg text-white/85">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQ */}
      <FaqSection headline={contactContent.faq.headline} items={contactContent.faq.items} />
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <ContactFormInner />
    </Suspense>
  );
}
