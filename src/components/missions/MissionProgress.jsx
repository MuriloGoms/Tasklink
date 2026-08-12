import { ArrowRight } from "lucide-react";

export function MissionProgress() {
  return (
    <div
      className="rounded-xl border border-slate-800 bg-[#071827] p-6
      "
    >
      <h2 className="mb-6 text-lg font-semibold text-white">Seu Progresso</h2>

      <div className="flex items-center gap-8">
        {/* Círculo */}
        <div className="relative flex h-32 w-32 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="7" className="text-slate-800"/>

            <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeDasharray="314" strokeDashoffset="95" className="text-blue-500"/>
          </svg>

          <div className="absolute flex flex-col items-center">
            <span className="text-xl font-semibold text-white">7</span>

            <span className="text-center text-xs text-slate-400">
              Missões
              <br />
              ativas
            </span>
          </div>
        </div>

        {/* Informações */}
        <div className="flex flex-col gap-4">
          <ProgressItem value="3" label="Em andamento" color="bg-blue-500" />

          <ProgressItem value="2" label="Concluídas" color="bg-green-500" />

          <ProgressItem
            value="2"
            label="Aguardando avaliação"
            color="bg-yellow-500"
          />
        </div>
      </div>

      <button className="mt-6 flex w-full items-center justify-between rounded-lg border border-slate-800 px-4 py-3 text-sm text-slate-300 transition  hover:bg-slate-800/50 hover:text-white">
        Ver minhas missões
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

function ProgressItem({ value, label, color }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-semibold text-white">{value}</span>

      <div className={`h-2 w-2 rounded-full ${color}`} />

      <span className="text-sm text-slate-400">{label}</span>
    </div>
  );
}
