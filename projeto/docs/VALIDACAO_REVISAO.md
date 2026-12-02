# Verificação local da entrega

O resultado abaixo vale para a versão atual do projeto nesta pasta. Os relatórios e capturas de aulas anteriores registram etapas antigas e não descrevem os fluxos atuais da API.

- `npm ci`: passou usando o lockfile versionado.
- `npm run lint`: passou sem erros nem avisos.
- `npm run build`: passou com Next.js 16.4.6 e Auth.js; rotas que dependem da API e da sessão são dinâmicas.
- `npm audit`: zero vulnerabilidades reportadas.
- A rota `/api/auth/providers` respondeu com o provider de credenciais e `/entrar` respondeu HTTP 200 em execução local.
- `.env.local` está ignorado pelo Git e não aparece entre os arquivos versionados.
- Depois do push, `/entrar` e `/cadastro` responderam HTTP 200 na Vercel; `/api/auth/providers` respondeu HTTP 500. O Auth.js não está pronto para autenticar no site publicado.
- A consulta de variáveis da Vercel não foi possível: o CLI deste computador não tem um token válido. Não consegui verificar nem configurar `AUTH_SECRET`; o erro do endpoint precisa ser rechecado depois que a variável for configurada no painel da Vercel.

O build confirma compilação e tipos, mas não comprova login, autorização, CRUD nem persistência no endereço publicado. Esses fluxos devem ser conferidos no link da Vercel depois que a alteração for enviada para `main` e o deploy terminar.
