import { User, ChartLine, Clipboard, Gift, Mail, Lock } from "lucide-react";
import YoutubeIcon from "../../assets/youtube_fundo_transparente.png";
import InstagramIcon from "../../assets/instagram_fundo_transparente.png";

export function RegisterForm({ onGoToLogin }) {
  function handleLogin(event) {
    event.preventDefault();

    navigate("/");
  }
  return (
    <div className="w-full max-w-107.5 rounded-xl border border-white/10 bg-white/2.5 p-8">
      <h2 className="text-3xl text-center font-bold text-white">
        Crie sua conta Gratuita
      </h2>

      <p className="text-sm mt-2 text-gray-400 text-center">
        Digite suas credenciais para criar sua conta
      </p>

      <form onSubmit={handleLogin} className="mt-8">
        <div className="space-y-5">
          {/* Name input */}

          <div className="relative">
            <User className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-gray-500" />

            <input
              type="text"
              name="name"
              required
              placeholder=" "
              className="peer w-full rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-3 text-white outline-none transition duration-300 focus:border-[#38bdf8]"
            />

            <label
              htmlFor="text"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 bg-[#0f172a] px-1 text-sm text-slate-400 transition-all duration-300 peer-focus:top-0 peer-focus:translate-y-[-50%] peer-focus:text-xs peer-focus:text-[#38bdf8] peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:translate-y-[-50%] peer-not-placeholder-shown:text-xs"
            >
              Nome
            </label>
          </div>

          {/* Email input */}

          <div className="relative">
            <Mail className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-gray-500" />

            <input
              type="email"
              name="email"
              required
              placeholder=" "
              className="peer w-full rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-3 text-white outline-none transition duration-300 focus:border-[#38bdf8]"
            />

            <label
              htmlFor="text"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 bg-[#0f172a] px-1 text-sm text-slate-400 transition-all duration-300 peer-focus:top-0 peer-focus:translate-y-[-50%] peer-focus:text-xs peer-focus:text-[#38bdf8] peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:translate-y-[-50%] peer-not-placeholder-shown:text-xs"
            >
              Email
            </label>
          </div>

          {/* Senha input */}
          <div className="relative">
            <Lock className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-gray-500" />

            <input
              type="password"
              name="password"
              required
              placeholder=" "
              className="peer w-full rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-3 text-white outline-none transition duration-300 focus:border-[#38bdf8]"
            />

            <label
              htmlFor="text"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 bg-[#0f172a] px-1 text-sm text-slate-400 transition-all duration-300 peer-focus:top-0 peer-focus:translate-y-[-50%] peer-focus:text-xs peer-focus:text-[#38bdf8] peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:translate-y-[-50%] peer-not-placeholder-shown:text-xs"
            >
              Senha
            </label>
          </div>

          {/* Confirm Senha input*/}

          <div className="relative">
            <Lock className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-gray-500" />

            <input
              type="password"
              name="password"
              required
              placeholder=" "
              className="peer w-full rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-3 text-white outline-none transition duration-300 focus:border-[#38bdf8]"
            />

            <label
              htmlFor="text"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 bg-[#0f172a] px-1 text-sm text-slate-400 transition-all duration-300 peer-focus:top-0 peer-focus:translate-y-[-50%] peer-focus:text-xs peer-focus:text-[#38bdf8] peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:translate-y-[-50%] peer-not-placeholder-shown:text-xs"
            >
              Confirmar senha
            </label>
          </div>

          <button
            type="submite"
            className="w-full bg-blue-700 h-10 rounded-lg font-semibold transition-colors hover:bg-blue-500 cursor-pointer"
          >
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
                <img
                  src={YoutubeIcon}
                  alt=""
                  className="h-9 w-9 object-contain"
                />
                Youtube
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-3 rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5 cursor-pointer"
              >
                <img
                  src={InstagramIcon}
                  alt=""
                  className="h-7 w-7 object-contain"
                />
                Instagram
              </button>
            </div>

            <p className="mt-6 text-center text-sm text-gray-400">
              Já tem uma conta?{" "}
              <button
                type="button"
                onClick={onGoToLogin}
                className="font-semibold text-blue-600 hover:underline"
              >
                Voltar ao login
              </button>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
