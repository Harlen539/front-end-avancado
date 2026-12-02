"use client";

import { useActionState } from "react";
import { enviarCandidatura } from "@/app/vagas/[id]/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { HABILIDADES } from "@/lib/esquemas";
import type { Candidatura, Estado } from "@/lib/tipos";

type Props = {
  tituloDaVaga: string;
  vagaId: string;
  candidaturaSalva?: Candidatura;
  mensagemInicial?: string;
  errosIniciais?: Record<string, string>;
};

export default function FormularioDeCandidatura({
  tituloDaVaga,
  vagaId,
  candidaturaSalva,
  mensagemInicial,
  errosIniciais,
}: Props) {
  const estadoInicial: Estado = {
    ok: Boolean(mensagemInicial),
    erros: errosIniciais ?? {},
    valores: candidaturaSalva
      ? {
          nome: candidaturaSalva.nome,
          email: candidaturaSalva.email,
          habilidades: JSON.stringify(candidaturaSalva.habilidades),
          candidaturaId: candidaturaSalva.id,
        }
      : {},
    mensagem: mensagemInicial,
  };
  const [estado, acao] = useActionState(enviarCandidatura, estadoInicial, `/vagas/${vagaId}`);
  const selecionadas: string[] = JSON.parse(estado.valores.habilidades ?? "[]");
  const formulario = (
    <form action={acao} className="formulario" noValidate>
      <input type="hidden" name="vagaId" value={vagaId} />
      {estado.valores.candidaturaId && (
        <input type="hidden" name="candidaturaId" value={estado.valores.candidaturaId} />
      )}
      {estado.erros.vagaId && <p className="erroCampo" role="alert">{estado.erros.vagaId}</p>}
      {estado.erros.candidaturaId && <p className="erroCampo" role="alert">{estado.erros.candidaturaId}</p>}
      <p>A candidatura será enviada com os dados da sua conta e ficará disponível no seu painel.</p>
      <fieldset className="habilidadesFormulario" aria-describedby={estado.erros.habilidades ? "habilidades-erro" : undefined}>
        <legend>Habilidades</legend>
        <div className="opcoesHabilidades">
          {HABILIDADES.map((habilidade) => (
            <label className="opcaoCheckbox" key={habilidade}>
              <input type="checkbox" name="habilidades" value={habilidade} defaultChecked={selecionadas.includes(habilidade)} />
              {habilidade}
            </label>
          ))}
        </div>
        {estado.erros.habilidades && <p id="habilidades-erro" className="erroCampo" role="alert">{estado.erros.habilidades}</p>}
      </fieldset>
      {estado.mensagem && !estado.ok && <p className="erroCampo" role="alert">{estado.mensagem}</p>}
      <BotaoDeEnviar>Enviar candidatura</BotaoDeEnviar>
    </form>
  );

  if (estado.ok) {
    return (
      <>
        <section className="sucessoCandidatura" role="status">
          <span aria-hidden="true">✓</span>
          <h2>{estado.mensagem}</h2>
          <p>Seu interesse em <strong>{tituloDaVaga}</strong> foi registrado com {selecionadas.length} habilidade{selecionadas.length === 1 ? "" : "s"}.</p>
        </section>
      </>
    );
  }

  return (
    <section className="candidatura" aria-labelledby="titulo-candidatura">
      <div className="cabecalhoSecao">
        <span className="etiqueta">Candidatura</span>
        <h2 id="titulo-candidatura">Mostre seu interesse</h2>
        <p>Preencha seus dados e inclua pelo menos uma habilidade.</p>
      </div>
      {formulario}
    </section>
  );
}
