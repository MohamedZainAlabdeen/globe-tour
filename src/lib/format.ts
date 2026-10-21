export function formatPrice(amount: number) {
  return `${amount.toLocaleString("en-US")} درهم`;
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}
