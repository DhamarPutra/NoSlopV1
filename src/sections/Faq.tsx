import { LuChevronDown } from "react-icons/lu";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { faq } from "../content/en";

/** PRD 4.7: native <details>/<summary>, 1px separators, LuChevronDown. */
export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-[72px]">
      <Container className="flex flex-col gap-8">
        <SectionHeading>{faq.heading}</SectionHeading>
        <div className="border-t border-line">
          {faq.items.map((item) => (
            <details key={item.question} className="group border-b border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] leading-[1.55] text-text [&::-webkit-details-marker]:hidden">
                {item.question}
                <LuChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-accent group-open:rotate-180"
                />
              </summary>
              <p className="pb-4 pr-9 text-[16px] leading-[1.55] text-text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
