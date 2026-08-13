import { Clock3, CircleCheck, Star } from "lucide-react";

export function MissionTips({ title, tips}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#07172b] p-6">
      <h2 className="mb-6 text-lg font-semibold text-white">{title}</h2>

      <div className="flex flex-col gap-6">
        {tips.map((tip) => {
          const Icon = tip.icon;

          return (
            <div key={tip.title} className="flex items-start gap-4">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tip.background}`}
              >
                <Icon size={22} className={tip.iconColor} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  {tip.title}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {tip.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
