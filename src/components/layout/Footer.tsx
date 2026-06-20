import { Mail, MapPin, Phone, Scissors } from "lucide-react";
import { business, navItems } from "@/lib/constants";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr_1fr] lg:items-start">
          <div>
            <a href="#top" className="flex items-center gap-3 text-white" aria-label="Back to top">
              <span className="flex size-11 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                <Scissors size={19} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display text-xl font-semibold">{business.name}</span>
                <span className="text-sm text-steel">{business.neighborhood}</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm leading-7 text-steel">
              Premium Brooklyn grooming for men who prefer clean work, calm service, and a cut that keeps its shape.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm font-semibold text-steel sm:grid-cols-3 lg:grid-cols-2">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-gold">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="grid gap-3 text-sm text-steel">
            <a href={business.phoneHref} className="flex items-center gap-3 transition hover:text-gold">
              <Phone className="size-4 text-gold" aria-hidden="true" />
              {business.phone}
            </a>
            <a href={business.emailHref} className="flex items-center gap-3 transition hover:text-gold">
              <Mail className="size-4 text-gold" aria-hidden="true" />
              {business.email}
            </a>
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              {business.address}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-steel sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {business.shortName}. All rights reserved.</p>
          <p>Brooklyn owned. Cut with care.</p>
        </div>
      </Container>
    </footer>
  );
}
