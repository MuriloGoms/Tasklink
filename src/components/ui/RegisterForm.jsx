import { User, ChartLine, Clipboard, Gift, Mail, Lock,} from "lucide-react";
import YoutubeIcon from "../../assets/youtube_fundo_transparente.png";
import InstagramIcon from "../../assets/instagram_fundo_transparente.png";

export function RegisterForm({onGoToLogin}){
    function handleLogin(event){
        event.preventDefault()

        navigate("/")
    }
    return(
        <div className="w-full max-w-107.5 rounded-xl border border-white/10 bg-white/2.5 p-8">
          <h2 className="text-3xl text-center font-bold text-white">
            Crie sua conta Gratuita 
          </h2>

          <p className="text-sm mt-2 text-gray-400 text-center">
            Digite suas credenciais para criar sua conta
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>

                {/* Name input */}
                <label htmlFor="text" className="mb-2 blcok text-sm font-medium">Nome</label>

                <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-500"/>

                    <input 
                    type="text" 
                    placeholder="Seu nome" 
                    className="w-full rounded-lg border border-white/10 bg-black/20 py-3 pr-4 pl-11 text-white outline-none placeholder:text-gray-500 focus:border-blue-500"/>
                </div>

                {/* Email input */}
              <label htmlFor="email" className="pt-6 mb-2 block text-sm font-medium">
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

              {/* Senha input */}
              <label
                htmlFor="password"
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
                  className="w-full rounded-lg border border-white/10 bg-black/20 py-3 pr-4 pl-11  text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
                />
              </div>

                {/* Confirm Senha input*/}
              <label
                htmlFor="email"
                className="pt-6 mb-2 block text-sm font-medium"
              >
                Confirme sua senha
              </label>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-500" />
                <input
                  type="password"
                  name="password"
                  placeholder="********"
                  className="w-full rounded-lg border border-white/10 bg-black/20 py-3 pr-4 pl-11 mb-5 text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
                />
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
              </div>
            </div>
          </form>
        </div>
    )
}