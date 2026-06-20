import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/lib/constants";

export function Contact() {
  return (
    <section id="contact" className="section-y bg-charcoal">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Contact"
              title="On Kent Avenue, built for regulars."
              description="Call ahead, request a chair online, or stop by when you are nearby. If a barber is open, we will get you cleaned up."
            />

            <div className="grid gap-4">
              <ContactRow icon={MapPin} label="Address" value={business.address} />
              <ContactRow icon={Phone} label="Phone" value={business.phone} href={business.phoneHref} />
              <ContactRow icon={Mail} label="Email" value={business.email} href={business.emailHref} />
              <div className="premium-surface p-5">
                <Clock className="mb-4 size-6 text-gold" aria-hidden="true" />
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-steel">
                  Opening Hours
                </p>
                <div className="mt-3 grid gap-1 text-white">
                  {business.hours.map((hour) => (
                    <p key={hour}>{hour}</p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="overflow-hidden premium-surface">
              <div
                className="aspect-[16/10] bg-[url('https://images.unsplash.com/photo-1519500528352-2d1460418d41?auto=format&fit=crop&w=1400&q=85')] bg-cover bg-center"
                role="img"
                aria-label="Premium grooming products arranged on a barbershop shelf"
              />
              <div className="p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  Social
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white">Fresh cuts, chair openings, shop notes.</h3>
                <p className="mt-3 leading-7 text-steel">
                  Follow along for recent work, last-minute availability, and simple grooming notes from the barbers.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {business.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

type ContactRowProps = {
  icon: typeof MapPin;
  label: string;
  value: string;
  href?: string;
};

function ContactRow({ icon: Icon, label, value, href }: ContactRowProps) {
  const content = (
    <>
      <Icon className="mb-4 size-6 text-gold" aria-hidden="true" />
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-steel">{label}</p>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
    </>
  );

  if (href) {
    return (
      <a href={href} className="premium-surface p-5 transition hover:-translate-y-0.5 hover:border-gold/60">
        {content}
      </a>
    );
  }

  return <div className="premium-surface p-5">{content}</div>;
}
