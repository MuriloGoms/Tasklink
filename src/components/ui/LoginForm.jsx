import { ChartLine, Clipboard, Gift, Mail, Lock } from "lucide-react";
import YoutubeIcon from "../../assets/youtube_fundo_transparente.png";
import InstagramIcon from "../../assets/instagram_fundo_transparente.png";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Toast } from "./Toast";

export function LoginForm({ onGoToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [notification, setNotification] = useState({
    message: "",
    type: "success",
    visible: false,
  });

  const navigate = useNavigate();

  function showNotification(message, type = "success"){
    setNotification({
      message,
      type,
      visible: true,
    });

    setTimeout(() => {
      setNotification((previous) => ({
        ...previous,
        visible: false,
      }));
    }, 3000);
  }
  async function handleLogin(event) {
    event.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:3000/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email, password,
          }),
        }
      );
      const data = await response.json();

      if(!response.ok){
        showNotification(data.message, "error");
        return;
      }

      console.log(data)
      showNotification(data.message, "success")

      setTimeout(() => {
        navigate("/home");
      }, 1000);
      
    }
    catch (error) {
      showNotification("Não foi possível se comunicar com o servidor.", "error");
    }
  }
  return (
    <div className="w-full max-w-107.5 rounded-xl border border-white/10 bg-white/2.5 p-8">
      <Toast 
      message={notification.message}
      type={notification.type}
      visible={notification.visible}
      onClose={() => 
        setNotification((previous) => ({
          ...previous,
          visible: false,
        }))
      }
      />
      <h2 className="text-3xl text-center font-bold text-white">
        Entrar na sua conta
      </h2>

      <p className="text-sm mt-2 text-gray-400 text-center">
        Digite suas credenciais para acessar sua conta
      </p>

      <form onSubmit={handleLogin} className="mt-8 space-y-5">
        <div className="space-y-5">
          <div className="relative">
            <Mail className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-gray-500" />

            <input
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder=" "
              className="peer w-full rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-3 text-white outline-none transition duration-300 focus:border-[#38bdf8]"
            />

            <label
              htmlFor="email"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 bg-[#0f172a] px-1 text-sm text-slate-400 transition-all duration-300 peer-focus:top-0 peer-focus:translate-y-[-50%] peer-focus:text-xs peer-focus:text-[#38bdf8] peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:translate-y-[-50%] peer-not-placeholder-shown:text-xs"
            >
              Email
            </label>
          </div>

          <div className="relative">
            <Lock className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-gray-500" />

            <input
              type="password"
              name="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              placeholder=" "
              className="peer w-full rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-3 text-white outline-none transition duration-300 focus:border-[#38bdf8]"
            />

            <label
              htmlFor="email"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 bg-[#0f172a] px-1 text-sm text-slate-400 transition-all duration-300 peer-focus:top-0 peer-focus:translate-y-[-50%] peer-focus:text-xs peer-focus:text-[#38bdf8] peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:translate-y-[-50%] peer-not-placeholder-shown:text-xs"
            >
              Senha
            </label>
          </div>

          <div className="py-3 flex items-center justify-between">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-400">
              <input
                type="checkbox"
                name="remember"
                className="size-4 cursor-pointer rounded border border-white/10 bg-black/20 accent-blue-600"
              />

              <span>Lembre de mim</span>
            </label>

            <a
              href="/forgot-password"
              className="text-sm text-blue-500 transition-colors hover:text-blue-400 font-semibold"
            >
              Esqueceu sua senha?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 h-10 rounded-lg font-semibold transition-colors hover:bg-blue-500 cursor-pointer"
          >
            Entrar
          </button>

          <div className="mt-3">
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
              Não tem uma conta?{" "}
              <button
                type="button"
                onClick={onGoToRegister}
                className="font-semibold text-blue-500 hover:underline cursor-pointer hover:text-blue-400"
              >
                Fazer cadastro
              </button>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
