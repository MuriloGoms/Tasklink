const dayLabels = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export function WeekStreak({ activeDays = [] }) {
  const total = activeDays.filter(Boolean).length;

  return (
    <section className="rounded-2xl border border-tl-bd bg-tl-sf p-5">
      <header className="mb-3 flex items-center justify-between">
        <h2 className="font-semibold">Sua semana</h2>

        <span className="text-xs text-tl-mu">{total} de 7 dias ativos</span>
      </header>

      <div className="grid grid-cols-7 gap-2">
        {dayLabels.map((label, index) => (
          <div key={label} className="flex flex-col items-center gap-1.5">
            <div
              aria-label={`${label}: ${activeDays[index] ? "ativo" : "inativo"}`}
              className={`h-9 w-full rounded-lg border ${
                activeDays[index]
                  ? "border-tl-tx bg-tl-tx"
                  : "border-tl-bd bg-transparent"
              }`}
            />

            <span className="text-[11px] text-tl-mu">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
