import { Card, SectionTitle } from "../ui/Surface";

export function MissionTips({ title, tips = [] }) {
  return (
    <Card>
      <SectionTitle>{title}</SectionTitle>

      <ul>
        {tips.map((tip) => {
          const Icon = tip.icon;

          return (
            <li
              key={tip.title}
              className="flex items-start gap-3.5 border-t border-tl-bd py-3.5 first:border-t-0 first:pt-0 last:pb-0"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-tl-bd">
                {Icon && <Icon size={17} />}
              </span>

              <div>
                <h3 className="text-sm font-semibold">{tip.title}</h3>

                <p className="mt-1 text-xs leading-relaxed text-tl-mu">
                  {tip.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
