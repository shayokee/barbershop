import { CalendarCheck, ShieldCheck } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

const inputClass =
  "min-h-12 border border-white/10 bg-ink px-4 text-white outline-none transition placeholder:text-steel/65 focus:border-gold focus:ring-1 focus:ring-gold";
const labelClass = "grid gap-2 text-sm font-semibold text-white";

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setSubmitted(true);
    form.reset();
  }

  return (
    <section id="booking" className="section-y bg-ink">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Booking"
            title="Reserve your chair."
            description="Tell us the service, your preferred time, and any details your barber should know. We will confirm by phone."
          />
        </Reveal>

        <Reveal>
          <div className="mx-auto grid max-w-6xl overflow-hidden premium-surface lg:grid-cols-[0.78fr_1.22fr]">
            <aside className="border-b border-white/10 bg-ink p-6 sm:p-8 lg:border-b-0 lg:border-r lg:border-white/10">
              <ShieldCheck className="size-9 text-gold" aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-semibold text-white">A better cut starts before the cape goes on.</h3>
              <p className="mt-4 leading-7 text-steel">
                Share the shape, length, fade height, or beard details you have in mind. We will handle the rest in the chair.
              </p>
              <div className="mt-7 grid gap-4 text-sm text-steel">
                <p>
                  <span className="font-semibold text-white">Confirmation:</span> by phone
                </p>
                <p>
                  <span className="font-semibold text-white">Payment:</span> in shop
                </p>
                <p>
                  <span className="font-semibold text-white">Best window:</span> arrive 5 minutes early
                </p>
              </div>
            </aside>

            <form className="grid gap-5 p-5 sm:p-8" onSubmit={handleSubmit}>
              <div className="grid gap-5 md:grid-cols-2">
                <label className={labelClass}>
                  Full Name
                  <input
                    required
                    name="name"
                    type="text"
                    autoComplete="name"
                    minLength={2}
                    placeholder="Michael Thompson"
                    className={inputClass}
                  />
                </label>

                <label className={labelClass}>
                  Phone Number
                  <input
                    required
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    pattern="^[0-9+().\\-\\s]{7,}$"
                    placeholder="+1 (555) 248-1934"
                    className={inputClass}
                    title="Enter a valid phone number."
                  />
                </label>

                <label className={labelClass}>
                  Service
                  <select required name="service" className={inputClass} defaultValue="">
                    <option value="" disabled>
                      Select a service
                    </option>
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title} - {service.price}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={labelClass}>
                  Preferred Date
                  <input required name="date" type="date" min={today} className={inputClass} />
                </label>

                <label className={labelClass}>
                  Preferred Time
                  <input
                    required
                    name="time"
                    type="time"
                    min="09:00"
                    max="20:00"
                    className={inputClass}
                  />
                </label>

                <label className={`${labelClass} md:row-span-2`}>
                  Message
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Low fade, keep length on top, beard line cleaned up."
                    className={`${inputClass} min-h-[9.5rem] resize-none py-3`}
                  />
                </label>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-bold uppercase tracking-[0.12em] text-ink shadow-[inset_0_-2px_0_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#D9B15C] hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink"
                >
                  <CalendarCheck className="mr-2 size-4" aria-hidden="true" />
                  Reserve Chair
                </button>

                {submitted ? (
                  <p className="text-sm font-semibold text-gold" role="status">
                    Thanks. We will confirm your appointment by phone.
                  </p>
                ) : (
                  <p className="text-sm text-steel">No payment required to request a time.</p>
                )}
              </div>
            </form>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
