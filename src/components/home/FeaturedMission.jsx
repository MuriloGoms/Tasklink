import { clampProgress, formatCurrency } from "./format";

export function FeaturedMission({ mission, onContinue }) {
  if (!mission) return null;

  const progress = clampProgress(mission.progress);

  return (
    <section className="flex flex-col gap-4 rounded-3xl bg-tl-tx p-8 text-tl-bg">
      <span className="text-xs font-medium uppercase tracking-widest opacity-70">
        Continue de onde parou
      </span>

      <h2 className="text-3xl font-semibold tracking-tight">{mission.title}</h2>

      <p className="max-w-xl text-sm opacity-75">{mission.description}</p>

      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-tl-bg/30"
        role="progressbar"
        aria-label={`Progresso de ${mission.title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className="h-full rounded-full bg-tl-bg"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-2 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs opacity-70">Recompensa</p>

          <p className="text-5xl font-bold tracking-tight">
            {formatCurrency(mission.rewardInCents)}
          </p>
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="cursor-pointer rounded-xl bg-tl-bg px-6 py-3.5 text-[15px] font-semibold text-tl-tx transition hover:opacity-90 active:scale-95"
        >
          Continuar missão
        </button>
      </div>
    </section>
  );
}
