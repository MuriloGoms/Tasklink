import LogoBlackBg from "../assets/Logo_fundo_transparente.png";
import { ChartLine, Clipboard, Gift, Mail, Lock,} from "lucide-react";
import YoutubeIcon from "../assets/youtube_fundo_transparente.png";
import InstagramIcon from "../assets/instagram_fundo_transparente.png";
import { useNavigate } from "react-router";

export function Login() {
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
        <div className="w-full max-w-107.5 rounded-xl border border-white/10 bg-white/2.5 p-8">
          <h2 className="text-3xl text-center font-bold text-white">
            Entrar na sua conta
          </h2>

          <p className="text-sm mt-2 text-gray-400 text-center">
            Digite suas credenciais para acessar sua conta
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                E-mail
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-500" />

                <input
                  type="email"
                  name="email"
                  placeholder="seu@email.com"
                  className="w-full rounded-lg border border-white/10 bg-black/20 py-3 pr-4 pl-11 text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
                />
              </div>

              <label
                htmlFor="email"
                className="pt-6 mb-2 block text-sm font-medium"
              >
                Senha
              </label>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-500" />
                <input
                  type="password"
                  name="password"
                  placeholder="********"
                  className="w-full rounded-lg border border-white/10 bg-black/20 py-3 pr-4 pl-11 text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
                />
              </div>

              <div className="py-5 flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-400">
                  <input
                    type="checkbox"
                    name="remember"
                    className="size-4 cursor-pointer rounded border border-white/10 bg-black/20 accent-blue-600"
                  />

                  <span>Lembrar-me</span>
                </label>

                <a
                  href="/forgot-password"
                  className="text-sm text-blue-500 transition-colors hover:text-blue-400"
                >
                  Esqueceu sua senha?
                </a>
              </div>

              <button type="submite" className="w-full bg-blue-700 h-10 rounded-lg font-semibold transition-colors hover:bg-blue-500 cursor-pointer">
                Entrar
              </button>

              <div className="mt-6">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-white/10" />

                  <span className="text-sm text-gray-500">ou continue com</span>

                  <div className="h-px flex-1 bg-white/10" />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    className="flex items-center justify-center gap-3 rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5 cursor-pointer"
                  >
                    <img src={YoutubeIcon} alt="" className="h-9 w-9 object-contain"/>
                    Youtube
                  </button>

                  <button
                    type="button"
                    className="flex items-center justify-center gap-3 rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5 cursor-pointer"
                  >
                    <img src={InstagramIcon} alt="" className="h-7 w-7 object-contain" />
                    Instagram
                  </button>
                </div>

                <p className="mt-6 text-center text-sm text-gray-400">
                  Não tem uma conta?{" "}
                  <a
                    href="/cadastro"
                    className="font-medium text-blue-500 transition-colors hover:text-blue-400"
                  >
                    Cadastre-se
                  </a>
                </p>
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
