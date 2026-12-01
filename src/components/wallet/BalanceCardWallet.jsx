import { formatReais } from "../home/format";

export function BalanceCardWallet({ balance = 0, onWithdraw }) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-tl-tx p-7 text-tl-bg">
      <div>
        <p className="text-xs opacity-70">Saldo disponível para saque</p>

        <p className="mt-1 text-5xl font-bold tracking-tight">
          {formatReais(balance)}
        </p>
      </div>

      <button
        type="button"
        onClick={onWithdraw}
        className="cursor-pointer rounded-xl bg-tl-bg px-7 py-3.5 text-[15px] font-semibold text-tl-tx transition hover:opacity-90 active:scale-95"
      >
        Sacar via PIX
      </button>
    </section>
  );
}
