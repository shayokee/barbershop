import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section id="reviews" className="section-y bg-charcoal">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Reviews"
            title="Regulars notice the difference."
            description="The best reviews are not loud. They sound like men who found a shop they can rely on."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((review) => (
            <Reveal key={review.name}>
              <article className="h-full premium-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50">
                <div className="mb-5 flex items-center gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                  <span className="ml-2 text-sm font-bold text-white">{review.rating}</span>
                </div>
                <p className="leading-7 text-steel">"{review.text}"</p>
                <p className="mt-6 font-semibold text-white">{review.name}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
