import Container from "../components/Container";
import { buttonClass } from "../components/Button";
import { hero } from "../content/en";

/**
 * PRD 4.2. Desktop: text sits over the photo on the left. Mobile: photo (4:3) above, text below.
 * Overlay rule deferred until the real hero photo exists — add a solid --bg panel on the left
 * only if contrast drops below 4.5:1.
 */
export default function Hero() {
  return (
    <section>
      <Container>
        <div className="relative md:h-[560px] md:overflow-hidden md:rounded-lg">
          <img
            src={hero.image.src}
            width={hero.image.width}
            height={hero.image.height}
            alt={hero.image.alt}
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-lg object-cover md:absolute md:inset-0 md:aspect-auto md:h-full md:rounded-none"
          />

          <div className="mt-6 md:absolute md:inset-y-0 md:left-0 md:mt-0 md:flex md:max-w-[560px] md:flex-col md:justify-center md:px-16">
            <h1 className="font-heading text-[36px] font-normal uppercase leading-[1.05] text-text lg:text-[56px]">
              <span className="block">{hero.lines[0]}</span>
              <span className="block md:pl-[0.6em]">{hero.lines[1]}</span>
            </h1>
            <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.55] text-text-muted">{hero.description}</p>
            <a href={hero.cta.href} className={buttonClass("primary", "mt-6 self-start")}>
              {hero.cta.label}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
