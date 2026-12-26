import { LuClock, LuMapPin, LuPhone } from "react-icons/lu";
import Container from "../components/Container";
import { brand, footer } from "../content/en";

export default function Footer() {
  return (
    <footer className="mt-16 bg-bg-tint py-12 lg:mt-24">
      <Container className="grid items-start gap-8 md:grid-cols-[1fr_2fr_1fr]">
        <span className="font-heading text-[24px] uppercase leading-none text-accent">{brand}</span>
        <div className="grid gap-4">
          <div className="flex gap-3">
            <LuMapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
            <div><strong>{footer.addressLabel}</strong><p>{footer.address}</p></div>
          </div>
          <div className="flex gap-3">
            <LuClock aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
            <div><strong>{footer.hoursLabel}</strong><p>{footer.hours}</p></div>
          </div>
        </div>
        <a href={`tel:${footer.phone.replace(/[^+0-9]/g, "")}`} className="flex min-h-11 items-center gap-3 text-accent hover:underline">
          <LuPhone aria-hidden="true" className="size-5 shrink-0" />
          {footer.phone}
        </a>
      </Container>
    </footer>
  );
}
