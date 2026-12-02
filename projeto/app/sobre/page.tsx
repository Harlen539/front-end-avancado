import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça o propósito do Leque de Vagas.",
};

export default function Sobre() {
  return (
    <main className="conteudo paginaSobre">
      <section className="sobreAbertura">
        <span className="etiqueta">Sobre o Leque</span>
        <h1>O começo da carreira merece <em>mais caminhos.</em></h1>
        <p>Encontrar a primeira oportunidade em tecnologia pode ser confuso. O Leque organiza as informações que ajudam você a decidir com mais clareza.</p>
        <Link className="botao botaoPrimario" href="/vagas">Explorar oportunidades <span aria-hidden="true">↗</span></Link>
        <div className="sobreSelo" aria-hidden="true"><span>LV</span><small>TECNOLOGIA<br/>PARA COMEÇAR</small></div>
      </section>
      <section className="sobreManifesto" aria-labelledby="titulo-proposito">
        <span className="etiqueta">Nosso propósito</span>
        <div><h2 id="titulo-proposito">Mais transparência na busca. Mais espaço para novos talentos.</h2>
          <p>O Leque de Vagas ajuda pessoas em transição de carreira a encontrar oportunidades de tecnologia compatíveis com o momento em que estão. A proposta é deixar claros a área, a senioridade, o modelo de trabalho e, principalmente, se a empresa aceita quem ainda está começando.</p>
        </div>
      </section>
      <section className="sobrePilares" aria-label="O que você encontra no Leque de Vagas">
        <article><span>01</span><h3>Contexto</h3><p>Informações essenciais ficam visíveis para você avaliar a vaga.</p></article>
        <article><span>02</span><h3>Descoberta</h3><p>Filtros por área e senioridade ajudam a encontrar possibilidades.</p></article>
        <article><span>03</span><h3>Começo</h3><p>O selo de iniciante destaca oportunidades que recebem quem está começando.</p></article>
      </section>
    </main>
  );
}
