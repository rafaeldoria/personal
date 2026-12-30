import type { Text, Translated } from "@/i18n/config";

export type ProjectLink = { label: Text; href: string };

export type Project = {
  /** Anchor on /projects today; URL segment of a future /projects/[slug] page. */
  slug: string;
  name: string;
  tagline: Translated;
  description: Translated;
  stack: string[];
  architecture: {
    summary: Translated;
    /** Request paths. Each one lists its steps in order. */
    flows: { label: Translated; steps: { name: Text; detail: Text }[] }[];
  };
  features: Translated[];
  /** The first link is shown as the main one. */
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "financial-manager",
    name: "Financial Manager",
    tagline: { en: "Personal finance app, in production", pt: "App de finanças pessoais, em produção" },
    description: {
      en: "Tracks accounts, income and expenses, and forecasts the balance for a selected period. It covers transfers, credit cards, recurring entries and installments.",
      pt: "Controla contas, receitas e despesas e projeta o saldo para um período escolhido. Inclui transferências, cartões de crédito, lançamentos recorrentes e parcelamentos.",
    },
    stack: ["PHP", "Laravel", "React", "JavaScript", "PostgreSQL", "Tailwind CSS", "Docker", "Fly.io", "Vercel"],
    architecture: {
      summary: {
        en: "Modular monolith in Laravel, split into Identity, Accounts, Entries and Reporting. The React app and the API share one origin and use Sanctum session cookies.",
        pt: "Monólito modular em Laravel, dividido em Identity, Accounts, Entries e Reporting. O app React e a API compartilham a mesma origem e usam cookies de sessão do Sanctum.",
      },
      flows: [
        {
          label: { en: "Web app", pt: "Aplicação web" },
          steps: [
            { name: { en: "React SPA", pt: "SPA React" }, detail: "Vercel" },
            { name: { en: "Laravel API", pt: "API Laravel" }, detail: "Fly.io" },
            { name: "PostgreSQL", detail: { en: "Data and sessions", pt: "Dados e sessões" } },
          ],
        },
      ],
    },
    features: [
      {
        en: "Queries scoped to the signed-in user, with ownership checks on every account, entry and category",
        pt: "Consultas restritas ao usuário autenticado, com verificação de propriedade em cada conta, lançamento e categoria",
      },
      {
        en: "Concurrency tests that run against a real PostgreSQL database",
        pt: "Testes de concorrência executados em um banco PostgreSQL real",
      },
      {
        en: "CI with PHPUnit, Pint and Larastan before each deploy",
        pt: "CI com PHPUnit, Pint e Larastan antes de cada deploy",
      },
      {
        en: "AI agent harness versioned with the docs: shared instructions and reviewer agents for Claude Code and Codex",
        pt: "Harness de agentes de IA versionado com a documentação: instruções compartilhadas e agentes revisores para Claude Code e Codex",
      },
    ],
    links: [
      { label: { en: "Live app", pt: "Ver aplicação" }, href: "https://fm.it-rod.com" },
      { label: { en: "Docs", pt: "Documentação" }, href: "https://github.com/rafaeldoria/financial-manager" },
      { label: "Backend", href: "https://github.com/rafaeldoria/financial-manager-backend" },
      { label: "Frontend", href: "https://github.com/rafaeldoria/financial-manager-frontend" },
    ],
  },
  {
    slug: "url-shortener",
    name: "URL Shortener",
    tagline: { en: "Short links with serverless redirects", pt: "Links curtos com redirecionamento serverless" },
    description: {
      en: "Registered users create, edit and track short links. Redirects run on a serverless function, separate from the API.",
      pt: "Usuários cadastrados criam, editam e acompanham links curtos. Os redirecionamentos rodam em uma função serverless, separada da API.",
    },
    stack: ["Node.js", "TypeScript", "Express", "MongoDB", "AWS Lambda", "React", "Tailwind CSS", "Jest"],
    architecture: {
      summary: {
        en: "An Express API organized by module handles accounts and links. A separate AWS Lambda function resolves each short code, counts the click and redirects.",
        pt: "Uma API Express organizada por módulos cuida das contas e dos links. Uma função AWS Lambda separada localiza cada código curto, conta o clique e redireciona.",
      },
      flows: [
        {
          label: { en: "Manage links", pt: "Gerenciar links" },
          steps: [
            { name: { en: "React SPA", pt: "SPA React" }, detail: "Vercel" },
            { name: { en: "Express API", pt: "API Express" }, detail: "Fly.io" },
            { name: "MongoDB", detail: { en: "Links and email jobs", pt: "Links e fila de e-mails" } },
          ],
        },
        {
          label: { en: "Open a short link", pt: "Abrir um link curto" },
          steps: [
            { name: "API Gateway", detail: { en: "Short domain", pt: "Domínio curto" } },
            { name: "AWS Lambda", detail: { en: "302 redirect", pt: "Redirecionamento 302" } },
            { name: "MongoDB", detail: { en: "Lookup and click count", pt: "Consulta e contagem de cliques" } },
          ],
        },
      ],
    },
    features: [
      {
        en: "JWT authentication with email verification",
        pt: "Autenticação JWT com verificação de e-mail",
      },
      {
        en: "Email queue stored in MongoDB, with locking, retries and exponential backoff",
        pt: "Fila de e-mails no MongoDB, com bloqueio, novas tentativas e backoff exponencial",
      },
      {
        en: "Destination checks that reject private and local network addresses",
        pt: "Validação de destino que rejeita endereços de redes privadas e locais",
      },
      {
        en: "Rate limiting, security headers and per-user link limits",
        pt: "Rate limiting, cabeçalhos de segurança e limite de links por usuário",
      },
    ],
    links: [
      { label: { en: "Live app", pt: "Ver aplicação" }, href: "https://urlshortener.it-rod.com" },
      { label: "Backend", href: "https://github.com/rafaeldoria/shortener-back" },
      { label: "Frontend", href: "https://github.com/rafaeldoria/shortener-front" },
    ],
  },
  {
    slug: "invite-app",
    name: "Invite App",
    tagline: { en: "Event invitations and RSVPs, in production", pt: "Convites e confirmações de presença, em produção" },
    description: {
      en: "Organizers create events, share invitation links and follow the guest list. Guests reply without creating an account.",
      pt: "Organizadores criam eventos, compartilham links de convite e acompanham a lista de convidados. Os convidados respondem sem criar conta.",
    },
    stack: ["PHP", "Laravel", "Inertia.js", "React", "TypeScript", "PostgreSQL", "Tailwind CSS", "Docker", "Railway"],
    architecture: {
      summary: {
        en: "Laravel monolith with a React interface served through Inertia. Business operations live in action classes, and policies control access to each event.",
        pt: "Monólito Laravel com interface React servida pelo Inertia. As operações de negócio ficam em classes de ação, e policies controlam o acesso a cada evento.",
      },
      flows: [
        {
          label: { en: "Web app", pt: "Aplicação web" },
          steps: [
            { name: { en: "React pages", pt: "Páginas React" }, detail: "Inertia.js" },
            { name: "Laravel", detail: "Railway" },
            { name: "PostgreSQL", detail: { en: "Events and guests", pt: "Eventos e convidados" } },
          ],
        },
      ],
    },
    features: [
      {
        en: "RSVP links with hashed response tokens, so guests can update a reply without an account",
        pt: "Links de confirmação com tokens de resposta em hash, para que o convidado altere a resposta sem ter conta",
      },
      {
        en: "Row locks and transactions around each RSVP",
        pt: "Bloqueio de linha e transação em cada confirmação de presença",
      },
      {
        en: "English and Brazilian Portuguese interface",
        pt: "Interface em inglês e português do Brasil",
      },
      {
        en: "Content Security Policy, rate limits and feature tests in CI",
        pt: "Content Security Policy, rate limiting e testes de funcionalidade no CI",
      },
    ],
    links: [
      { label: { en: "Live app", pt: "Ver aplicação" }, href: "https://invite.it-rod.com" },
      { label: { en: "Repository", pt: "Repositório" }, href: "https://github.com/rafaeldoria/invite-app" },
    ],
  },
];
