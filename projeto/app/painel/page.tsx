import Link from "next/link";
import {redirect} from "next/navigation";
import {sessaoAtual} from "@/lib/sessao";
import {listarVagas,listarCandidaturasPessoa,buscarEmpresa} from "@/lib/api";
import BotoesDaVaga from "@/components/BotoesDaVaga";
import {BotaoDesistir,FormularioExcluirConta} from "@/components/ControlesCandidatura";

export const dynamic="force-dynamic";
export default async function Painel(){
 const pessoa=await sessaoAtual();if(!pessoa)redirect("/entrar");
 if(pessoa.papel==="empresa"){
  const [todas,empresa]=await Promise.all([listarVagas(),pessoa.empresaSlug?buscarEmpresa(pessoa.empresaSlug):undefined]);
  const minhas=todas.filter(v=>v.autorId===pessoa.id&&v.empresaSlug===pessoa.empresaSlug);
  return <main className="conteudo paginaInterna"><h1>Painel de {empresa?.nome??"empresa"}</h1><p>Você está autenticada como {pessoa.email}.</p><Link href="/vagas/nova">Publicar vaga</Link>{pessoa.empresaSlug&&<p><Link href={`/empresas/${pessoa.empresaSlug}/editar`}>Editar perfil da empresa</Link></p>}<h2>Suas vagas</h2>{minhas.length?minhas.map(v=><article key={v.id}><h3>{v.titulo}</h3><p>{v.arquivada?"Arquivada":"Aberta"}</p><Link href={`/vagas/${v.id}/editar`}>Editar</Link><BotoesDaVaga id={v.id} arquivada={!!v.arquivada}/></article>):<p>Você ainda não publicou vagas.</p>}</main>;
 }
 const candidaturas=await listarCandidaturasPessoa(pessoa.id);
 return <main className="conteudo paginaInterna"><h1>Minhas candidaturas</h1><p>Olá, {pessoa.nome}.</p>{candidaturas.length?candidaturas.map(c=><article key={c.id}><h2>{c.vaga?.titulo??"Vaga"}</h2><p>{c.vaga?.empresa}</p><BotaoDesistir id={c.id}/></article>):<p>Você ainda não se candidatou. <Link href="/vagas">Ver vagas</Link></p>}<FormularioExcluirConta/></main>;
}
