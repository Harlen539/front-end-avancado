import { auth, signOut } from "@/auth";
import type { Pessoa } from "@/lib/tipos";

export async function sessaoAtual(): Promise<Pessoa | undefined> {
  const sessao = await auth();
  const usuario = sessao?.user;
  if (!usuario?.id || !usuario.papel) return undefined;
  return {
    id: usuario.id,
    nome: usuario.name ?? usuario.email ?? "Pessoa usuária",
    email: usuario.email ?? "",
    papel: usuario.papel,
    empresaSlug: usuario.empresaSlug,
  };
}

export async function encerrarSessao() {
  await signOut({ redirectTo: "/" });
}
