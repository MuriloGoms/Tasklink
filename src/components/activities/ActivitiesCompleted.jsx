import { ArrowRight } from "lucide-react";
import { ItemActivityCompleted } from "./ItemActivityCompleted";

export function ActivitiesCompleted({
  activities = [],
  isLoading = false,
  onViewAll,
}) {
  return (
    <section className="rounded-2xl border border-slate-800/60 bg-[#07172c]/90 p-5">
      <header className="flex items-center justify-between border-b border-white/5 pb-4">
        <h2 className="text-lg font-semibold text-white">
          Atividades Concluídas
        </h2>

        <button
          type="button"
          onClick={onViewAll}
          className="text-sm font-medium text-blue-400 transition hover:text-blue-300"
        >
          Ver todas
        </button>
      </header>

      <div>
        {isLoading && (
          <div className=" text-center text-sm text-slate-400">
            Carregando atividades...
          </div>
        )}

        {!isLoading && activities.length === 0 && (
          <div className="py-10 text-center">
            <p className="text-sm font-medium text-slate-300">
              Nenhuma atividade Concluída
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Suas próximas atividades aparecerão aqui.
            </p>
          </div>
        )}

        {!isLoading &&
          activities.map((completedActivity) => (
            <ItemActivityCompleted
              key={completedActivity.id}
              completedActivity={completedActivity}
            />
          ))}
      </div>

      {!isLoading && activities.length > 0 && (
        <button
          type="button"
          onClick={onViewAll}
          className="mt-4 flex w-full items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-left text-sm text-slate-300 transition hover:border-blue-500/40 hover:bg-white/5 hover:text-white"
        >
          <span>Ver todas as atividades em andamento</span>
          <ArrowRight size={18} />
        </button>
      )}
    </section>
  );
}