import LogoBlackBg from "../assets/Logo_fundo_transparente.png";
import { ChartLine, Clipboard, Gift, Mail, Lock,} from "lucide-react";
import YoutubeIcon from "../assets/youtube_fundo_transparente.png";
import InstagramIcon from "../assets/instagram_fundo_transparente.png";
import { useNavigate } from "react-router";
import { useState } from "react";
import {LoginForm} from "../components/ui/LoginForm"
import {RegisterForm} from "../components/ui/RegisterForm"

export function Login() {
  const [isRegistering, setIsRegistering] = useState(false);

    const navigate = useNavigate();

    function handleLogin(event){
        event.preventDefault()

        navigate("/")
    }
    //Segunda metade
  return (
    <main className="grid min-h-screen grid-cols-1 bg-linear-to-br from-[#06152d] via-[#020b1d] to-[#010612] lg:grid-cols-[34%_66%] text-white">
      <section className="flex flex-col border-r border-white/5 px-12 py-14">
        <header className="left-0 top-0 flex w-64">
          <img
            src={LogoBlackBg}
            alt="logo"
            className="h-16 w-16 object-contain rounded-xl "
          />
          <h1 className="flex items-center text-2xl font-bold text-white">
            Tasklink
          </h1>
        </header>

        <div className="my-auto ">
          <h2 className="mb-3 text-3xl font-bold text-white">
            Bem-vindo de volta!
          </h2>

          <p className="max-w-sm text-sm leading-6 text-gray-400">
            Faça login para gerenciar suas missões, acompanhar seu progresso e
            ganhar recompensas
          </p>

          <div className="mt-10 space-y-10"> {/* Configuração dos quadrados */}
            <div className="flex items-center gap-4">
              <div className="shrink-0 rounded-lg bg-blue-500/20 p-3">
                <Clipboard className="size-8 text-blue-400" />
              </div>

              <div>
                <h3 className="font-bold text-white">Gerencie suas missões</h3>

                <p className="text-sm text-gray-400">
                  Acompanhe todas as suas atividades em um só lugar.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="shrink-0 rounded-lg bg-green-400/20 p-3">
                <ChartLine className="size-8 text-green-400" />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  Acompanhe seu progresso
                </h3>

                <p className="text-sm text-gray-400">
                  Visualize seu desempenho e alcance novos objetivos.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="shrink-0 rounded-lg bg-yellow-500/20 p-3">
                <Gift className="size-8 text-yellow-400" />
              </div>

              <div>
                <h3 className="font-bold text-white">Ganhe recompensas</h3>

                <p className="text-sm text-gray-400">
                  Complete missões e receba recompensas em dinheiro.
                </p>
              </div>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-500">
          © 2026 Tasklink. Todos os direitos reservados.
        </p>
      </section>

      {/* Segunda metade */}
      <section className="flex items-center justify-center px-8 py-12">
        <div className="w-full max-w-md">
          {isRegistering ? (
            <RegisterForm onGoToLogin={() => setIsRegistering(false)} />
          ) : (
            <LoginForm onGoToRegister={() => setIsRegistering(true)} />
          )}

        </div>
      </section>
    </main>
  );
}
