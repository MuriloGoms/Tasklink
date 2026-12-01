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

// Valor já em reais (ex.: mission_reward vindo do banco)
export function formatReais(value) {
  return currencyFormatter.format(Number(value) || 0);
}

// Aceita "2026-12-10" ou "2026-12-10T00:00:00.000Z" e nunca quebra
export function formatDateSafe(date) {
  if (!date) return "—";

  const parsed = new Date(`${String(date).slice(0, 10)}T00:00:00`);

  return Number.isNaN(parsed.getTime()) ? "—" : dateFormatter.format(parsed);
}
