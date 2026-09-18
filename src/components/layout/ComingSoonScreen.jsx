import { Construction } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "@/components/ui/toast";

export default function ComingSoonScreen() {
  const items = [
    {
      value: "plans",
      trigger: "What subscription plans do you offer?",
      content:
        "We offer three subscription tiers: Starter ($9/month), Professional ($29/month), and Enterprise ($99/month). Each plan includes increasing storage limits, API access, priority support, and team collaboration features.",
    },
    {
      value: "billing",
      trigger: "How does billing work?",
      content:
        "Billing occurs automatically at the start of each billing cycle. We accept all major credit cards, PayPal, and ACH transfers for enterprise customers. You'll receive an invoice via email after each payment.",
    },
    {
      value: "cancel",
      trigger: "How do I cancel my subscription?",
      content:
        "You can cancel your subscription anytime from your account settings. There are no cancellation fees or penalties. Your access will continue until the end of your current billing period.",
    },
  ];
  return (
    <div className="flex min-h-screen items-center justify-center px-4 bg-primary-bg">
      <div className="flex max-w-md flex-col items-center text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
          <Construction className="h-8 w-8 text-blue-600" />
        </div>

        <h1 className="mb-2 text-2xl font-bold text-slate-200">
          Página em desenvolvimento
        </h1>

        <p className="text-sm leading-6 text-gray-500">
          Estamos trabalhando nesta página para trazer uma experiência cada vez
          melhor para você. Em breve ela estará disponível!
        </p>
        <Card className="w-full max-w-sm bg-[#07162b]">
          <CardHeader>
            <CardTitle>Dúvidas frequentes</CardTitle>
            <CardDescription>
              Dúvidas comuns sobre tasks, saques e planos.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion defaultValue={["plans"]}>
              {items.map((item) => (
                <AccordionItem key={item.value} value={item.value}>
                  <AccordionTrigger>{item.trigger}</AccordionTrigger>
                  <AccordionContent>{item.content}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <button
          onClick={() => {
            toast.add({
              title: "Registro feito com sucesso",
              description: "Este é um Toast do Tasklink.",
              type: "info"
            });
          }}>
            mostrar toast
          </button>
      </div>
    </div>
  );
}
