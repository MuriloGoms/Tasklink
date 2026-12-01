import { UserMenu } from "../dashboard/UserMenu";

// Estrutura padrão das telas: título, ações e o círculo do usuário
export function Page({ title, subtitle, actions, children }) {
  return (
    <div className="min-h-screen bg-tl-bg px-6 py-8 text-tl-tx lg:px-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>

          {subtitle && <p className="mt-1.5 text-sm text-tl-mu">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-3">
          {actions}
          <UserMenu />
        </div>
      </header>

      <div className="mt-7">{children}</div>
    </div>
  );
}
