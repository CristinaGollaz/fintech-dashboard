export function formatCurrency(
  value: string | number,
  currency: string = "USD",
  locale: string = "en-US"
): string {
  let numericValue: number;

  if (typeof value === "number") {
    numericValue = value;
  } else {
    const cleaned = value.replace(/\D/g, "");
    if (!cleaned) return "";
    numericValue = parseFloat(cleaned) / 100;
  }

  return numericValue.toLocaleString(locale, {
    style: "currency",
    currency,
  });
}

export function parseCurrency(formatted: string): number {
  const cleaned = formatted.replace(/[^0-9.-]/g, "");
  return parseFloat(cleaned) || 0;
}
