/** +7 (___) ___-__-__ mask. Stores 10 national digits; the leading 7 is fixed. */

export const PHONE_DIGITS = 10;

/** Keep only national digits (drops the fixed +7 country code). */
export function extractNationalDigits(input: string): string {
  const all = input.replace(/\D/g, "");
  // User may type/paste with the country code in front.
  const national = all.startsWith("7") || all.startsWith("8") ? all.slice(1) : all;
  return national.slice(0, PHONE_DIGITS);
}

/** Progressive, non-padded display value: "999" -> "+7 (999) ". Empty string stays empty. */
export function formatPhone(d: string): string {
  if (d.length === 0) return "";
  let out = `+7 (${d.slice(0, 3)}`;
  if (d.length > 3) out += `) ${d.slice(3, 6)}`;
  if (d.length > 6) out += `-${d.slice(6, 8)}`;
  if (d.length > 8) out += `-${d.slice(8, 10)}`;
  return out;
}

export function isPhoneComplete(nationalDigits: string): boolean {
  return nationalDigits.length === PHONE_DIGITS;
}

/** Canonical value submitted with the order. */
export function toE164(nationalDigits: string): string {
  return `+7${nationalDigits}`;
}
