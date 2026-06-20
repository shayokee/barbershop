import { CheckCircle2, Scissors } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="section-y bg-charcoal">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="The menu"
            title="Cuts, shaves, and beard work with a point of view."
            description="No oversized menu, no vague add-ons. Just the services men actually book, done with care and priced clearly."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Reveal key={service.title}>
              <article className="group flex h-full flex-col premium-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white/[0.055]">
                <div className="mb-5 flex items-start justify-between gap-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/10 text-gold transition group-hover:border-gold">
                    <Scissors className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-sm font-bold text-gold">
                    {service.price}
                  </span>
                </div>
                <div className="mb-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel">
                    {service.bestFor} / {service.duration}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{service.title}</h3>
                </div>
                <p className="leading-7 text-steel">{service.description}</p>
                <ul className="mt-6 grid gap-3 text-sm text-steel">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-gold" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
