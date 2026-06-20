import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryImages } from "@/data/gallery";

export function Gallery() {
  return (
    <section id="gallery" className="section-y bg-ink">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title="A shop with weight, warmth, and clean lines."
            description="A look inside the atmosphere, tools, process, and finished grooming details that shape the Harbor & Oak experience."
          />
        </Reveal>

        <div className="grid auto-rows-[220px] gap-4 sm:auto-rows-[260px] md:grid-cols-4">
          {galleryImages.map((image, index) => (
            <Reveal
              key={image.src}
              className={
                index === 0
                  ? "md:col-span-2 md:row-span-2"
                  : index === 3
                    ? "md:col-span-2"
                    : ""
              }
            >
              <figure className="group relative h-full overflow-hidden border border-white/10 bg-panel shadow-card">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="size-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent opacity-70 transition group-hover:opacity-45" />
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
