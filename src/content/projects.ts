import type { Text, Translated } from "@/i18n/config";

export type ProjectLink = { label: Text; href: string };

/** A technical decision, with the public document that records it when there is one. */
export type ProjectDecision = { text: Translated; source?: { label: Translated; href: string } };

export type Project = {
  /** Anchor on /projects today; URL segment of a future /projects/[slug] page. */
  slug: string;
  name: string;
  /** What the project is, in one sentence. */
  tagline: Translated;
  decisions: ProjectDecision[];
  stack: string[];
  architecture: {
    /** Leave it out when the decisions already explain the architecture. */
    summary?: Translated;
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
    tagline: {
      en: "Personal finance app that tracks accounts and installments and forecasts the balance for a selected period.",
      pt: "App de finanças pessoais que controla contas e parcelas e projeta o saldo de um período escolhido.",
    },
    decisions: [
      {
        text: {
          en: "While testing installments, I noticed that splitting R$100 into three equal rounded payments left one cent unaccounted for. The last installment now absorbs the difference, so the three amounts are R$33.33, R$33.33 and R$33.34.",
          pt: "Ao testar o parcelamento de R$ 100 em três vezes, percebi que faltava um centavo no total. A última parcela passou a receber a diferença. Os valores ficam em R$ 33,33, R$ 33,33 e R$ 33,34.",
        },
        source: {
          label: { en: "Installment rule in the requirements", pt: "Regra de parcelamento nos requisitos" },
          href: "https://github.com/rafaeldoria/financial-manager/blob/main/REQUIREMENTS.md#schedule-setup-and-change-acceptance-scenarios",
        },
      },
      {
        text: {
          en: "The app retries failed reads. If a save times out, it asks the user to check the transaction history before trying again.",
          pt: "O app repete leituras que falham. Se não houver confirmação de um lançamento, orienta o usuário a conferir o histórico antes de tentar de novo.",
        },
        source: {
          label: { en: "Reliability notes for v1.1.0", pt: "Notas de confiabilidade da v1.1.0" },
          href: "https://github.com/rafaeldoria/financial-manager/blob/main/docs/releases/v1.1.0.md#reliability",
        },
      },
    ],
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
        en: "Concurrency tests that run against a real PostgreSQL database",
        pt: "Testes de concorrência executados em um banco PostgreSQL real",
      },
      {
        en: "Automated CI/CD, with PHPUnit, Pint and Larastan before each deploy",
        pt: "CI/CD automatizado, com PHPUnit, Pint e Larastan antes de cada deploy",
      },
      {
        en: "Versioned agent harness that works the same with Claude Code or Codex",
        pt: "Harness de agentes versionado, que funciona igual com Claude Code ou Codex",
      },
      {
        en: "Code review on GitHub with Codex, and my own review and approval of every change",
        pt: "Code review no GitHub com Codex, além da minha revisão e aprovação de cada mudança",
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
    tagline: {
      en: "Short links with click counts and serverless redirects.",
      pt: "Links curtos com contagem de cliques e redirecionamento serverless.",
    },
    decisions: [
      {
        text: {
          en: "The Express API manages links. A separate AWS Lambda function, behind API Gateway, resolves each short code, counts the click and redirects the visitor.",
          pt: "A API Express gerencia os links. Uma função AWS Lambda separada, atrás do API Gateway, resolve o código, registra o clique e redireciona o visitante.",
        },
      },
    ],
    stack: ["Node.js", "TypeScript", "Express", "MongoDB", "AWS Lambda", "API Gateway", "React", "Tailwind CSS", "Jest"],
    architecture: {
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
        en: "Email queue in MongoDB, with locking and retries spaced by exponential backoff",
        pt: "Fila de e-mails no MongoDB, com bloqueio e tentativas espaçadas por backoff exponencial",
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
    tagline: {
      en: "Event invitations that guests can answer without creating an account.",
      pt: "Convites para eventos que os convidados respondem sem criar conta.",
    },
    decisions: [
      {
        text: {
          en: "Guests can update an RSVP without an account. The app stores a hash of the response token and uses a database transaction and row lock when saving a reply.",
          pt: "Convidados podem alterar a confirmação sem criar conta. O app guarda o hash do token de resposta e usa uma transação com bloqueio de linha ao salvar a alteração.",
        },
      },
    ],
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
