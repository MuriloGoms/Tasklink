import { WalletCards } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

export function PixCard() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-[#07162b] p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-600">
          <WalletCards size={17} className="text-white" />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Sacar via PIX</h3>

          <p className="mt-1 font-medium text-[12px] leading-relaxed text-slate-400">
            Saque rápido, seguro e sem taxas.
          </p>
        </div>
      </div>

      <button className="mt-4 flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-blue-500">
        <ArrowUpRight size={14} />
        Sacar agora
      </button>

    </div>
  );
}
