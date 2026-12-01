import { Card, ProgressBar, SectionTitle, btnOutline } from "../ui/Surface";

const limits = [
  { label: "Saque diário", used: "R$ 48,78", max: "R$ 100,00", percent: 49 },
  { label: "Saque mensal", used: "R$ 180,40", max: "R$ 500,00", percent: 36 },
];

export function LimitsCard() {
  return (
    <Card>
      <SectionTitle>Meus limites</SectionTitle>

      <div className="space-y-5">
        {limits.map((limit) => (
          <div key={limit.label}>
            <div className="mb-2 flex justify-between text-xs">
              <span>{limit.label}</span>

              <span className="text-tl-mu">
                {limit.used} / {limit.max}
              </span>
            </div>

            <ProgressBar value={limit.percent} label={limit.label} />
          </div>
        ))}
      </div>

      <button type="button" className={`${btnOutline} mt-6 w-full`}>
        Entenda seus limites
      </button>
    </Card>
  );
}
