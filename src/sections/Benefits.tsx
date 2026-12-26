import { GiCardboardBox, GiChocolateBar, GiStrawberry } from "react-icons/gi";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { benefits, type BenefitIcon } from "../content/en";

const icons: Record<BenefitIcon, typeof GiStrawberry> = {
  strawberry: GiStrawberry,
  chocolate: GiChocolateBar,
  box: GiCardboardBox,
};

/** PRD 4.4: --bg-tint band, 3 columns desktop / 1 mobile, no cards, 1px lines between columns. */
export default function Benefits() {
  return (
    <section className="bg-bg-tint py-12 lg:py-16">
      <Container className="flex flex-col gap-8">
        <SectionHeading>{benefits.heading}</SectionHeading>
        <ul className="grid gap-8 md:grid-cols-3 md:gap-0">
          {benefits.items.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <li
                key={item.title}
                className={`flex flex-col gap-3 md:px-8 md:first:pl-0 md:last:pr-0 ${
                  i > 0 ? "border-t border-line pt-8 md:border-l md:border-t-0 md:pt-0" : ""
                }`}
              >
                <Icon aria-hidden="true" className="size-10 text-accent" />
                <h3 className="text-[18px] font-semibold leading-[1.3] text-text">{item.title}</h3>
                <p className="text-[16px] leading-[1.55] text-text-muted">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
