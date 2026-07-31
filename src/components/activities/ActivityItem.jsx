import { ClipboardList } from "lucide-react";

import YoutubeIcon from "../../assets/youtube_fundo_transparente.png";
import InstagramIcon from "../../assets/instagram_fundo_transparente.png";

const activityIcons = {
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
};

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const dateFormatter = new Intl.DateTimeFormat("pt-BR");

function formatCurrency(valueInCents) {
  const value = Number(valueInCents) || 0;

  return currencyFormatter.format(value / 100);
}

function formatDate(date) {
  return dateFormatter.format(new Date(`${date}T00:00:00`));
}

function isActivityOverdue(deadline) {
  const deadlineDate = new Date(`${deadline}T23:59:59`);

  return deadlineDate < new Date();
}

export function ActivityItem({ activity }) {
  const {
    title,
    description,
    type,
    rewardInCents,
    progress,
    deadline,
  } = activity;

  const icon = activityIcons[type];

  const numericProgress = Number(progress) || 0;

  const normalizedProgress = Math.min(
    Math.max(numericProgress, 0),
    100
  );

  const isOverdue = isActivityOverdue(deadline);

  return (
    <article
      className="
        grid grid-cols-1 gap-4
        border-b border-white/5 py-5
        last:border-b-0
        lg:grid-cols-[minmax(0,1fr)_90px_120px_100px]
        lg:items-center lg:gap-5
      "
    >
      {/* Informações principais */}
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#07172c]">
          {icon ? (
            <img
              src={icon}
              alt=""
              aria-hidden="true"
              className="h-8 w-8 object-contain"
            />
          ) : (
            <ClipboardList
              size={27}
              aria-hidden="true"
              className="text-blue-400"
            />
          )}
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-white">
            {title}
          </h3>

          <p className="mt-1 truncate text-xs text-slate-400">
            {description}
          </p>
        </div>
      </div>

      {/* Recompensa */}
      <div>
        <p className="text-sm font-medium text-white">
          {formatCurrency(rewardInCents)}
        </p>

        <span className="mt-1 block text-[11px] text-slate-400">
          Recompensa
        </span>
      </div>

      {/* Progresso */}
      <div>
        <p className="mb-2 text-sm font-medium text-white">
          {normalizedProgress}%
        </p>

        <div
          className="h-2 w-full overflow-hidden rounded-full bg-[#122440]"
          role="progressbar"
          aria-label={`Progresso de ${title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={normalizedProgress}
        >
          <div
            className="h-full rounded-full bg-blue-500 transition-all duration-300"
            style={{
              width: `${normalizedProgress}%`,
            }}
          />
        </div>
      </div>

      {/* Prazo */}
      <div className="lg:text-right">
        <span className="block text-xs text-slate-400">
          Entrega até
        </span>

        <time
          dateTime={deadline}
          className={`mt-1 block text-sm font-medium ${
            isOverdue
              ? "text-red-500"
              : "text-slate-200"
          }`}
        >
          {formatDate(deadline)}
        </time>
      </div>
    </article>
  );
}