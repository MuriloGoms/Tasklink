const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
});

export function formatCurrency(valueInCents) {
  return currencyFormatter.format((Number(valueInCents) || 0) / 100);
}

export function formatDate(date) {
  return dateFormatter.format(new Date(`${date}T00:00:00`));
}

export function isOverdue(deadline) {
  return new Date(`${deadline}T23:59:59`) < new Date();
}

export function clampProgress(progress) {
  return Math.min(Math.max(Number(progress) || 0, 0), 100);
}
