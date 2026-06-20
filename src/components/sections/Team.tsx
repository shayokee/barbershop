import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { barbers } from "@/data/barbers";

export function Team() {
  return (
    <section id="team" className="section-y bg-charcoal">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Barbers"
            title="The barbers behind the standard."
            description="Each barber has a specialty, but the house rule is shared: listen first, cut with intention, and finish with detail."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {barbers.map((barber) => (
            <Reveal key={barber.name}>
              <article className="group overflow-hidden premium-surface transition duration-300 hover:-translate-y-1 hover:border-gold/50">
                <div className="aspect-[4/5] overflow-hidden bg-panel">
                  <img
                    src={barber.image}
                    alt={`${barber.name}, ${barber.role}`}
                    loading="lazy"
                    className="size-full object-cover grayscale-[15%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                    {barber.role}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{barber.name}</h3>
                  <p className="mt-3 leading-7 text-steel">{barber.specialty}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
