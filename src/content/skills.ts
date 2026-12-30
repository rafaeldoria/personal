import type { Text, Translated } from "@/i18n/config";

export const skillContexts = {
  professional: { en: "Professional experience", pt: "Experiência profissional" },
  personal: { en: "Personal projects & studies", pt: "Projetos pessoais e estudos" },
  learning: { en: "Currently learning", pt: "Aprendendo agora" },
} satisfies Record<string, Translated>;

export type SkillContext = keyof typeof skillContexts;

export type Skill = {
  name: Text;
  /** Where the skill was used. Leave it out until it is confirmed: the skill shows without a marker. */
  contexts?: SkillContext[];
};

export type SkillGroup = { title: Translated; description?: Translated; skills: Skill[] };

const work: SkillContext[] = ["professional"];
const personal: SkillContext[] = ["personal"];
const both: SkillContext[] = ["professional", "personal"];

export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Programming languages", pt: "Linguagens de programação" },
    skills: [
      { name: "PHP", contexts: both },
      { name: "SQL", contexts: both },
      { name: "JavaScript", contexts: both },
      { name: "C#", contexts: both },
      { name: "TypeScript", contexts: personal },
      { name: "Python", contexts: personal },
    ],
  },
  {
    title: { en: "Frameworks & runtimes", pt: "Frameworks e runtimes" },
    skills: [
      { name: "Laravel", contexts: both },
      { name: "Yii2", contexts: work },
      { name: "ASP.NET", contexts: both },
      { name: "Tailwind CSS", contexts: both },
      { name: "Node.js", contexts: personal },
      { name: "Express", contexts: personal },
      { name: "React", contexts: personal },
      { name: "Next.js", contexts: personal },
      { name: "Inertia.js", contexts: personal },
      { name: "Livewire", contexts: personal },
    ],
  },
  {
    title: { en: "Databases & storage", pt: "Bancos de dados e armazenamento" },
    skills: [
      { name: "PostgreSQL", contexts: both },
      { name: "MySQL", contexts: work },
      { name: "Redis", contexts: work },
      { name: "Elasticsearch", contexts: work },
      { name: "Oracle", contexts: work },
      { name: "SQL Server", contexts: work },
      { name: "MongoDB", contexts: personal },
    ],
  },
  {
    title: { en: "Architecture & engineering", pt: "Arquitetura e engenharia" },
    skills: [
      { name: { en: "Distributed Systems", pt: "Sistemas Distribuídos" }, contexts: work },
      { name: { en: "Event-Driven Architecture", pt: "Arquitetura Orientada a Eventos" }, contexts: work },
      { name: "Transactional Outbox", contexts: work },
      { name: { en: "Idempotency", pt: "Idempotência" }, contexts: work },
      { name: { en: "REST APIs", pt: "APIs REST" }, contexts: both },
      { name: { en: "SOAP Integrations", pt: "Integrações SOAP" }, contexts: work },
      { name: { en: "Automated Testing", pt: "Testes Automatizados" }, contexts: both },
      { name: { en: "Modular Monolith", pt: "Monólito Modular" }, contexts: personal },
      { name: { en: "Microservices", pt: "Microsserviços" }, contexts: work },
      { name: "SOLID", contexts: both },
      { name: "Design Patterns", contexts: both },
    ],
  },
  {
    title: { en: "Messaging", pt: "Mensageria" },
    skills: [
      { name: "RabbitMQ", contexts: work },
      { name: "AWS SQS", contexts: work },
      { name: "AWS SNS", contexts: work },
    ],
  },
  {
    title: { en: "Cloud & infrastructure", pt: "Cloud e infraestrutura" },
    skills: [
      { name: "AWS", contexts: both },
      { name: "AWS Lambda", contexts: personal },
      { name: "AWS API Gateway", contexts: personal },
      { name: "Docker", contexts: both },
      { name: "Linux", contexts: work },
      { name: "DigitalOcean", contexts: personal },
      { name: "Railway", contexts: personal },
      { name: "GitHub Actions", contexts: personal },
      { name: "Fly.io", contexts: personal },
      { name: "Vercel", contexts: personal },
    ],
  },
  {
    title: { en: "AI-assisted development", pt: "Desenvolvimento com IA" },
    description: {
      en: "I use agents to plan changes, run tests and review code.",
      pt: "Uso agentes para planejar mudanças, executar testes e revisar código.",
    },
    skills: [
      { name: "Claude Code", contexts: both },
      { name: "OpenAI Codex", contexts: both },
      { name: "Cursor", contexts: work },
      { name: { en: "AI Agents", pt: "Agentes de IA" }, contexts: both },
      { name: { en: "Context Engineering", pt: "Engenharia de Contexto" }, contexts: work },
      { name: "Harness Engineering", contexts: personal },
      { name: "CrewAI", contexts: personal },
    ],
  },
  {
    title: { en: "Observability", pt: "Observabilidade" },
    skills: [
      { name: "New Relic", contexts: work },
      { name: "Zabbix", contexts: work },
      { name: "Datadog", contexts: work },
      { name: "Grafana", contexts: work },
    ],
  },
  {
    title: { en: "Currently learning", pt: "Aprendendo agora" },
    skills: [{ name: "Go", contexts: ["learning"] }],
  },
];
