import { useState } from "react";
import { toast } from "@/components/ui/toast";
import * as UserService from "../../service/userService.js";
import { Field, btnPrimary, inputClass } from "./Surface";

export function RegisterForm({ onGoToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(event) {
    event.preventDefault();

    if (password !== confirmPassword) {
      toast.add({ description: "As senhas não são iguais.", type: "warning" });
      return;
    }

    setLoading(true);

    const registerPromise = UserService.register(name, email, password, confirmPassword);

    toast.promise(registerPromise, {
      loading: "Efetuando cadastro...",
      success: (data) => data.message,
      error: (error) =>
        error instanceof TypeError
          ? "Não foi possível se comunicar com o servidor."
          : error.message,
    });

    try {
      await registerPromise;

      setTimeout(onGoToLogin, 1000);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  const fields = [
    { id: "reg-name", label: "Nome", type: "text", value: name, set: setName },
    { id: "reg-email", label: "Email", type: "email", value: email, set: setEmail },
    { id: "reg-password", label: "Senha", type: "password", value: password, set: setPassword },
    { id: "reg-confirm", label: "Confirmar senha", type: "password", value: confirmPassword, set: setConfirmPassword },
  ];

  return (
    <div className="w-full max-w-105">
      <h2 className="text-3xl font-semibold tracking-tight">Crie sua conta gratuita</h2>

      <p className="mt-2 text-sm text-tl-mu">Digite seus dados para começar</p>

      <form onSubmit={handleRegister} className="mt-8 space-y-4">
        {fields.map((f) => (
          <Field key={f.id} label={f.label} htmlFor={f.id}>
            <input
              id={f.id}
              type={f.type}
              required
              value={f.value}
              onChange={(event) => f.set(event.target.value)}
              className={inputClass}
            />
          </Field>
        ))}

        <button type="submit" disabled={loading} className={`${btnPrimary} mt-2 h-11 w-full`}>
          Criar conta
        </button>

        <p className="text-center text-sm text-tl-mu">
          Já tem uma conta?{" "}
          <button
            type="button"
            onClick={onGoToLogin}
            className="cursor-pointer font-semibold text-tl-tx hover:underline"
          >
            Voltar ao login
          </button>
        </p>
      </form>
    </div>
  );
}
