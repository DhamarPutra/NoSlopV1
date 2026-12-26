import { useId, useState, type FormEvent } from "react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import Input from "../components/Input";
import Select from "../components/Select";
import Checkbox from "../components/Checkbox";
import { giftSets, orderForm } from "../content/en";
import { formatPrice } from "../lib/formatPrice";
import {
  extractNationalDigits,
  formatPhone,
  isPhoneComplete,
  toE164,
} from "../lib/phoneMask";
import { submitOrder } from "../lib/submitOrder";

type Errors = { name?: string; phone?: string; consent?: string };
type Status = "idle" | "loading" | "success" | "error";

const { fields } = orderForm;

/** PRD 4.8: tinted block, photo left / form right; photo above on mobile. */
export default function OrderForm({
  selectedSetId,
  onSetChange,
}: {
  selectedSetId: string;
  onSetChange: (setId: string) => void;
}) {
  const uid = useId();
  const [values, setValues] = useState({ name: "", digits: "", consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate(): Errors {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = fields.name.error;
    if (!isPhoneComplete(values.digits)) next.phone = fields.phone.error;
    if (!values.consent) next.consent = fields.consent.error;
    return next;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;

    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("loading");
    try {
      await submitOrder({
        name: values.name.trim(),
        phone: toE164(values.digits),
        setId: selectedSetId || undefined,
        consent: values.consent,
      });
      setStatus("success");
    } catch {
      // PRD 4.8: keep the entered values on failure.
      setStatus("error");
    }
  }

  return (
    <section id="order" className="scroll-mt-[72px]">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <SectionHeading>{orderForm.heading}</SectionHeading>
          <p className="max-w-[52ch] text-[16px] leading-[1.55] text-text-muted">{orderForm.description}</p>
        </div>

        <div className="grid gap-8 rounded-lg bg-bg-tint p-5 lg:grid-cols-2 lg:gap-16 lg:p-10">
          <img
            src={orderForm.image.src}
            width={orderForm.image.width}
            height={orderForm.image.height}
            alt={orderForm.image.alt}
            loading="lazy"
            className="aspect-[6/7] w-full rounded-lg object-cover"
          />

          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
            <Input
              id={`${uid}-name`}
              label={fields.name.label}
              value={values.name}
              onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
              error={errors.name}
              errorId={`${uid}-name-error`}
              autoComplete="name"
            />

            <Input
              id={`${uid}-phone`}
              type="tel"
              inputMode="tel"
              label={fields.phone.label}
              placeholder={fields.phone.placeholder}
              value={formatPhone(values.digits)}
              onChange={(e) =>
                setValues((v) => ({ ...v, digits: extractNationalDigits(e.target.value) }))
              }
              error={errors.phone}
              errorId={`${uid}-phone-error`}
              autoComplete="tel"
            />

            <Select
              id={`${uid}-set`}
              label={fields.set.label}
              value={selectedSetId}
              onChange={(e) => onSetChange(e.target.value)}
            >
              <option value="">{fields.set.emptyOption}</option>
              {giftSets.map((set) => (
                <option key={set.id} value={set.id}>
                  {set.name} — {formatPrice(set.price)}
                </option>
              ))}
            </Select>

            <Checkbox
              id={`${uid}-consent`}
              checked={values.consent}
              onChange={(e) => setValues((v) => ({ ...v, consent: e.target.checked }))}
              error={errors.consent}
              errorId={`${uid}-consent-error`}
            >
              {fields.consent.label.split(fields.consent.linkText)[0]}
              <a
                href={fields.consent.href}
                className="text-accent underline underline-offset-2 transition-colors duration-150 hover:text-accent-hover"
              >
                {fields.consent.linkText}
              </a>
            </Checkbox>

            <Button type="submit" loading={status === "loading"} className="self-start">
              {status === "loading" ? (
                orderForm.sendingLabel
              ) : (
                orderForm.submitLabel
              )}
            </Button>

            <p role="status" aria-live="polite" className="text-[14px] leading-[1.5]">
              {status === "success" && <span className="text-accent">{orderForm.successMessage}</span>}
              {status === "error" && <span className="text-error">{orderForm.errorMessage}</span>}
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
