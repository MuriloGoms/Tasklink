const RADIUS = 34;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function LevelCard({ level, currentXp, maxXp }) {
  const ratio = Math.min(Math.max(currentXp / maxXp, 0), 1);
  const remaining = Math.max(maxXp - currentXp, 0);

  return (
    <section className="flex items-center gap-5 rounded-2xl border border-tl-bd bg-tl-sf p-5">
      <svg
        width="84"
        height="84"
        viewBox="0 0 84 84"
        role="img"
        aria-label={`Nível ${level}, ${Math.round(ratio * 100)}% do próximo nível`}
      >
        <circle
          cx="42"
          cy="42"
          r={RADIUS}
          fill="none"
          stroke="var(--tl-bd)"
          strokeWidth="7"
        />

        <circle
          cx="42"
          cy="42"
          r={RADIUS}
          fill="none"
          stroke="var(--tl-tx)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - ratio)}
          transform="rotate(-90 42 42)"
        />

        <text
          x="42"
          y="48"
          textAnchor="middle"
          fontSize="18"
          fontWeight="700"
          fill="var(--tl-tx)"
        >
          {level}
        </text>
      </svg>

      <div>
        <h2 className="font-semibold">Nível {level}</h2>

        <p className="mt-1 text-xs leading-relaxed text-tl-mu">
          {currentXp.toLocaleString("pt-BR")} / {maxXp.toLocaleString("pt-BR")} XP
          <br />
          Faltam {remaining.toLocaleString("pt-BR")} para o nível {level + 1}
        </p>
      </div>
    </section>
  );
}
