const rub = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

/** 1500 -> "1 500 ₽" (ru-RU uses a non-breaking space). */
export function formatPrice(amount: number): string {
  return rub.format(amount);
}
