import { Card, SectionTitle } from "../ui/Surface";

const RADIUS = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function MissionProgress({
  total = 0,
  inProgress = 0,
  done = 0,
  review = 0,
}) {
  const ratio = total > 0 ? done / total : 0;

  return (
    <Card>
      <SectionTitle>Seu progresso</SectionTitle>

      <div className="flex items-center gap-5">
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          role="img"
          aria-label={`${done} de ${total} missões concluídas`}
        >
          <circle
            cx="48"
            cy="48"
            r={RADIUS}
            fill="none"
            stroke="var(--tl-bd)"
            strokeWidth="8"
          />

          <circle
            cx="48"
            cy="48"
            r={RADIUS}
            fill="none"
            stroke="var(--tl-tx)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - ratio)}
            transform="rotate(-90 48 48)"
          />

          <text
            x="48"
            y="54"
            textAnchor="middle"
            fontSize="22"
            fontWeight="700"
            fill="var(--tl-tx)"
          >
            {total}
          </text>
        </svg>

        <ul className="space-y-1.5 text-sm text-tl-mu">
          <li>
            <b className="text-tl-tx">{inProgress}</b> em andamento
          </li>
          <li>
            <b className="text-tl-tx">{done}</b> concluídas
          </li>
          <li>
            <b className="text-tl-tx">{review}</b> aguardando avaliação
          </li>
        </ul>
      </div>
    </Card>
  );
}
