import type { Translated } from "@/i18n/config";

/** Headings, labels and buttons. */
export const ui = {
  skipToContent: { en: "Skip to content", pt: "Pular para o conteúdo" },
  mainNavigation: { en: "Main", pt: "Principal" },
  language: { en: "Language", pt: "Idioma" },
  opensInNewTab: { en: "(opens in a new tab)", pt: "(abre em uma nova aba)" },
  designInspiredBy: { en: "Design inspired by", pt: "Design inspirado no" },

  contactNav: { en: "Contact", pt: "Contato" },
  contactTitle: { en: "Get in Touch", pt: "Vamos conversar" },
  contactBefore: { en: "Contact me at", pt: "Escreva para" },
  contactAfter: { en: "or find me on LinkedIn and GitHub.", pt: "ou me encontre no LinkedIn e no GitHub." },

  seeProjects: { en: "See projects", pt: "Ver projetos" },
  seeAbout: { en: "About and experience", pt: "Sobre e experiência" },
  portraitOf: { en: "Portrait of", pt: "Foto de" },
  focusTitle: { en: "What I Work On", pt: "No que eu trabalho" },
  allSkills: { en: "All skills", pt: "Todas as habilidades" },
  careerTitle: { en: "Career", pt: "Carreira" },
  fullExperience: { en: "Full experience", pt: "Experiência completa" },
  roleSeparator: { en: ", then ", pt: ", depois " },
  projectDetails: { en: "Project details", pt: "Detalhes dos projetos" },

  aboutTitle: { en: "About & Experience", pt: "Sobre e experiência" },
  aboutDescription: {
    en: "Career path, responsibilities and technologies of Rafael Dória, from IT analyst to technical leadership and backend engineering.",
    pt: "Trajetória, responsabilidades e tecnologias de Rafael Dória, de analista de TI à liderança técnica e à engenharia de backend.",
  },
  experienceTitle: { en: "Experience", pt: "Experiência" },
  present: { en: "Present", pt: "atual" },
  technologiesAt: { en: "Technologies used at", pt: "Tecnologias usadas em" },
  learningTitle: { en: "Latest Learning Achievement", pt: "Aprendizado mais recente" },
  learningPlaceholder: { en: "Course description to be added.", pt: "Descrição do curso a ser adicionada." },
  viewCertificate: { en: "View certificate", pt: "Ver certificado" },
  educationTitle: { en: "Education & Certifications", pt: "Formação e certificações" },
  languagesTitle: { en: "Languages", pt: "Idiomas" },

  skillsTitle: { en: "Technical Skills", pt: "Habilidades técnicas" },
  skillsDescription: {
    en: "Languages, frameworks, cloud, databases, architecture, messaging, AI engineering and observability tools used by Rafael Dória.",
    pt: "Linguagens, frameworks, cloud, bancos de dados, arquitetura, mensageria, engenharia de IA e ferramentas de observabilidade usadas por Rafael Dória.",
  },
  skillsIntro: {
    en: "Technologies and practices, marked by where I have used them.",
    pt: "Tecnologias e práticas, com a indicação de onde usei cada uma.",
  },

  projectsTitle: { en: "Personal Projects", pt: "Projetos pessoais" },
  projectsDescription: {
    en: "Financial Manager, URL Shortener and Invite App: stack, architecture and main features of Rafael Dória's personal projects.",
    pt: "Financial Manager, URL Shortener e Invite App: stack, arquitetura e principais recursos dos projetos pessoais de Rafael Dória.",
  },
  projectsIntro: {
    en: "Applications I design and build on my own, from the data model to the interface. Each one links to its source code.",
    pt: "Aplicações que projeto e desenvolvo por conta própria, do modelo de dados à interface. Todas têm link para o código-fonte.",
  },
  linkFor: { en: "for", pt: "de" },
  architecture: { en: "Architecture", pt: "Arquitetura" },
  mainFeatures: { en: "Main Features", pt: "Principais recursos" },

  notFoundTitle: { en: "Page Not Found", pt: "Página não encontrada" },
  notFoundText: { en: "This page does not exist or has moved.", pt: "Esta página não existe ou mudou de endereço." },
  backToHome: { en: "Back to home", pt: "Voltar ao início" },
} satisfies Record<string, Translated>;
