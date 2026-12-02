"use client";
import {useActionState} from "react";
import {atualizar} from "./acoes";
import CampoDeFormulario from "@/components/CampoDeFormulario";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import {ESTADO_INICIAL} from "@/lib/formularios";
import type {Vaga,Estado} from "@/lib/tipos";
export default function FormularioEditarVaga({vaga}:{vaga:Vaga}){
 const inicial:Estado={...ESTADO_INICIAL,valores:{titulo:vaga.titulo,empresaSlug:vaga.empresaSlug,area:vaga.area,senioridade:vaga.senioridade,local:vaga.local,descricao:vaga.descricao,aceitaIniciante:vaga.aceitaIniciante?"on":""}};
 const[estado,acao]=useActionState(atualizar,inicial,`/vagas/${vaga.id}/editar`);
 return <form action={acao} className="formulario"><input type="hidden" name="id" value={vaga.id}/><input type="hidden" name="empresaSlug" value={vaga.empresaSlug}/>
 {(["titulo","area","senioridade","local","descricao"] as const).map(nome=><CampoDeFormulario key={nome} nome={nome} rotulo={nome} tipo={nome==="descricao"?"textarea":"text"} estado={estado}/>)}
 <label className="opcaoCheckbox"><input type="checkbox" name="aceitaIniciante" defaultChecked={estado.valores.aceitaIniciante==="on"}/>Aceita iniciante</label>{estado.mensagem&&<p role="alert">{estado.mensagem}</p>}<BotaoDeEnviar>Salvar alterações</BotaoDeEnviar></form>;
}
