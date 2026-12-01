import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "@/components/ui/toast";
import { useAuth } from "../../context/AuthContext.jsx";
import { Field, btnOutline, btnPrimary, inputClass } from "./Surface";

export function LoginForm({ onGoToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();

    setLoading(true);

    // Uma única chamada de login (antes ela era feita duas vezes)
    const loginPromise = login(email, password);

    toast.promise(loginPromise, {
      loading: "Autenticando...",
      success: (data) => data.message,
      error: (error) =>
        error instanceof TypeError
          ? "Não foi possível se comunicar com o servidor!"
          : error.message,
    });

    try {
      await loginPromise;

      setTimeout(() => navigate("/home"), 1000);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-105">
      <h2 className="text-3xl font-semibold tracking-tight">Entrar na sua conta</h2>

      <p className="mt-2 text-sm text-tl-mu">
        Digite suas credenciais para acessar sua conta
      </p>

      <form onSubmit={handleLogin} className="mt-8 space-y-4">
        <Field label="Email" htmlFor="login-email">
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </Field>

        <Field label="Senha" htmlFor="login-password">
          <input
            id="login-password"
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
          />
        </Field>

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-tl-mu">
            <input type="checkbox" name="remember" className="size-4 cursor-pointer accent-current" />
            Lembre de mim
          </label>

          <a href="/forgot-password" className="font-semibold text-tl-tx hover:underline">
            Esqueceu sua senha?
          </a>
        </div>

        <button type="submit" disabled={loading} className={`${btnPrimary} h-11 w-full`}>
          Entrar
        </button>

        <p className="pt-1 text-center text-xs text-tl-mu">ou continue com</p>

        <div className="grid grid-cols-2 gap-3">
          <button type="button" className={`${btnOutline} h-11`}>YouTube</button>
          <button type="button" className={`${btnOutline} h-11`}>Instagram</button>
        </div>

        <p className="text-center text-sm text-tl-mu">
          Não tem uma conta?{" "}
          <button
            type="button"
            onClick={onGoToRegister}
            className="cursor-pointer font-semibold text-tl-tx hover:underline"
          >
            Fazer cadastro
          </button>
        </p>
      </form>
    </div>
  );
}
