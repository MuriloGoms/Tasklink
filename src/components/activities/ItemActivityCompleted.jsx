import { Gift, Star, ClipboardList } from "lucide-react";

import TiktokIcon from "../../assets/tiktokIcon.jpg";
import TwitterIcon from "../../assets/TwitterIcon.png";
import YoutubeIcon from "../../assets/youtube_fundo_transparente.png";

const activityIcons = {
  tiktok: TiktokIcon,
  twitter: TwitterIcon,
  youtube: YoutubeIcon,
};

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function formatCurrency(valueInCents) {
  const value = Number(valueInCents) || 0;

  return currencyFormatter.format(value / 100);
}

export function ItemActivityCompleted({ completedActivity }) {
  const { title, description, type, rewardInCents, state } = completedActivity;

  const icon = activityIcons[type];

  function renderIcon() {
    if (icon) {
      return (
        <img
          src={icon}
          alt=""
          aria-hidden="true"
          className="h-8 w-8 object-cover"
        />
      );
    }

    if (type === "rate") {
      return <Star size={27} aria-hidden="true" className="text-yellow-400" />;
    }

    if (type === "task") {
      return <Gift size={27} aria-hidden="true" className="text-purple-400" />;
    }

    return (
      <ClipboardList size={27} aria-hidden="true" className="text-blue-400" />
    );
  }

  return (
    <article
      className="
        grid grid-cols-1 gap-4
        border-b border-white/5 py-2
        last:border-b-0
        lg:grid-cols-[minmax(0,1fr)_100px_100px]
        lg:items-center lg:gap-5
      "
    >
      <div className="flex min-w-0 items-center gap-4">
        <div
          className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl border border-white/10
            bg-[#07172c]
          "
        >
          {renderIcon()}
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-white">{title}</h3>

          <p className="mt-1 truncate text-xs text-slate-400">{description}</p>
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-white">
          {formatCurrency(rewardInCents)}
        </p>

        <span className="mt-1 block text-[11px] text-slate-400">
          Recompensa
        </span>
      </div>

      <div className="lg:text-right">
        <span
          className="
            inline-flex rounded-full
            bg-green-500/10 px-3 py-1
            text-xs font-medium text-green-400"
        >
          {state || "Concluída"}
        </span>
      </div>
    </article>
  );
}
