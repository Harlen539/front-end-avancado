import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BotaoCopiarLink from "@/components/BotaoCopiarLink";
import DescricaoDaVaga from "@/components/DescricaoDaVaga";
import FormularioDeCandidatura from "@/components/FormularioDeCandidatura";
import { buscarVaga, listarCandidaturasVaga } from "@/lib/api";
import { sessaoAtual } from "@/lib/sessao";

function primeiro(valor: string | string[] | undefined) {
  return Array.isArray(valor) ? valor[0] : valor;
}

function formatarDataPublicacao(valor: string) {
  const somenteData = /^\d{4}-\d{2}-\d{2}$/.test(valor);
  const data = new Date(somenteData ? `${valor}T12:00:00Z` : valor);
  if (Number.isNaN(data.getTime())) return "Data não disponível";
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(data);
}

function errosDaConsulta(campos: string) {
  const erros: Record<string, string> = {};
  const lista = new Set(campos.split(","));
  if (lista.has("nome")) erros.nome = "Informe o nome com pelo menos 2 caracteres.";
  if (lista.has("email")) erros.email = "Digite um e-mail completo, incluindo @ e o domínio.";
  if (lista.has("habilidades")) erros.habilidades = "Selecione pelo menos uma habilidade.";
  if (lista.has("vagaId")) erros.vagaId = "Esta vaga não está mais disponível.";
  if (lista.has("formulario")) erros.formulario = "Revise os dados da candidatura.";
  return erros;
}

export async function generateMetadata({
  params,
}: PageProps<"/vagas/[id]">): Promise<Metadata> {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  if (!vaga) {
    return { title: "Vaga não encontrada" };
  }

  return {
    title: vaga.titulo,
    description: `${vaga.titulo} na ${vaga.empresa}. ${vaga.senioridade} · ${vaga.local}.`,
  };
}

async function ConteudoDaVaga({
  id,
  status,
  erros,
}: {
  id: string;
  status?: string;
  erros: Record<string, string>;
}) {
  const vaga = await buscarVaga(id);
  if (!vaga) notFound();

  const [candidaturas, pessoa] = await Promise.all([
    listarCandidaturasVaga(id).catch(() => undefined),
    sessaoAtual(),
  ]);
  if (vaga.arquivada && pessoa?.id !== vaga.autorId) notFound();
  const mensagemInicial = status === "corrigida"
    ? "Candidatura corrigida!"
    : status === "enviada"
      ? "Candidatura enviada!"
      : undefined;

  return (
    <>
      <Link className="linkVoltar" href="/vagas">
        <span aria-hidden="true">←</span> Todas as vagas
      </Link>

      <article>
        <header className="cabecalhoDetalhe">
          <div>
            <span className="etiqueta">{vaga.area}</span>
            <h1>{vaga.titulo}</h1>
            <Link className="empresaDestaque" href={`/empresas/${vaga.empresaSlug}`}>
              {vaga.empresa} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {vaga.aceitaIniciante && (
            <span className="seloIniciante">Aceita iniciante</span>
          )}
        </header>

        <div className="painelDetalhe">
          <dl>
            <div>
              <dt>Senioridade</dt>
              <dd>{vaga.senioridade}</dd>
            </div>
            <div>
              <dt>Modelo</dt>
              <dd>{vaga.local}</dd>
            </div>
            <div>
              <dt>Publicada em</dt>
              <dd>{formatarDataPublicacao(vaga.publicadaEm)}</dd>
            </div>
          </dl>
          <BotaoCopiarLink />
        </div>

        <section className="blocoDescricao" aria-labelledby="titulo-descricao">
          <h2 id="titulo-descricao">Sobre a vaga</h2>
          <DescricaoDaVaga descricao={vaga.descricao} />
        </section>
        {candidaturas && <p>{candidaturas.length} candidatura{candidaturas.length === 1 ? "" : "s"} recebida{candidaturas.length === 1 ? "" : "s"}</p>}
      </article>

      {pessoa?.papel === "candidata" ? <FormularioDeCandidatura
        tituloDaVaga={vaga.titulo}
        vagaId={vaga.id}
        candidaturaSalva={undefined}
        mensagemInicial={mensagemInicial}
        errosIniciais={erros}
      /> : pessoa ? <p>Contas de empresa não podem se candidatar.</p> : <p><Link href="/entrar">Entre</Link> ou <Link href="/cadastro">crie uma conta candidata</Link> para se candidatar.</p>}
    </>
  );
}

export default async function PaginaDaVaga({ params, searchParams }: PageProps<"/vagas/[id]">) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const status = primeiro(query.candidatura);
  const erros = errosDaConsulta(primeiro(query.campos) ?? "");
  if (status === "erro" || status === "indisponível") {
    erros.formulario = "Não foi possível enviar a candidatura. Tente novamente.";
  }

  return (
    <main className="conteudo paginaDetalhe">
    <Suspense>
        <ConteudoDaVaga id={id} status={status} erros={erros} />
      </Suspense>
    </main>
  );
}
