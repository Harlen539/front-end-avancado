import { cache } from "react";
import { z } from "zod";
import type { Candidatura, Empresa, Pessoa, Vaga } from "@/lib/tipos";

const base = `${process.env.LEQUE_API_URL ?? "https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe"}/${process.env.LEQUE_EQUIPE ?? "front-end-avancado"}`;

export class ErroApi extends Error {
  constructor(message: string, readonly status = 500, readonly campos: Record<string, string> = {}) { super(message); }
}

async function requisitar<T>(rota: string, init?: RequestInit): Promise<T> {
  const resposta = await fetch(`${base}${rota}`, {
    ...init,
    headers: { "content-type": "application/json", ...init?.headers },
    cache: "no-store",
  });
  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) throw new ErroApi(corpo.erro ?? "A API não conseguiu concluir a operação.", resposta.status, corpo.campos ?? {});
  return corpo as T;
}

const Vagas = z.array(z.object({ id: z.string(), titulo: z.string(), empresa: z.string(), empresaSlug: z.string(), area: z.string(), senioridade: z.string(), local: z.string(), aceitaIniciante: z.boolean(), descricao: z.string(), publicadaEm: z.string(), arquivada: z.boolean().optional(), autorId: z.string().nullable().optional() }));
export const listarVagas = cache(async (): Promise<Vaga[]> => Vagas.parse(await requisitar<unknown>("/vagas")));
export const listarVagasPublicadas = listarVagas;
export async function listarVagasAbertas() { return (await listarVagas()).filter((vaga) => !vaga.arquivada).sort((a,b) => Date.parse(b.publicadaEm)-Date.parse(a.publicadaEm)); }
export async function buscarVaga(id: string): Promise<Vaga | undefined> { try { return await requisitar<Vaga>(`/vagas/${encodeURIComponent(id)}`); } catch (e) { if (e instanceof ErroApi && e.status === 404) return undefined; throw e; } }
export async function guardarVaga(vaga: Omit<Vaga,"id"|"publicadaEm"|"empresa"> & { autorId: string }) { return requisitar<Vaga>("/vagas", { method:"POST", body:JSON.stringify(vaga) }); }
export async function atualizarVaga(id:string, vaga: Partial<Vaga>) { return requisitar<Vaga>(`/vagas/${encodeURIComponent(id)}`, {method:"PUT",body:JSON.stringify(vaga)}); }
export async function definirArquivada(id:string, arquivada:boolean) { return requisitar<Vaga>(`/vagas/${encodeURIComponent(id)}`, {method:"PATCH",body:JSON.stringify({arquivada})}); }
export async function apagarVaga(id:string) { return requisitar<void>(`/vagas/${encodeURIComponent(id)}`,{method:"DELETE"}); }
export async function listarEmpresas(): Promise<Empresa[]> { return requisitar<Empresa[]>("/empresas"); }
export const listarEmpresasPublicadas = listarEmpresas;
export async function buscarEmpresa(slug:string): Promise<Empresa|undefined> { try{return await requisitar<Empresa>(`/empresas/${encodeURIComponent(slug)}`)}catch(e){if(e instanceof ErroApi&&e.status===404)return undefined;throw e;} }
export async function guardarEmpresa(slug:string, empresa:Omit<Empresa,"slug">) { return requisitar<Empresa>(`/empresas/${encodeURIComponent(slug)}`,{method:"PUT",body:JSON.stringify(empresa)}); }
export async function criarPessoa(dados: {nome:string;email:string;senha:string}) { return requisitar<Pessoa>("/pessoas",{method:"POST",body:JSON.stringify({...dados,papel:"candidata"})}); }
export async function entrarApi(email:string,senha:string) { return requisitar<Pessoa>("/sessoes",{method:"POST",body:JSON.stringify({email,senha})}); }
export async function pessoaPorId(id:string) { return requisitar<Pessoa>(`/pessoas/${encodeURIComponent(id)}`); }
export async function apagarPessoa(id:string) { return requisitar<void>(`/pessoas/${encodeURIComponent(id)}`,{method:"DELETE"}); }
export async function candidatar(vagaId:string, pessoa:Pessoa, habilidades:string[]) { return requisitar<Candidatura>(`/vagas/${encodeURIComponent(vagaId)}/candidaturas`,{method:"POST",body:JSON.stringify({nome:pessoa.nome,email:pessoa.email,pessoaId:pessoa.id,habilidades})}); }
export async function listarCandidaturasPessoa(id:string) { return requisitar<Candidatura[]>(`/pessoas/${encodeURIComponent(id)}/candidaturas`); }
export async function listarCandidaturasVaga(id:string) { return requisitar<Candidatura[]>(`/vagas/${encodeURIComponent(id)}/candidaturas`); }
export async function desistirCandidatura(id:string) { return requisitar<void>(`/candidaturas/${encodeURIComponent(id)}`,{method:"DELETE"}); }
export async function contarCatalogo() { return requisitar<{total:number;aceitamIniciante:number}>("/numeros"); }
