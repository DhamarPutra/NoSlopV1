import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { about } from "../content/en";

/** PRD 4.3: two columns (text + photo), one column on mobile. */
export default function About() {
  return (
    <section id="about" className="scroll-mt-[72px]">
      <Container className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col gap-4">
          <SectionHeading>{about.heading}</SectionHeading>
          <p className="max-w-[52ch] text-[16px] leading-[1.55] text-text-muted">{about.text}</p>
        </div>
        <img
          src={about.image.src}
          width={about.image.width}
          height={about.image.height}
          alt={about.image.alt}
          loading="lazy"
          className="aspect-[4/5] w-full rounded-lg object-cover"
        />
      </Container>
    </section>
  );
}
