import { ArrowDown, CalendarDays, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { business } from "@/lib/constants";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden pt-[4.75rem]">
      <img
        src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2200&q=88"
        alt="Barber shaping a precise haircut in a premium Brooklyn shop"
        className="absolute inset-0 size-full object-cover object-[62%_center]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,7,7,0.98)_0%,rgba(7,7,7,0.88)_42%,rgba(7,7,7,0.42)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.20)_0%,rgba(7,7,7,0.72)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />

      <Container className="relative flex min-h-[calc(100svh-4.75rem)] items-center py-14 sm:py-18 lg:py-20">
        <div className="max-w-4xl">
          <p className="mb-5 inline-flex max-w-full items-center gap-2 border-l-2 border-gold pl-4 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.2em]">
            <MapPin className="size-4" aria-hidden="true" />
            <span>{business.name} / {business.neighborhood}</span>
          </p>
          <h1 className="max-w-4xl font-display text-[2.8rem] font-semibold leading-[1.02] text-white sm:text-6xl md:text-7xl lg:text-[5.9rem] lg:leading-[0.95]">
            Sharp cuts. Quiet confidence. Brooklyn made.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-steel sm:text-xl">
            {business.tagline} Book a chair for the cut you want to keep.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#booking" className="w-full sm:w-auto">
              <CalendarDays className="mr-2 size-4" aria-hidden="true" />
              Reserve Your Chair
            </Button>
            <Button href="#pricing" variant="secondary" className="w-full sm:w-auto">
              See The Menu
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap gap-3 text-sm font-semibold text-white">
            {business.trustPoints.map((point) => (
              <span key={point} className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 backdrop-blur">
                {point}
              </span>
            ))}
          </div>

          <div className="mt-10 grid max-w-3xl grid-cols-1 gap-4 border-y border-white/10 py-6 sm:grid-cols-3">
            {[
              ["4.9", "average client rating"],
              ["9k+", "cuts and shaves"],
              ["75 min", "full chair service"],
            ].map(([value, label]) => (
              <div key={label} className="flex items-center gap-3 sm:block">
                {value === "4.9" ? (
                  <Star className="size-5 fill-gold text-gold sm:mb-2" aria-hidden="true" />
                ) : null}
                <div>
                  <p className="font-display text-3xl font-semibold text-white">{value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-steel">
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-gold transition hover:translate-y-1 md:block"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={28} aria-hidden="true" />
      </a>
    </section>
  );
}
