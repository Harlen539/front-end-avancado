"use client";
import {useActionState} from "react";
import {desistir} from "@/app/painel/acoes";
import {excluirConta} from "@/app/conta/acoes";

export function BotaoDesistir({id}:{id:string}){const[estado,acao,pendente]=useActionState(desistir,{});return <form action={acao}><input type="hidden" name="id" value={id}/><button disabled={pendente}>{pendente?"Enviando…":"Desistir da candidatura"}</button>{estado.erro&&<p role="alert">{estado.erro}</p>}</form>}
export function FormularioExcluirConta(){const[estado,acao,pendente]=useActionState(excluirConta,{});return <form action={async(form)=>{if(window.confirm("Apagar sua conta e todas as suas candidaturas? Esta ação não pode ser desfeita."))await acao(form)}}><button type="submit" disabled={pendente}>{pendente?"Apagando…":"Apagar minha conta"}</button>{estado.erro&&<p role="alert">{estado.erro}</p>}</form>}
