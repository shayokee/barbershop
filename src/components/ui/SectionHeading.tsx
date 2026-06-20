type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 max-w-3xl sm:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[3.25rem]">
        {title}
      </h2>
      {description ? <p className="mt-5 text-base leading-7 text-steel sm:text-lg">{description}</p> : null}
    </div>
  );
}
