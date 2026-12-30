import type { Translated } from "@/i18n/config";

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  // Set by Vercel at build time.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const site = {
  url: resolveSiteUrl(),
  name: "Rafael Dória",
  title: { en: "Senior Software Engineer", pt: "Engenheiro de Software Sênior" },
  specialty: { en: "Backend Engineering", pt: "Engenharia de Backend" },
  location: { en: "Belo Horizonte, Brazil", pt: "Belo Horizonte, Brasil" },
  description: {
    en: "Senior Software Engineer in Belo Horizonte, Brazil, specialized in backend engineering: scalable systems, event-driven architecture, cloud and AI-assisted engineering.",
    pt: "Engenheiro de Software Sênior em Belo Horizonte, especializado em engenharia de backend: sistemas escaláveis, arquitetura orientada a eventos, cloud e engenharia assistida por IA.",
  },
};

export const links = {
  email: "rafaeldoria.ti@gmail.com",
  linkedin: "https://www.linkedin.com/in/rafael-doria/",
  github: "https://github.com/rafaeldoria",
};

/** Paths have no locale prefix. The components add it. */
export const navigation: { label: Translated; href: string }[] = [
  { label: { en: "Home", pt: "Início" }, href: "/" },
  { label: { en: "About", pt: "Sobre" }, href: "/about" },
  { label: { en: "Skills", pt: "Habilidades" }, href: "/skills" },
  { label: { en: "Projects", pt: "Projetos" }, href: "/projects" },
];

export const home: {
  headline: Translated;
  intro: Translated;
  focus: { title: Translated; text: Translated }[];
} = {
  headline: {
    en: "Backend systems that stay consistent when things fail",
    pt: "Sistemas backend que se mantêm consistentes quando algo falha",
  },
  intro: {
    en: "I'm Rafael, a software engineer focused on scalable backend systems for finance, e-commerce and international trade. I build event-driven services and integrations with PHP, Laravel and AWS, and design AI agent workflows to plan, build and review software.",
    pt: "Sou Rafael, engenheiro de software com foco em sistemas backend escaláveis para finanças, e-commerce e comércio exterior. Desenvolvo serviços orientados a eventos e integrações com PHP, Laravel e AWS, e crio fluxos com agentes de IA para planejar, desenvolver e revisar software.",
  },
  focus: [
    {
      title: { en: "Scalable Systems", pt: "Sistemas escaláveis" },
      text: {
        en: "A sales platform with peaks of 1,000 sales per minute, and asynchronous pipelines that processed about 6,000 international trade records per day.",
        pt: "Uma plataforma de vendas com picos de 1.000 vendas por minuto e pipelines assíncronos que processavam cerca de 6.000 registros de comércio exterior por dia.",
      },
    },
    {
      title: { en: "Backend Architecture", pt: "Arquitetura de backend" },
      text: {
        en: "Transactional outbox, idempotent processing and controlled retries, so a failed job can run again without duplicating data.",
        pt: "Transactional outbox, processamento idempotente e novas tentativas controladas, para que um job que falhou possa rodar de novo sem duplicar dados.",
      },
    },
    {
      title: { en: "Cloud and Messaging", pt: "Cloud e mensageria" },
      text: {
        en: "Services connected through AWS SQS, SNS and RabbitMQ, with structured logs and metrics to trace a failure from one service to the next.",
        pt: "Serviços conectados por AWS SQS, SNS e RabbitMQ, com logs estruturados e métricas para rastrear uma falha de um serviço a outro.",
      },
    },
    {
      title: { en: "AI Engineering", pt: "Engenharia de IA" },
      text: {
        en: "Multi-agent workflows in Claude Code for planning, implementation, testing and review, with human approval for critical decisions.",
        pt: "Fluxos com vários agentes no Claude Code para planejamento, implementação, testes e revisão, com aprovação humana nas decisões críticas.",
      },
    },
  ],
};

export const about: { summary: Translated[] } = {
  summary: [
    {
      en: "I'm a Senior Software Engineer specialized in backend engineering. I work mainly with PHP, Laravel, Yii2, PostgreSQL, MySQL, Redis, AWS SQS and RabbitMQ, on financial and business-critical platforms.",
      pt: "Sou Engenheiro de Software Sênior, especializado em engenharia de backend. Trabalho principalmente com PHP, Laravel, Yii2, PostgreSQL, MySQL, Redis, AWS SQS e RabbitMQ, em plataformas financeiras e críticas para o negócio.",
    },
    {
      en: "I started in IT support and internal systems, moved into payments and healthcare software, then led technical delivery for the core team of a high-volume sales platform before focusing on distributed systems. Today I also design AI-assisted engineering workflows, where agents share domain context and engineers approve the critical decisions.",
      pt: "Comecei com suporte de TI e sistemas internos, passei por software de pagamentos e de saúde e liderei o trabalho técnico da equipe principal de uma plataforma de vendas de alto volume, antes de me dedicar a sistemas distribuídos. Hoje também crio fluxos de engenharia assistidos por IA, em que os agentes compartilham o contexto do domínio e os engenheiros aprovam as decisões críticas.",
    },
  ],
};
