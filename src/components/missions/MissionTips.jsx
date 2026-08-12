import { Clock3, CircleCheck, Star } from "lucide-react";

export function MissionTips() {
  const tips = [
    {
      icon: Clock3,
      iconColor: "text-blue-500",
      background: "bg-blue-500/10",
      title: "Fique atento aos prazos",
      description:
        "Complete as missões dentro do prazo para garantir sua recompensa.",
    },

    {
      icon: CircleCheck,
      iconColor: "text-green-500",
      background: "bg-green-500/10",
      title: "Leia as instruções",
      description:
        "Leia atentamente os requisitos de cada missão para cumprir corretamente.",
    },

    {
      icon: Star,
      iconColor: "text-yellow-400",
      background: "bg-yellow-500/10",
      title: "Seja consistente",
      description: "Complete missões regularmente e aumente seus ganhos!",
    },
  ];

  return (
    <div className="rounded-xl border border-slate-800 bg-[#071827] p-6">
      <h2 className="mb-6 text-lg font-semibold text-white">Dicas</h2>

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
