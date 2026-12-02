import Link from "next/link";
import { listarVagasAbertas } from "@/lib/api";

export default async function Home() {
  const vagas = await listarVagasAbertas().catch(() => null);
  const totalVagas = vagas?.length;
  const vagasIniciantes = vagas?.filter((vaga) => vaga.aceitaIniciante).length;

  return (
    <main>
      <section className="hero">
        <div className="conteudo heroConteudo">
          <span className="etiqueta">Tecnologia também é lugar de começo</span>
          <h1>
            Seu próximo passo <span>abre um leque</span> de possibilidades.
          </h1>
          <p>
            Oportunidades de tecnologia com informações claras sobre área,
            senioridade e empresas que recebem quem está começando.
          </p>
          <div className="acoes">
            <Link className="botao botaoPrimario" href="/vagas">
              Explorar oportunidades <span aria-hidden="true">↗</span>
            </Link>
            <Link className="botao botaoSecundario" href="/sobre">
              Conhecer o projeto
            </Link>
          </div>
          <aside className="heroDestaque" aria-label="Oportunidades no Leque de Vagas">
            <div className="heroDestaqueTopo">
              <span className="heroDestaqueIcone" aria-hidden="true">LV</span>
              <span>Seu próximo passo começa aqui</span>
            </div>
            <h2>Encontre caminhos que combinam com o seu momento.</h2>
            <div className="heroMetricas" aria-live="polite">
              {totalVagas !== undefined ? (
                <>
                  <div><strong>{totalVagas}</strong><span>vagas abertas</span></div>
                  <div><strong>{vagasIniciantes}</strong><span>aceitam iniciantes</span></div>
                </>
              ) : (
                <p>Oportunidades de tecnologia, reunidas em um só lugar.</p>
              )}
            </div>
            <div className="heroTraco" aria-hidden="true"><span /><span /><span /><span /></div>
          </aside>
          <div className="heroIndice" aria-hidden="true"><span>01</span> oportunidades com mais contexto</div>
        </div>
      </section>

      <section className="conteudo beneficios" aria-labelledby="titulo-beneficios">
        <div className="cabecalhoSecao">
          <span className="etiqueta">Um mercado mais acessível</span>
          <h2 id="titulo-beneficios">Clareza para buscar. Confiança para começar.</h2>
        </div>
        <div className="gradeBeneficios">
          <article><span>01 / ENCONTRE</span><h3>Busca que faz sentido</h3><p>Combine área, senioridade e modalidade para encontrar oportunidades alinhadas ao que procura.</p></article>
          <article><span>02 / ENTENDA</span><h3>Informação sem surpresa</h3><p>Veja os detalhes da vaga e conheça a empresa antes de decidir o próximo passo.</p></article>
          <article><span>03 / COMECE</span><h3>Espaço para iniciantes</h3><p>Identifique com facilidade as empresas abertas a quem está construindo experiência.</p></article>
        </div>
      </section>

      <section className="faixaComo" aria-labelledby="titulo-como">
        <div className="conteudo faixaComoConteudo">
          <div><span className="etiqueta">Um caminho simples</span><h2 id="titulo-como">Do primeiro filtro ao próximo passo.</h2></div>
          <ol>
            <li><span>01</span><div><strong>Explore</strong><p>Descubra vagas abertas em tecnologia.</p></div></li>
            <li><span>02</span><div><strong>Encontre seu perfil</strong><p>Use os filtros e confira cada oportunidade.</p></div></li>
            <li><span>03</span><div><strong>Candidate-se</strong><p>Crie sua conta e acompanhe pelo painel.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="conteudo chamadaFinal" aria-labelledby="titulo-chamada-final">
        <div><span className="etiqueta">O próximo movimento é seu</span><h2 id="titulo-chamada-final">Tem um lugar para você na tecnologia.</h2></div>
        <Link className="botao botaoPrimario" href="/vagas">Encontrar oportunidades <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
