import { Award, Clock, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  {
    icon: ShieldCheck,
    title: "Standards before style",
    text: "Clean stations, sanitized tools, measured timing, and barbers who do the small things the right way.",
  },
  {
    icon: Award,
    title: "Built around your routine",
    text: "We cut for your face shape, hair density, growth pattern, and the way you style your hair on a normal morning.",
  },
  {
    icon: Clock,
    title: "No rushed finish",
    text: "Every appointment gets detail work, neck cleanup, product guidance, and a final mirror check before you leave.",
  },
];

export function About() {
  return (
    <section id="about" className="section-y bg-ink">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="The shop"
              title="Waterfront Brooklyn grooming with old-school discipline."
              description="Harbor & Oak is a neighborhood barbershop with a quieter kind of polish: sharp work, honest recommendations, and a chair that never feels rushed. The result is clean enough for the office, relaxed enough for the weekend, and tailored enough to feel like yours."
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["2019", "opened near Kent Ave"],
                ["30-75", "minutes in the chair"],
                ["7 days", "open every week"],
              ].map(([value, label]) => (
                <div key={label} className="border border-white/10 bg-white/[0.03] p-5">
                  <p className="font-display text-3xl font-semibold text-white">{value}</p>
                  <p className="mt-1 text-sm text-steel">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="grid gap-5">
            {features.map((feature) => (
              <div key={feature.title} className="premium-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50">
                <feature.icon className="mb-4 size-7 text-gold" aria-hidden="true" />
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 leading-7 text-steel">{feature.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
