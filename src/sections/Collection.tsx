import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { buttonClass } from "../components/Button";
import { collection, giftSets } from "../content/en";
import { formatPrice } from "../lib/formatPrice";

/** PRD 4.5: 3 / 2 / 1 grid, 1:1 photo, no boxes or shadows. `Choose` fills the order form. */
export default function Collection({ onChoose }: { onChoose: (setId: string) => void }) {
  return (
    <section id="sets" className="scroll-mt-[72px]">
      <Container className="flex flex-col gap-8">
        <SectionHeading>{collection.heading}</SectionHeading>
        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {giftSets.map((set) => (
            <li key={set.id} className="flex flex-col">
              {/* Images are placeholder 400x400 (docs/DECISIONS.md C). */}
              <img
                src={set.image}
                width={400}
                height={400}
                alt={set.name}
                loading="lazy"
                className="aspect-square w-full rounded-lg object-cover"
              />
              <h3 className="mt-4 text-[18px] font-semibold leading-[1.3] text-text">{set.name}</h3>
              <p className="mt-1 text-[16px] leading-[1.55] text-text-muted">{set.description}</p>
              <p className="mt-2 text-[16px] leading-[1.55] text-text">{formatPrice(set.price)}</p>
              <button
                type="button"
                className={buttonClass("outline", "mt-4 self-start")}
                onClick={() => {
                  onChoose(set.id);
                  document.getElementById("order")?.scrollIntoView();
                }}
              >
                {collection.chooseLabel}
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
