import { Info } from "lucide-react";
import { CircleHelp } from "lucide-react";
import { ArrowRight } from "lucide-react";

export function LimitsCard() {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#07162b] p-5">
      <div className="flex items-center gap-2">
        <h2 className="text-sm font-semibold text-white">Meus limites</h2>
        <Info size={13} className="text-slate-500" />
      </div>

      {/* Limite diário */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-medium text-sm text-slate-400">Saque diário</span>
          <span className="font-medium text-sm text-slate-400">R$ 48,78 / R$ 100,00</span>
        </div>

        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-[49%] rounded-full bg-blue-700" />
        </div>
      </div>

      {/* Limite mensal */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-medium text-sm text-slate-400">Saque mensal</span>
          <span className="font-medium text-sm text-slate-400">R$ 180,40 / R$ 500,00</span>
        </div>

        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-[36%] rounded-full bg-blue-700" />
        </div>
      </div>

      <button className="mt-5 flex w-full items-center justify-between rounded-lg border border-slate-800 px-3 py-2.5 font-semibold text-xs text-slate-400 transition hover:bg-slate-800/50 hover:text-white">
        <span className="flex items-center gap-2">
          <CircleHelp size={15} />
          Entenda seus limites
        </span>

        <ArrowRight size={15} />
      </button>
    </div>
  );
}
