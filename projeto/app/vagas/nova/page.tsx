import type { Metadata } from "next";
import Link from "next/link";
import { listarEmpresas } from "@/lib/api";
import FormularioDeVaga from "./formulario";
import {sessaoAtual} from "@/lib/sessao";
import {redirect} from "next/navigation";

export const metadata: Metadata = { title: "Publicar vaga", description: "Cadastre uma oportunidade no Leque de Vagas." };

export default async function NovaVaga() {
  const pessoa=await sessaoAtual();if(!pessoa)redirect("/entrar");if(pessoa.papel!=="empresa"||!pessoa.empresaSlug)redirect("/painel");
  const empresas = (await listarEmpresas()).filter(e=>e.slug===pessoa.empresaSlug);
  return (
    <main className="conteudo paginaInterna paginaFormulario">
      <Link className="linkVoltar" href="/vagas">← Todas as vagas</Link>
      <span className="etiqueta">Nova oportunidade</span>
      <h1>Publique uma vaga.</h1>
      <FormularioDeVaga empresas={empresas} />
    </main>
  );
}
