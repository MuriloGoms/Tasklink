import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { LogOut, Moon, Sun, User, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import * as AuthService from "../../service/authService";

const themeOptions = [
  { value: "light", label: "Claro", icon: Sun },
  { value: "dark", label: "Escuro", icon: Moon },
];

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const { user, setUser } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  const initial = user?.name?.trim()?.[0]?.toUpperCase();

  // Fecha o modal com Esc
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  function handleLogout() {
    AuthService.logout();
    setUser(null);
    setOpen(false);
    navigate("/login", { replace: true });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Abrir menu do usuário"
        aria-haspopup="dialog"
        className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-tl-bd bg-tl-sf font-semibold text-tl-tx transition hover:bg-tl-s2"
      >
        {initial ?? <User size={18} />}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-end bg-black/50 p-4 backdrop-blur-[2px] sm:p-6"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="user-menu-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-tl-bd bg-tl-sf p-5 text-tl-tx shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-tl-tx text-lg font-semibold text-tl-bg">
                  {initial ?? <User size={20} />}
                </div>

                <div className="min-w-0">
                  <h2 id="user-menu-title" className="truncate font-semibold">
                    {user?.name ?? "Usuário"}
                  </h2>

                  <p className="truncate text-sm text-tl-mu">{user?.email}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar"
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-tl-mu transition hover:bg-tl-s2 hover:text-tl-tx"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-tl-mu">
                Aparência
              </p>

              <div className="grid grid-cols-2 gap-2 rounded-xl border border-tl-bd bg-tl-bg p-1">
                {themeOptions.map((option) => {
                  const Icon = option.icon;
                  const selected = theme === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setTheme(option.value)}
                      className={`flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm font-medium transition ${
                        selected
                          ? "bg-tl-tx text-tl-bg"
                          : "text-tl-mu hover:text-tl-tx"
                      }`}
                    >
                      <Icon size={16} />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigate("/profile");
              }}
              className="mt-5 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-tl-tx text-sm font-semibold text-tl-bg transition hover:opacity-90"
            >
              <User size={16} />
              Ver perfil
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-tl-bd text-sm font-medium text-tl-tx transition hover:bg-tl-s2"
            >
              <LogOut size={16} />
              Sair
            </button>
          </div>
        </div>
      )}
    </>
  );
}
