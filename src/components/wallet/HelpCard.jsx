import { Card, SectionTitle } from "../ui/Surface";
import { Faq } from "../ui/Faq";

const items = [
  { q: "Quanto tempo leva um saque?", a: "Saques via PIX são processados em poucos minutos. Em horários de alta demanda podem levar até 24 horas." },
  { q: "Existe taxa para sacar?", a: "Não. O saque via PIX é gratuito, respeitando os limites diário e mensal da sua conta." },
  { q: "Como funcionam as moedas?", a: "As moedas são ganhas em missões e podem ser convertidas em saldo. 100 moedas equivalem a R$ 0,01." },
  { q: "Como aumentar meus limites?", a: "Seus limites crescem conforme você sobe de nível e completa missões com boa taxa de aprovação." },
];

export function HelpCard() {
  return (
    <Card>
      <SectionTitle>Dúvidas frequentes</SectionTitle>

      <Faq items={items} />
    </Card>
  );
}
