"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { criarPessoa, apagarPessoa } from "@/lib/api";
import { encerrarSessao, sessaoAtual } from "@/lib/sessao";

const credenciais=z.object({email:z.string().email("Digite um e-mail válido."),senha:z.string().min(8,"A senha precisa ter pelo menos 8 caracteres.")});
export type EstadoConta={erro?:string;campos?:Record<string,string>};
export async function entrar(_estado:EstadoConta, form:FormData):Promise<EstadoConta>{
 const dados=credenciais.safeParse({email:form.get("email"),senha:form.get("senha")}); if(!dados.success)return {erro:"Confira os campos informados.",campos:dados.error.flatten().fieldErrors as Record<string,string>};
 try{await signIn("credentials",{...dados.data,redirectTo:"/painel"});}catch(erro){if(erro instanceof AuthError)return {erro:"E-mail ou senha incorretos, ou a API está indisponível."};throw erro;} redirect("/painel");
}
export async function cadastrar(_estado:EstadoConta,form:FormData):Promise<EstadoConta>{
 const dados=z.object({nome:z.string().trim().min(3,"Informe seu nome completo."),...credenciais.shape}).safeParse({nome:form.get("nome"),email:form.get("email"),senha:form.get("senha")});if(!dados.success)return {erro:"Confira os campos informados.",campos:dados.error.flatten().fieldErrors as Record<string,string>};
 try{await criarPessoa(dados.data);}catch{return {erro:"Não foi possível criar a conta. Verifique os dados ou tente novamente."};}
 try{await signIn("credentials",{email:dados.data.email,senha:dados.data.senha,redirectTo:"/painel"});}catch(erro){if(erro instanceof AuthError)return {erro:"A conta foi criada, mas não foi possível iniciar a sessão. Entre com os dados cadastrados."};throw erro;}redirect("/painel");
}
export async function sair(){await encerrarSessao();}
export async function excluirConta(estado:EstadoConta,form:FormData):Promise<EstadoConta>{void estado;void form;const pessoa=await sessaoAtual();if(!pessoa||pessoa.papel!=="candidata")return {erro:"Entre como candidata para apagar a conta."};try{await apagarPessoa(pessoa.id);}catch{return {erro:"Não foi possível apagar sua conta. Tente novamente."};}await encerrarSessao();redirect("/");}
