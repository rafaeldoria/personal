import type { Text, Translated } from "@/i18n/config";

type EducationItem = { title: Text; institution: string; period: Text };

export const education: EducationItem[] = [
  {
    title: {
      en: "Bachelor's Degree in Information Systems",
      pt: "Bacharelado em Sistemas de Informação",
    },
    institution: "Centro Universitário UNA",
    period: "2013–2016",
  },
  {
    title: { en: "Technical Diploma in Information Technology", pt: "Técnico em Informática" },
    institution: "POLIMIG",
    period: "2011–2012",
  },
];

export const certifications: EducationItem[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    institution: "Amazon Web Services",
    period: { en: "Earned in 2022", pt: "Obtida em 2022" },
  },
];

export type LearningAchievement = {
  title: string;
  institution: string;
  date: Translated;
  /** Leave empty to show a placeholder. */
  description?: Translated;
  certificateUrl?: string;
};

export const latestLearning: LearningAchievement = {
  title: "AI capabilities and limitations",
  institution: "Claude Academy",
  date: { en: "December 2026", pt: "dezembro de 2026" },
  description: {
    en: "How large language models work and where they fail: next-token prediction, knowledge, working memory and steerability. The course covers which answers to check, how to give a model the right context, and how to diagnose and fix a bad answer.",
    pt: "Como os grandes modelos de linguagem funcionam e onde falham: previsão do próximo token, conhecimento, memória de trabalho e capacidade de seguir instruções. O curso mostra quais respostas conferir, como dar o contexto certo a um modelo e como diagnosticar e corrigir uma resposta ruim.",
  },
  certificateUrl: "https://academy.claude.com/verify/e64bf92d3bf396b3d1a5bb4fad3ca24c",
};

export const languages: { name: Translated; level: Translated }[] = [
  { name: { en: "Portuguese", pt: "Português" }, level: { en: "Native", pt: "Nativo" } },
  {
    name: { en: "English", pt: "Inglês" },
    level: { en: "Intermediate (B1/B2)", pt: "Intermediário (B1/B2)" },
  },
];
