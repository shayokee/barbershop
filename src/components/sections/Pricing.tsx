import { ArrowRight, BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export function Pricing() {
  const signatureService = services.find((service) => service.title === "Haircut & Beard Combo");

  return (
    <section id="pricing" className="section-y bg-ink">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Premium work, posted clearly."
            description="Know the service, the time, and the price before you sit down. Simple as that."
          />
        </Reveal>

        <Reveal>
          <div className="mx-auto grid max-w-5xl overflow-hidden premium-surface lg:grid-cols-[0.85fr_1.15fr]">
            <div className="border-b border-white/10 bg-ink p-7 sm:p-8 lg:border-b-0 lg:border-r">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Most booked</p>
              <h3 className="mt-3 font-display text-4xl font-semibold text-white">
                {signatureService?.title ?? "Haircut & Beard Combo"}
              </h3>
              <p className="mt-4 leading-7 text-steel">
                Our full-chair appointment for a complete reset before travel, dinner, meetings, or a clean start to the week.
              </p>
              <div className="mt-6 flex items-end gap-3">
                <span className="font-display text-6xl font-semibold text-gold">
                  {signatureService?.price ?? "$92"}
                </span>
                <span className="pb-2 text-sm font-semibold text-steel">
                  {signatureService?.duration ?? "75 min"}
                </span>
              </div>
              <a
                href="#booking"
                className="mt-7 inline-flex items-center text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:text-gold"
              >
                Reserve the full chair
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </a>
            </div>
            <div>
              {services.map((service, index) => (
                <a
                  key={service.title}
                  href="#booking"
                  className={`group grid gap-4 p-5 transition hover:bg-white/[0.055] sm:grid-cols-[1fr_auto_auto] sm:items-center sm:p-6 ${
                    index === services.length - 1 ? "" : "border-b border-white/10"
                  }`}
                >
                  <span>
                    <span className="flex items-center gap-2 text-lg font-semibold text-white">
                      {service.title === "Haircut & Beard Combo" ? (
                        <BadgeCheck className="size-4 text-gold" aria-hidden="true" />
                      ) : null}
                      {service.title}
                    </span>
                    <span className="mt-1 block text-sm text-steel">
                      {service.bestFor} / {service.duration}
                    </span>
                  </span>
                  <span className="font-display text-3xl font-semibold text-gold">{service.price}</span>
                  <span className="inline-flex items-center text-sm font-bold uppercase tracking-[0.14em] text-steel transition group-hover:text-gold">
                    Book
                    <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
