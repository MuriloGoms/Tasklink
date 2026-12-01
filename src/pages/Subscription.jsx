import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { Page } from "../components/layout/Page";
import { Card, Chip, SectionTitle } from "../components/ui/Surface";
import { Faq } from "../components/ui/Faq";
import { formatReais } from "../components/home/format";

// Preços de exemplo: ajuste quando os planos forem definidos
const plans = [
  { id: "free", name: "Grátis", price: 0, sub: "Para começar", features: ["Até 5 missões por dia", "Saque a partir de R$ 20", "Suporte por e-mail"] },
  { id: "pro", name: "Pro", price: 19.9, sub: "Para quem quer ganhar mais", highlight: true, features: ["Missões ilimitadas", "Saque a partir de R$ 10", "Boost de XP semanal", "Suporte prioritário"] },
  { id: "premium", name: "Premium", price: 39.9, sub: "Para criadores e power users", features: ["Tudo do Pro", "Criação de missões sem taxa", "Saque instantâneo", "Selo exclusivo no ranking"] },
];

const faq = [
  { q: "Posso cancelar a qualquer momento?", a: "Sim. Você mantém o acesso até o fim do período já pago." },
  { q: "Como funciona a cobrança?", a: "A cobrança é recorrente, mensal ou anual, conforme o ciclo escolhido." },
  { q: "Posso trocar de plano depois?", a: "Sim, você pode subir ou descer de plano quando quiser." },
];

export function Subscription() {
  const [annual, setAnnual] = useState(false);

  // Anual = 2 meses grátis (10 de 12)
  const priceOf = (plan) => (annual ? (plan.price * 10) / 12 : plan.price);

  function subscribe(plan) {
    // TODO: integrar com o pagamento
    toast.add({ title: "Em breve", description: `Assinatura do plano ${plan.name} ainda não está disponível.`, type: "info" });
  }

  return (
    <Page
      title="Assinatura"
      subtitle="Escolha o plano ideal para aumentar seus ganhos."
      actions={
        <>
          <Chip active={!annual} onClick={() => setAnnual(false)}>Mensal</Chip>
          <Chip active={annual} onClick={() => setAnnual(true)}>Anual · 2 meses grátis</Chip>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {plans.map((plan) => {
          const hl = plan.highlight;
          const current = plan.id === "free";

          return (
            <section
              key={plan.id}
              className={`flex flex-col gap-1.5 rounded-3xl border p-7 ${
                hl ? "border-tl-tx bg-tl-tx text-tl-bg" : "border-tl-bd bg-tl-sf"
              }`}
            >
              <h2 className="text-base font-semibold">{plan.name}</h2>

              <p className={`text-xs ${hl ? "opacity-70" : "text-tl-mu"}`}>{plan.sub}</p>

              <p className="my-3 text-4xl font-bold tracking-tight">
                {formatReais(priceOf(plan))}
                <span className="text-sm font-medium opacity-70">/mês</span>
              </p>

              <ul className="flex-1">
                {plan.features.map((f) => (
                  <li key={f} className={`border-t py-2 text-sm ${hl ? "border-tl-bg/30" : "border-tl-bd"}`}>
                    ✓ {f}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                disabled={current}
                onClick={() => subscribe(plan)}
                className={`mt-4 h-11 cursor-pointer rounded-xl text-sm font-semibold transition active:scale-95 disabled:cursor-default ${
                  hl
                    ? "bg-tl-bg text-tl-tx hover:opacity-90"
                    : "border border-tl-bd hover:bg-tl-s2 disabled:opacity-60"
                }`}
              >
                {current ? "Plano atual" : `Assinar ${plan.name}`}
              </button>
            </section>
          );
        })}
      </div>

      <Card className="mt-6">
        <SectionTitle>Dúvidas frequentes</SectionTitle>

        <Faq items={faq} />
      </Card>
    </Page>
  );
}
