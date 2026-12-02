export type Vaga = {
  id: string;
  titulo: string;
  empresa: string;
  empresaSlug: string;
  area: string;
  senioridade: string;
  local: string;
  aceitaIniciante: boolean;
  descricao: string;
  publicadaEm: string;
  arquivada?: boolean;
  autorId?: string | null;
};

export type Empresa = {
  slug: string;
  nome: string;
  sobre: string;
  site: string;
};

export type Candidatura = {
  id: string;
  vagaId: string;
  nome: string;
  email: string;
  habilidades: string[];
  pessoaId?: string | null;
  enviadaEm?: string;
  vaga?: { id: string; titulo: string; empresa: string } | null;
};

export type Pessoa = { id: string; nome: string; email: string; papel: "candidata" | "empresa"; empresaSlug?: string | null };

export type Estado = {
  ok: boolean;
  erros: Record<string, string>;
  valores: Record<string, string>;
  mensagem?: string;
};
