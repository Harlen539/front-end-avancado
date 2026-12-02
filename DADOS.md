# Dados do Leque de Vagas

Os dados do projeto são servidos pela API de equipe do curso, configurada em `projeto/lib/api.ts`. O identificador atual é `front-end-avancado`, correspondente ao nome do repositório em minúsculas. A API mantém conjuntos separados por equipe e inclui os dados de exemplo na primeira leitura.

O cliente HTTP e os tipos ficam em `projeto/lib/api.ts` e `projeto/lib/tipos.ts`. As páginas não acessam Prisma nem banco local. As operações de escrita passam por Server Actions, que verificam sessão, papel e propriedade antes de chamar a API.

Para detalhes sobre os campos, contas de demonstração, configuração local e decisões de sessão, consulte [`projeto/README.md`](projeto/README.md) e o [manual da API](https://aulas.umlequedetecnologia.com.br/material/introducao-nextjs/projeto/api.html).
