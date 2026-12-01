import {
  clampProgress,
  formatCurrency,
  formatDate,
  isOverdue,
} from "./format";

export function InProgressMissions({ activities = [], onViewAll }) {
  return (
    <section>
      <header className="mb-3.5 flex items-center justify-between">
        <h2 className="font-semibold">Em andamento</h2>

        <button
          type="button"
          onClick={onViewAll}
          className="cursor-pointer text-xs font-medium text-tl-mu transition hover:text-tl-tx"
        >
          Ver todas
        </button>
      </header>

      {activities.length === 0 ? (
        <div className="rounded-2xl border border-tl-bd bg-tl-sf p-8 text-center text-sm text-tl-mu">
          Nenhuma missão em andamento.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {activities.map((activity) => {
            const progress = clampProgress(activity.progress);
            const overdue = isOverdue(activity.deadline);

            return (
              <article
                key={activity.id}
                className="rounded-2xl border border-tl-bd bg-tl-sf p-5"
              >
                <h3 className="truncate text-sm font-semibold">
                  {activity.title}
                </h3>

                <p
                  className={`mt-1 text-xs ${
                    overdue ? "font-medium text-tl-tx" : "text-tl-mu"
                  }`}
                >
                  {overdue
                    ? `Atrasada · ${formatDate(activity.deadline)}`
                    : `Entrega ${formatDate(activity.deadline)}`}
                </p>

                <div className="mb-2 mt-4 flex justify-between text-xs">
                  <span>{progress}%</span>
                  <span>{formatCurrency(activity.rewardInCents)}</span>
                </div>

                <div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-tl-bd"
                  role="progressbar"
                  aria-label={`Progresso de ${activity.title}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >
                  <div
                    className="h-full rounded-full bg-tl-tx"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
