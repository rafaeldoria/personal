import type { Text, Translated } from "@/i18n/config";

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
  title: { en: "Senior Backend Engineer", pt: "Desenvolvedor Backend Sênior" },
  /** Title of the home page in the browser and in search results. */
  homeTitle: {
    en: "Rafael Dória | Senior Backend Engineer | PHP & Laravel",
    pt: "Rafael Dória | Desenvolvedor Backend Sênior | PHP e Laravel",
  },
  location: { en: "Belo Horizonte, Brazil", pt: "Belo Horizonte, Brasil" },
  timeZone: "UTC−3",
  description: {
    en: "Senior Backend Engineer in Belo Horizonte, Brazil. Payment integrations, data pipelines and financial software with PHP, Laravel and AWS.",
    pt: "Desenvolvedor Backend Sênior em Belo Horizonte. Integrações de pagamento, pipelines de dados e software financeiro com PHP, Laravel e AWS.",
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
  intro: Translated;
  /** `href` has no locale prefix. */
  focus: { title: Text; topic?: Translated; text: Translated; href: string }[];
} = {
  intro: {
    en: "I build payment integrations and data pipelines with PHP, Laravel and AWS. I’ve led technical delivery for a sales platform and designed ways to retry failed imports without duplicating records.",
    pt: "Desenvolvo integrações de pagamento e pipelines de dados com PHP, Laravel e AWS. Já liderei entregas técnicas em uma plataforma de vendas e projetei formas de reprocessar importações sem duplicar registros.",
  },
  focus: [
    {
      title: "Monetizze",
      topic: { en: "Technical leadership", pt: "Liderança técnica" },
      text: {
        en: "I led technical delivery for the core team of a platform that handled peaks of 1,000 sales per minute.",
        pt: "Liderei as entregas técnicas da equipe responsável pelo núcleo de uma plataforma com picos de 1.000 vendas por minuto.",
      },
      href: "/about#monetizze",
    },
    {
      title: "Logcomex",
      topic: { en: "Data pipelines", pt: "Pipelines de dados" },
      text: {
        en: "I built pipelines that processed about 6,000 trade records a day and made failed imports safe to rerun.",
        pt: "Desenvolvi pipelines que processavam cerca de 6 mil registros de comércio exterior por dia e permitiam reprocessar importações sem duplicar dados.",
      },
      href: "/about#logcomex",
    },
    {
      title: "MaisMei",
      topic: { en: "Financial workflows", pt: "Operações financeiras" },
      text: {
        en: "I designed recurring transactions so that retrying a job wouldn’t post the same entry twice.",
        pt: "Projetei o processamento de recorrências para que uma nova tentativa não duplicasse o lançamento financeiro.",
      },
      href: "/about#maismei",
    },
    {
      title: { en: "AI-assisted development", pt: "Desenvolvimento com IA" },
      text: {
        en: "I set up Claude Code agents to plan changes, run tests and review code. Engineers approve critical decisions.",
        pt: "Configurei agentes no Claude Code para planejar mudanças, executar testes e revisar código. As decisões críticas passam por aprovação humana.",
      },
      href: "/about#maismei",
    },
  ],
};

export const about: { summary: Translated[] } = {
  summary: [
    {
      en: "I started in IT support, where I also built internal tools. In 2017 I moved into software development full time. Since then, I’ve worked on payment routing, hospital scheduling, e-commerce and international trade.",
      pt: "Comecei no suporte de TI, onde também desenvolvia sistemas internos. Em 2017 passei a trabalhar exclusivamente com desenvolvimento. Desde então, trabalhei com roteamento de pagamentos, agendamento hospitalar, e-commerce e comércio exterior.",
    },
    {
      en: "Today I work on financial software for Brazilian microentrepreneurs. One problem I keep coming back to is what happens when a request times out after the system has already saved a transaction.",
      pt: "Hoje desenvolvo software financeiro para microempreendedores. Uma questão recorrente no meu trabalho é o que fazer quando o sistema salva uma transação, mas a resposta não chega a quem fez a solicitação.",
    },
  ],
};
