import MenuLink from "@/components/MenuLink";
import Link from "next/link";
import { sessaoAtual } from "@/lib/sessao";
import { sair } from "@/app/conta/acoes";

export default async function Cabecalho() {
  const pessoa=await sessaoAtual();
  return (
    <header className="cabecalho">
      <Link className="marca" href="/" aria-label="Ir para a página inicial">
        <span className="marcaIcone" aria-hidden="true">
          LV
        </span>
        <span>
          <strong>Leque de Vagas</strong>
          <small>Oportunidades para começar</small>
        </span>
      </Link>

      <nav aria-label="Navegação principal">
        <MenuLink href="/">Início</MenuLink>
        <MenuLink href="/vagas">Vagas</MenuLink>
        <MenuLink href="/empresas">Empresas</MenuLink>
        <MenuLink href="/sobre">Sobre</MenuLink>
        {pessoa ? <><Link href="/painel">Painel</Link><form action={sair}><button type="submit">Sair ({pessoa.nome})</button></form></> : <MenuLink href="/entrar">Entrar</MenuLink>}
      </nav>
    </header>
  );
}
