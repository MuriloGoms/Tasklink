import { formatCurrency } from "./format";

export function RecentCompleted({ activities = [], onViewAll }) {
  return (
    <section className="flex-1 rounded-2xl border border-tl-bd bg-tl-sf p-5">
      <header className="mb-3 flex items-center justify-between">
        <h2 className="font-semibold">Concluídas recentes</h2>

        <button
          type="button"
          onClick={onViewAll}
          className="cursor-pointer text-xs font-medium text-tl-mu transition hover:text-tl-tx"
        >
          Ver todas
        </button>
      </header>

      {activities.length === 0 ? (
        <p className="py-6 text-center text-sm text-tl-mu">
          Nenhuma atividade concluída ainda.
        </p>
      ) : (
        <ul>
          {activities.map((activity) => (
            <li
              key={activity.id}
              className="flex items-center justify-between gap-3 border-t border-tl-bd py-3 text-sm"
            >
              <div className="min-w-0">
                <p className="truncate">{activity.title}</p>

                <p className="mt-0.5 text-[11px] text-tl-mu">
                  {formatCurrency(activity.rewardInCents)}
                </p>
              </div>

              <span className="shrink-0 text-xs text-tl-mu">Aprovada</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
