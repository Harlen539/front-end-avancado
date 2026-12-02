"use client";
import { useActionState } from "react";
import type { EstadoConta } from "./acoes";
export default function FormularioConta({acao, cadastro=false}:{acao:(estado:EstadoConta,form:FormData)=>Promise<EstadoConta>;cadastro?:boolean}){
 const [estado,formAction,pendente]=useActionState(acao,{});
 return <form action={formAction} className="formularioConta">
 {cadastro&&<label>Nome completo<input name="nome" autoComplete="name" required minLength={3}/></label>}
 <label>E-mail<input name="email" type="email" autoComplete="email" required aria-invalid={Boolean(estado.campos?.email)}/>{estado.campos?.email&&<small role="alert">{estado.campos.email}</small>}</label>
 <label>Senha<input name="senha" type="password" autoComplete={cadastro?"new-password":"current-password"} required minLength={8}/>{estado.campos?.senha&&<small role="alert">{estado.campos.senha}</small>}</label>
 {estado.erro&&<p role="alert">{estado.erro}</p>}<button disabled={pendente}>{pendente?"Aguarde…":cadastro?"Criar conta candidata":"Entrar"}</button></form>
}
