import { ProgressBar, Tag } from "../ui/Surface";
import { MissionIcon } from "./MissionIcon";
import { getMissionType, missionStatuses } from "./missionTypes";
import { formatDateSafe, formatReais, isOverdue } from "../home/format";

// Card da tela Minhas Missões
export function MyMissionCard({
  title,
  description,
  type,
  reward,
  deadline,
  status,
  progress,
  reviewMessage,
  onOpen,
}) {
  const statusMeta = missionStatuses[status] ?? {
    label: status || "—",
    variant: "default",
  };

  const overdue =
    status === "IN_PROGRESS" &&
    deadline &&
    isOverdue(String(deadline).slice(0, 10));

  // O banco ainda não guarda progresso: concluídas e em análise contam 100%
  const value =
    status === "COMPLETED" || status === "IN_REVIEW"
      ? 100
      : Number(progress) || 0;

  return (
    <article className="relative transition hover:border-tl-tx focus-within:border-tl-tx grid grid-cols-1 items-center gap-4 rounded-2xl border border-tl-bd bg-tl-sf p-4 lg:grid-cols-[44px_minmax(0,1fr)_100px_170px_110px] lg:px-5">
      <MissionIcon type={type} />

      <div className="min-w-0">
        <h3 className="truncate text-sm font-semibold">
          {/* o after:inset-0 deixa o card inteiro clicável */}
          <button type="button" onClick={onOpen} className="cursor-pointer after:absolute after:inset-0">
            {title}
          </button>
        </h3>

        <p className="mt-0.5 truncate text-xs text-tl-mu">{description}</p>

        <Tag className="mt-2">{getMissionType(type).label}</Tag>

        {reviewMessage && (
          <p className="mt-2 text-xs">Resposta do criador: {reviewMessage}</p>
        )}
      </div>

      <div>
        <p className="text-sm font-semibold">{formatReais(reward)}</p>
        <span className="text-xs text-tl-mu">Recompensa</span>
      </div>

      <div>
        <p className="mb-1.5 text-xs text-tl-mu">
          {value}% concluído · até {formatDateSafe(deadline)}
        </p>

        <ProgressBar value={value} label={`Progresso de ${title}`} />
      </div>

      <div className="lg:text-right">
        {overdue ? (
          <Tag variant="dashed">Atrasada</Tag>
        ) : (
          <Tag variant={statusMeta.variant}>{statusMeta.label}</Tag>
        )}
      </div>
    </article>
  );
}
