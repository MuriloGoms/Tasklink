import {BanknoteArrowDown, BanknoteArrowUp, Clock3} from "lucide-react";

export function WalletSummaryCard() {
  return (
    <div className="w-full rounded-xl border border-slate-800/60 bg-[#07162b] p-5">
      <div className="grid grid-cols-1 md:grid-cols-3 pt-4">

        {/* Total ganho */}
        <div className="flex gap-3 border-b border-slate-800 pb-4 md:border-b-0 md:border-r md:pr-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
            <BanknoteArrowDown
              size={24}
              className="text-emerald-400"
            />
          </div>

          <div>
            <p className="text-base text-slate-300">
              Total ganho
            </p>

            <h3 className="mt-1 text-2xl font-bold text-white">
              R$ 2.480,50
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              +R$ 340 essa semana
            </p>
          </div>
        </div>

        {/* Total sacado */}
        <div className="flex items-start gap-3 border-b border-slate-800 py-4 md:border-b-0 md:border-r md:px-5 md:py-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-purple-500/10">
            <BanknoteArrowUp
              size={24}
              className="text-purple-400"
            />
          </div>

          <div>
            <p className="text-base text-slate-300">
              Total sacado
            </p>

            <h3 className="mt-1 text-2xl font-bold text-white">
              R$ 1.250,00
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              +R$ 120 esta semana
            </p>
          </div>
        </div>

        {/* Em processo */}
        <div className="flex items-start gap-3 pt-4 md:pl-5 md:pt-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-yellow-500/10">
            <Clock3
              size={24}
              className="text-yellow-400"
            />
          </div>

          <div>
            <p className="text-base text-slate-300">
              Em processo
            </p>

            <h3 className="mt-1 text-2xl font-bold text-white">
              R$ 132,40
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              2 saques
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}