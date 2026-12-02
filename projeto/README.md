# Leque de Vagas

Mural de oportunidades de tecnologia para quem está começando ou migrando de carreira. O catálogo, as contas, as vagas publicadas e as candidaturas ficam na API do curso. A interface usa Next.js App Router, TypeScript, Tailwind CSS 4 e Server Actions.

## API e equipe

O identificador compartilhado é `front-end-avancado`, igual ao repositório da equipe no GitHub. A aplicação usa o conjunto de dados isolado da equipe na API do Leque de Vagas; a primeira leitura cria esse conjunto a partir dos exemplos do curso. Todas as pessoas da equipe precisam usar o mesmo identificador.

Contas de demonstração para a correção:

| Papel | E-mail | Senha | Empresa |
| --- | --- | --- | --- |
| Empresa | ana@exemplo.com | leque1234 | Aurora Tech |
| Empresa | bruno@exemplo.com | leque1234 | Nuvem Rosa |
| Candidata | carla@exemplo.com | leque1234 | — |

O cadastro do site cria somente candidatas. A API de sala é compartilhada por identificador de equipe e não deve receber senhas usadas fora do projeto.

## Frentes

O curso propõe quatro frentes: vaga; empresa; pessoa e candidatura; busca e números. A equipe tem quatro integrantes registrados: Harlen Henrick, Bruno Venâncio, Carlos Eduardo e Alyssa Lima. No histórico que recebemos, Harlen tem commits principalmente na vaga e nos dados; Bruno, na empresa e em candidaturas; Alyssa, nos filtros e no mural. Não encontrei commits de Carlos nos arquivos do projeto. Essa leitura do Git não substitui a divisão que a equipe combinou em aula: confirmem a frente de cada pessoa e registrem aqui a combinação real antes da entrega. Cada integrante deve commitar a própria frente com sua conta GitHub.

## Rodar localmente

Requisitos: Node.js 20.9 ou superior e npm.

```bash
cd projeto
npm ci
npm run dev
```

Crie `projeto/.env.local` com uma chave aleatória local:

```env
AUTH_SECRET=gere-uma-chave-aleatoria-com-pelo-menos-32-bytes
```

O arquivo `.env.local` é ignorado pelo Git. Cadastre um `AUTH_SECRET` diferente e secreto nas variáveis da Vercel para produção. A aplicação lê e grava dados na API de equipe configurada em `lib/api.ts`.

## Rotas principais

| Rota | Uso |
| --- | --- |
| `/vagas` | Mural com busca e filtros guardados na URL |
| `/vagas/[id]` | Detalhe e candidatura para pessoa autenticada como candidata |
| `/entrar` | Login de candidata ou empresa |
| `/cadastro` | Criação de conta candidata |
| `/painel` | Vagas da empresa ou candidaturas da candidata |
| `/vagas/nova` | Publicação de vaga por empresa autenticada |
| `/vagas/[id]/editar` | Edição da vaga pela empresa autora |
| `/empresas/[slug]/editar` | Edição do perfil pela empresa correspondente |

## Decisões e regras

- A API é a fonte única dos dados. `lib/api.ts` concentra chamadas HTTP e erros retornados; nenhuma página acessa banco diretamente.
- O Auth.js usa o Credentials Provider para conferir e-mail e senha na API e mantém a sessão JWT assinada com `AUTH_SECRET`. A senha não é salva no cookie nem no projeto.
- Cada Server Action confere sessão e papel antes de gravar. Para atualizar ou apagar uma vaga, também compara `autorId` e `empresaSlug` com a conta autenticada. A validação na interface ajuda a pessoa, mas a ação repete a regra porque pode ser chamada diretamente.
- A candidata envia a candidatura com o próprio id. A ação verifica o papel e se a vaga segue aberta. A desistência confirma que a candidatura retornada pela API pertence à pessoa da sessão.
- O perfil da empresa só pode ser salvo pela conta associada ao mesmo `empresaSlug`; o slug não é alterável no formulário.
- O mural remove vagas arquivadas e ordena as demais pela data de publicação mais recente. Os filtros continuam nos parâmetros da URL para que uma busca possa ser compartilhada.
- A exclusão de vaga pede confirmação no navegador e a resposta da API volta como mensagem no formulário. Erros de validação da vaga são conferidos com Zod na Server Action.

## Publicação atual

Depois do push para `main`, `/entrar` e `/cadastro` abriram na Vercel, mas `/api/auth/providers` respondeu HTTP 500. O CLI da Vercel neste computador não tem um token válido, então não consegui conferir nem definir `AUTH_SECRET` no ambiente de produção. Configure essa variável no painel da Vercel e repita o fluxo de login antes de considerar a entrega funcionando no link.

## Verificação antes da entrega

```bash
npm run lint
npm run build
```

Na Vercel, configure `AUTH_SECRET` antes do deploy. A cada push na branch `main`, a integração do projeto deve publicar uma nova versão. Confira no endereço publicado os fluxos de visitante, candidata e empresa e tente alterar o id enviado pelo formulário.

## Limites conhecidos

- O histórico de commits existente não informa qual frente foi combinada para cada integrante; a equipe deve registrar essa associação com suas próprias palavras antes de entregar.
- A autenticação depende de `AUTH_SECRET` estar configurado na Vercel. Sem essa variável, login e cadastro não conseguem criar uma sessão.
- Os dados da API pertencem ao identificador `front-end-avancado`; não use o endpoint de exemplo para gravações.
