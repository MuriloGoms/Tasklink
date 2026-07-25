import { Wallet } from "lucide-react";

export function BalanceCard({ balance }) {
  //Formata o valor da prop para o estilo local (BRL)
  const formatterBalance = balance.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  return (
    //Card layout
    <div className="flex h-14.5 w-full shrink-0 items-center justify-between rounded-xl border border-slate-800 bg-[#061326] px-4 sm:w-52 cursor-pointer">
      {/* Text Style */}
        <div className="min-w-0">
            <p className="text-xs text-slate-400">Saldo disponivel</p>

            {/* Text balance color */}
            <strong className="mt-1 block text-lg font-semibold leading-none text-emerald-400">
                {formatterBalance}
            </strong>
      </div>

        {/* Wallet icon color */}
      <div className="flex h-10 w-10 items-center justify-center">
        <Wallet strokeWidth={2} size={25} className="shrink-0 text-emerald-400"/>
      </div>

    </div>
  );
}
