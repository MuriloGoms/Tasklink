import { UserMenu } from "./UserMenu";

// Mantido para o Header das outras telas: agora é só o círculo do usuário com o modal
export function ProfilePreview() {
  return (
    <div className="flex items-center px-3">
      <UserMenu />
    </div>
  );
}
