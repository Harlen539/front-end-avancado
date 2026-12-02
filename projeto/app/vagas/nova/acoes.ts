"use server";

import { redirect } from "next/navigation";
import { guardarVaga } from "@/lib/api";
import { sessaoAtual } from "@/lib/sessao";
import { EsquemaDaVaga } from "@/lib/esquemas";
import { estadoInvalido, valoresDoFormulario } from "@/lib/formularios";
import { revalidarCatalogo } from "@/lib/revalidar";
import type { Estado } from "@/lib/tipos";

export async function criarVaga(_anterior: Estado, dados: FormData): Promise<Estado> {
  const pessoa = await sessaoAtual();
  if (!pessoa || pessoa.papel !== "empresa" || !pessoa.empresaSlug) return { ok:false, erros:{}, valores:{}, mensagem:"Entre com uma conta de empresa para publicar uma vaga." };
  const resultado = EsquemaDaVaga.safeParse(Object.fromEntries(dados));
  const valores = valoresDoFormulario(dados);
  if (!resultado.success) return estadoInvalido(resultado.error, valores);

  let id: string;
  try {
    if (resultado.data.empresaSlug !== pessoa.empresaSlug) return { ok:false, erros:{empresaSlug:"A vaga precisa pertencer à sua empresa."}, valores };
    const vaga = await guardarVaga({ ...resultado.data, autorId:pessoa.id });
    id = vaga.id;
  } catch {
    return { ok: false, erros: {}, valores, mensagem: "Não foi possível publicar a vaga. Tente novamente." };
  }
  revalidarCatalogo(id, resultado.data.empresaSlug);
  // redirect lança uma exceção de controle; deve ficar fora do try/catch.
  redirect(`/vagas/${id}`);
}
