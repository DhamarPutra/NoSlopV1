import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { brand, nav, SHOW_REVIEWS } from "../content/en";
import Container from "../components/Container";

/** PRD 4.1: 72px tall, sticky, solid --bg, 1px --line bottom border after scroll. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = nav.filter((l) => SHOW_REVIEWS || l.href !== "#reviews");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-10 bg-bg transition-colors duration-150 ${
        scrolled ? "border-b border-line" : "border-b border-transparent"
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <a href="#" className="font-heading text-[24px] uppercase leading-none text-accent">
          {brand}
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[13px] font-semibold uppercase tracking-[0.04em] leading-none text-text transition-colors duration-150 hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="flex size-11 items-center justify-center rounded-md text-text transition-colors duration-150 hover:text-accent lg:hidden"
        >
          {open ? <LuX aria-hidden="true" className="size-6" /> : <LuMenu aria-hidden="true" className="size-6" />}
        </button>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-bg lg:hidden">
          <Container>
            <ul>
              {links.map((link) => (
                <li key={link.href} className="border-b border-line last:border-0">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center text-[13px] font-semibold uppercase tracking-[0.04em] text-text transition-colors duration-150 hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
