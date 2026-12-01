import { useState } from "react";
import { LoginForm } from "../components/ui/LoginForm";
import { RegisterForm } from "../components/ui/RegisterForm";

const benefits = [
  "Gerencie suas missões em um só lugar",
  "Acompanhe seu progresso e desempenho",
  "Receba recompensas em dinheiro",
];

export function Login() {
  const [isRegistering, setIsRegistering] = useState(false);

  return (
    <main className="grid min-h-screen grid-cols-1 bg-tl-bg text-tl-tx lg:grid-cols-[560px_1fr]">
      <section className="hidden flex-col bg-tl-tx p-14 text-tl-bg lg:flex">
        <header className="flex items-center gap-3 text-2xl font-bold">
          <span className="flex size-10 items-center justify-center rounded-xl bg-tl-bg text-lg text-tl-tx">
            T
          </span>
          Tasklink
        </header>

        <div className="my-auto">
          <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight">
            Complete missões.
            <br />
            Ganhe recompensas.
          </h1>

          <p className="mt-4 max-w-sm text-[15px] opacity-75">
            Acompanhe suas atividades, evolua de nível e saque seus ganhos via PIX.
          </p>

          <ol className="mt-9 space-y-4 text-sm">
            {benefits.map((text, index) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex size-6 items-center justify-center rounded-full border border-tl-bg/50 text-xs">
                  {index + 1}
                </span>
                {text}
              </li>
            ))}
          </ol>
        </div>

        <p className="text-xs opacity-60">
          © 2026 Tasklink. Todos os direitos reservados.
        </p>
      </section>

      <section className="flex items-center justify-center px-8 py-12">
        {isRegistering ? (
          <RegisterForm onGoToLogin={() => setIsRegistering(false)} />
        ) : (
          <LoginForm onGoToRegister={() => setIsRegistering(true)} />
        )}
      </section>
    </main>
  );
}
