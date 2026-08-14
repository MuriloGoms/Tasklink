import { ArrowRight } from "lucide-react";

export function Coin({ color, letter, amount, value }) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-7 w-7 items-center justify-center rounded-full ${color}`}
        >
          <span className="text-sm font-bold">{letter}</span>
        </div>

        <span className="font-medium text-sm text-slate-300">
          {letter === "$" ? "Moeda Roxa" : "Moeda Verde"}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-200">{amount}</p>
          <p className="font-semibold text-[11px] text-slate-500">≈ {value}</p>
        </div>
      </div>
    </div>
  );
}
