# 💼 Leque de Vagas — Front-end Avançado

\<p align="center">   \<strong>Conectando talentos às oportunidades do mercado de tecnologia.\</strong> \</p>

\<p align="center">   Projeto acadêmico desenvolvido durante a disciplina de Front-end Avançado, com foco na construção de uma aplicação web para divulgação e gerenciamento de oportunidades profissionais. \</p>

---

## 📌 Sobre o projeto

O **Leque de Vagas** é uma plataforma desenvolvida para aproximar pessoas que estão iniciando sua carreira ou buscando uma transição profissional das oportunidades disponíveis no mercado de tecnologia.

A aplicação permite visualizar vagas, pesquisar oportunidades, criar contas, gerenciar publicações e realizar candidaturas, oferecendo experiências específicas para candidatos e empresas.

O projeto foi desenvolvido utilizando tecnologias modernas do ecossistema React e Next.js, priorizando organização, segurança, usabilidade e boas práticas de desenvolvimento.

## 🚀 Funcionalidades

- **Mural de vagas:** visualização das oportunidades disponíveis.
- **Busca e filtros:** pesquisa de vagas com filtros integrados à URL.
- **Autenticação:** login para candidatos e empresas.
- **Cadastro:** criação de contas para candidatos.
- **Publicação de vagas:** empresas podem cadastrar novas oportunidades.
- **Gerenciamento:** edição e exclusão de vagas publicadas.
- **Candidaturas:** candidatos podem se inscrever e acompanhar suas candidaturas.
- **Painel personalizado:** funcionalidades específicas para cada tipo de usuário.
- **Perfil empresarial:** gerenciamento das informações da empresa.

## 🛠️ Tecnologias utilizadas

| Tecnologia     | Aplicação                              |
| -------------- | -------------------------------------- |
| Next.js        | Framework da aplicação                 |
| React          | Construção da interface                |
| TypeScript     | Tipagem estática                       |
| Tailwind CSS 4 | Estilização                            |
| Auth.js        | Autenticação e gerenciamento de sessão |
| Zod            | Validação de dados                     |
| Server Actions | Operações no servidor                  |
| API REST       | Comunicação e persistência dos dados   |

## 📂 Estrutura do projeto

```text
front-end-avancado/
│
├── projeto/
│   ├── app/             # Rotas e páginas da aplicação
│   ├── components/      # Componentes reutilizáveis
│   ├── lib/             # Serviços, API e configurações
│   ├── public/          # Arquivos estáticos
│   ├── package.json
│   └── README.md        # Documentação do projeto
│
└── README.md
```

## 💻 Como executar o projeto

**Pré-requisitos:**

- Node.js 20.9 ou superior
- npm

**1. Clone o repositório:**

```bash
git clone https://github.com/Harlen539/front-end-avancado.git
```

**2. Entre na pasta do projeto:**

```bash
cd front-end-avancado/projeto
```

**3. Instale as dependências:**

```bash
npm ci
```

**4. Configure as variáveis de ambiente:**

Crie um arquivo `.env.local` dentro da pasta `projeto`:

```env
AUTH_SECRET=sua-chave-secreta
```

**5. Inicie o servidor de desenvolvimento:**

```bash
npm run dev
```

Acesse: `http://localhost:3000`

## 🌐 Acesso ao projeto

- **Aplicação online:** [Leque de Vagas](https://leque-de-vagas.vercel.app/)
- **Repositório:** [GitHub](https://github.com/Harlen539/front-end-avancado)

## 👥 Equipe de desenvolvimento

Projeto desenvolvido colaborativamente por:

- **Harlen Henrick**
- **Bruno Venâncio**
- **Carlos Eduardo**
- **Alyssa Lima**

## 📚 Referências

- [Curso de Introdução ao Next.js](https://aulas.umlequedetecnologia.com.br/cursos/introducao-nextjs)
- [Briefing do projeto](https://aulas.umlequedetecnologia.com.br/material/introducao-nextjs/projeto/brief.html)
- [Documentação da API](https://aulas.umlequedetecnologia.com.br/material/introducao-nextjs/projeto/api.html)

---

\<p align="center">
&#x20; Desenvolvido com dedicação pela equipe Front-end Avançado.
\</p>
