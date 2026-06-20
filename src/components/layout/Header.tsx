import { CalendarDays, Menu, Scissors, X } from "lucide-react";
import { useEffect, useState } from "react";
import { business, navItems } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
      <Container className="flex h-[4.75rem] items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-3 text-white focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink"
          aria-label={`${business.name} home`}
          onClick={() => setOpen(false)}
        >
          <span className="flex size-11 items-center justify-center rounded-full border border-gold/45 bg-gold/10 text-gold">
            <Scissors size={20} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold leading-none">{business.shortName}</span>
            <span className="hidden pt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-steel sm:block">
              Barber Co.
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-steel transition hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden xl:block">
          <Button href="#booking">
            <CalendarDays className="mr-2 size-4" aria-hidden="true" />
            Reserve Chair
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-gold hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink xl:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </Container>

      {open ? (
        <div id="mobile-menu" className="border-t border-white/10 bg-ink/98 shadow-card xl:hidden">
          <Container className="grid max-h-[calc(100vh-4.75rem)] gap-1 overflow-y-auto py-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-b border-white/5 px-1 py-3 text-base font-semibold text-white transition hover:text-gold"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button href="#booking" className="mt-4 w-full" onClick={() => setOpen(false)}>
              <CalendarDays className="mr-2 size-4" aria-hidden="true" />
              Reserve Chair
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
