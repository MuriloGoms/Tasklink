import { formatCurrency } from "./format";

export function BalanceCardHome({
  balanceInCents,
  totalEarnedInCents,
  weekEarnedInCents,
  onWithdraw,
}) {
  return (
    <section className="rounded-2xl border border-tl-bd bg-tl-sf p-5">
      <p className="text-xs text-tl-mu">Saldo disponível</p>

      <p className="mb-4 mt-1.5 text-4xl font-bold tracking-tight">
        {formatCurrency(balanceInCents)}
      </p>

      <button
        type="button"
        onClick={onWithdraw}
        className="w-full cursor-pointer rounded-xl bg-tl-tx py-3 text-sm font-semibold text-tl-bg transition hover:opacity-90 active:scale-95"
      >
        Sacar via PIX
      </button>

      <p className="mt-3.5 text-xs text-tl-mu">
        Total ganho {formatCurrency(totalEarnedInCents)} · +
        {formatCurrency(weekEarnedInCents)} na semana
      </p>
    </section>
  );
}
