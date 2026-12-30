import type { Translated } from "@/i18n/config";

/** Headings, labels and buttons. */
export const ui = {
  skipToContent: { en: "Skip to content", pt: "Pular para o conteúdo" },
  mainNavigation: { en: "Main", pt: "Principal" },
  language: { en: "Language", pt: "Idioma" },
  opensInNewTab: { en: "(opens in a new tab)", pt: "(abre em uma nova aba)" },
  designInspiredBy: { en: "Design inspired by", pt: "Design inspirado no" },

  contactNav: { en: "Contact", pt: "Contato" },
  contactTitle: { en: "Get in touch", pt: "Vamos conversar" },
  contactBefore: {
    en: "To talk about backend and distributed systems, write to",
    pt: "Para conversar sobre backend e sistemas distribuídos, escreva para",
  },
  contactAfter: { en: "or find me on LinkedIn and GitHub.", pt: "ou me encontre no LinkedIn e no GitHub." },

  seeProjects: { en: "Explore projects", pt: "Ver projetos" },
  viewExperience: { en: "View experience", pt: "Ver experiência" },
  portraitOf: { en: "Portrait of", pt: "Foto de" },
  focusTitle: { en: "Selected work", pt: "Destaques da trajetória" },
  careerTitle: { en: "Career", pt: "Carreira" },
  fullExperience: { en: "Full experience", pt: "Experiência completa" },
  roleSeparator: { en: ", then ", pt: ", depois " },
  projectDetails: { en: "Project details", pt: "Detalhes dos projetos" },

  aboutTitle: { en: "About & experience", pt: "Sobre e experiência" },
  aboutDescription: {
    en: "Career path, responsibilities and technologies of Rafael Dória, from IT analyst to technical leadership and backend engineering.",
    pt: "Trajetória, responsabilidades e tecnologias de Rafael Dória, de analista de TI à liderança técnica e à engenharia de backend.",
  },
  experienceTitle: { en: "Experience", pt: "Experiência" },
  present: { en: "Present", pt: "atual" },
  technologiesAt: { en: "Technologies used at", pt: "Tecnologias usadas em" },
  learningTitle: { en: "Latest course", pt: "Último curso" },
  learningPlaceholder: { en: "Course description to be added.", pt: "Descrição do curso a ser adicionada." },
  viewCertificate: { en: "View certificate", pt: "Ver certificado" },
  educationTitle: { en: "Education & certifications", pt: "Formação e certificações" },
  languagesTitle: { en: "Languages", pt: "Idiomas" },

  skillsTitle: { en: "Technical skills", pt: "Habilidades técnicas" },
  skillsDescription: {
    en: "Languages, frameworks, databases, architecture, messaging, cloud, AI-assisted development and observability tools used by Rafael Dória.",
    pt: "Linguagens, frameworks, bancos de dados, arquitetura, mensageria, cloud, desenvolvimento com IA e observabilidade: o que Rafael Dória usa e onde usou.",
  },
  skillsIntro: {
    en: "Technologies and practices, marked by where I have used them.",
    pt: "Tecnologias e práticas, com a indicação de onde usei cada uma.",
  },

  projectsTitle: { en: "Personal projects", pt: "Projetos pessoais" },
  projectsDescription: {
    en: "Financial Manager, URL Shortener and Invite App: one technical decision, the architecture and the source code of each personal project.",
    pt: "Financial Manager, URL Shortener e Invite App: uma decisão técnica, a arquitetura e o código-fonte de cada projeto pessoal.",
  },
  projectsIntro: {
    en: "Personal projects I’ve taken from design to deployment",
    pt: "Projetos pessoais que levei da concepção à publicação",
  },
  linkFor: { en: "for", pt: "de" },
  architecture: { en: "Architecture", pt: "Arquitetura" },
  mainFeatures: { en: "Main features", pt: "Principais recursos" },

  notFoundTitle: { en: "Page not found", pt: "Página não encontrada" },
  notFoundText: { en: "This page does not exist or has moved.", pt: "Esta página não existe ou mudou de endereço." },
  backToHome: { en: "Back to home", pt: "Voltar ao início" },
} satisfies Record<string, Translated>;
