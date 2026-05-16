export function fullNumber(value, locale = "uk-UA") {
  return new Intl.NumberFormat(locale).format(value || 0);
}

export function formatDate(date, { locale = "uk-UA", withTime = false, empty = "no data" } = {}) {
  if (!date) return empty;
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(new Date(date));
}
