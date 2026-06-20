import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-bold uppercase tracking-[0.12em] transition duration-300 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink";
  const variants = {
    primary:
      "bg-gold text-ink shadow-[inset_0_-2px_0_rgba(0,0,0,0.18)] hover:-translate-y-0.5 hover:bg-[#D9B15C] hover:shadow-glow",
    secondary:
      "border border-white/15 bg-white/[0.045] text-white hover:-translate-y-0.5 hover:border-gold/80 hover:bg-white/[0.075] hover:text-gold",
  };

  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}
