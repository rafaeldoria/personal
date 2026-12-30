import type { Text, Translated } from "@/i18n/config";

export type Role = {
  title: Translated;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM". Leave it out for the current role. */
  end?: string;
  highlights: Translated[];
};

export type Experience = {
  company: string;
  summary: Translated;
  /** Most recent role first. */
  roles: Role[];
  technologies: Text[];
};

/** Most recent company first. */
export const experience: Experience[] = [
  {
    company: "MaisMei",
    summary: {
      en: "Financial management platform for Brazilian microentrepreneurs.",
      pt: "Plataforma de gestão financeira para microempreendedores brasileiros.",
    },
    roles: [
      {
        title: { en: "Backend Developer", pt: "Desenvolvedor Backend" },
        start: "2026-05",
        highlights: [
          {
            en: "Played a leading role in the architecture and implementation of the financial platform: accounts, cash flow, transfers, recurring entries, audit trails and monthly reporting.",
            pt: "Tive papel de destaque na arquitetura e na implementação da plataforma financeira: contas, fluxo de caixa, transferências, lançamentos recorrentes, trilhas de auditoria e relatórios mensais.",
          },
          {
            en: "Designed atomic balance updates, append-only audits and idempotent recurrence processing, so retries do not post the same entry twice.",
            pt: "Projetei atualizações atômicas de saldo, auditorias somente de inclusão (append-only) e processamento idempotente de recorrências, para que novas tentativas não gerem o mesmo lançamento duas vezes.",
          },
          {
            en: "Built integrations with credit and government services using JWT authentication, Redis caching, request deduplication, timeouts and fallbacks.",
            pt: "Desenvolvi integrações com serviços de crédito e do governo, com autenticação JWT, cache em Redis, controle de chamadas duplicadas, timeouts e fallbacks.",
          },
          {
            en: "Designed an AI-assisted development lifecycle in Claude Code, with specialized agents for planning, implementation, testing, review and QA, and human approval gates.",
            pt: "Projetei um ciclo de desenvolvimento assistido por IA no Claude Code, com agentes especializados em planejamento, implementação, testes, revisão e QA, e etapas de aprovação humana.",
          },
          {
            en: "Removed N+1 queries, batched financial operations and optimized indexes while keeping API contracts compatible with older mobile releases.",
            pt: "Eliminei consultas N+1, agrupei operações financeiras em lotes e otimizei índices, mantendo os contratos de API compatíveis com versões antigas do aplicativo móvel.",
          },
        ],
      },
    ],
    technologies: ["PHP", "Yii2", "Redis", { en: "REST APIs", pt: "APIs REST" }, "Vite", "Tailwind CSS", "Claude Code"],
  },
  {
    company: "Logcomex",
    summary: {
      en: "International trade data and integrations.",
      pt: "Dados e integrações de comércio exterior.",
    },
    roles: [
      {
        title: { en: "Software Engineer", pt: "Engenheiro de Software" },
        start: "2024-04",
        end: "2026-04",
        highlights: [
          {
            en: "Built asynchronous pipelines that processed about 6,000 international trade records per day, with batching, validation and concurrency.",
            pt: "Desenvolvi pipelines assíncronos que processavam cerca de 6.000 registros de comércio exterior por dia, com lotes, validação e concorrência.",
          },
          {
            en: "Used the transactional outbox pattern with AWS SQS and RabbitMQ to keep database changes and outgoing events consistent across services.",
            pt: "Usei o padrão transactional outbox com AWS SQS e RabbitMQ para manter as alterações no banco e os eventos publicados consistentes entre os serviços.",
          },
          {
            en: "Made failed imports safe to replay through idempotent processing and controlled retries.",
            pt: "Tornei seguro o reprocessamento de importações com falha, com processamento idempotente e novas tentativas controladas.",
          },
          {
            en: "Added structured logs and metrics to trace failures across services, and tuned PostgreSQL queries that slowed down imports.",
            pt: "Adicionei logs estruturados e métricas para rastrear falhas entre serviços e otimizei consultas PostgreSQL que deixavam as importações lentas.",
          },
          {
            en: "Integrated data providers from multiple countries, each with its own contracts and validation rules.",
            pt: "Integrei fornecedores de dados de vários países, cada um com seus próprios contratos e regras de validação.",
          },
        ],
      },
    ],
    technologies: ["PostgreSQL", "AWS SQS", "AWS SNS", "RabbitMQ", "Transactional Outbox", { en: "Microservices", pt: "Microsserviços" }, "Datadog", "Grafana", "Cursor"],
  },
  {
    company: "Monetizze",
    summary: {
      en: "Sales platform with peaks of 1,000 sales per minute.",
      pt: "Plataforma de vendas com picos de 1.000 vendas por minuto.",
    },
    roles: [
      {
        title: { en: "Senior Full Stack Developer", pt: "Desenvolvedor Full Stack Sênior" },
        start: "2020-01",
        end: "2024-05",
        highlights: [
          {
            en: "Led technical delivery for the core platform team, working with Product and QA on priorities and internal tools.",
            pt: "Liderei o trabalho técnico da equipe principal da plataforma, com Produto e QA, na definição de prioridades e em ferramentas internas.",
          },
          {
            en: "Built PHP and Laravel services and REST APIs for the core sales platform.",
            pt: "Desenvolvi serviços em PHP e Laravel e APIs REST para a plataforma principal de vendas.",
          },
          {
            en: "Integrated third-party services including Zapier, Omie, Facebook Pixel and TikTok.",
            pt: "Integrei serviços de terceiros, como Zapier, Omie, Facebook Pixel e TikTok.",
          },
          {
            en: "Improved MySQL query performance and Redis caching strategies.",
            pt: "Melhorei o desempenho de consultas MySQL e as estratégias de cache em Redis.",
          },
          {
            en: "Investigated production incidents with New Relic and Zabbix.",
            pt: "Investiguei incidentes em produção com New Relic e Zabbix.",
          },
        ],
      },
    ],
    technologies: ["PHP", "Laravel", "MySQL", "Redis", "Elasticsearch", "AWS SQS", "New Relic", "Grafana", "Zabbix"],
  },
  {
    company: "CM Tecnologia",
    summary: {
      en: "Healthcare scheduling systems.",
      pt: "Sistemas de agendamento para a área da saúde.",
    },
    roles: [
      {
        title: { en: "Technical Lead", pt: "Líder Técnico" },
        start: "2019-08",
        end: "2020-01",
        highlights: [
          {
            en: "Led technical delivery for the core online scheduling system and set priorities with stakeholders.",
            pt: "Liderei o trabalho técnico do sistema principal de agendamento online e defini prioridades com as áreas envolvidas.",
          },
          {
            en: "Helped resolve critical customer issues and mentored junior developers in Git, Docker and AWS.",
            pt: "Ajudei a resolver problemas críticos de clientes e orientei desenvolvedores juniores em Git, Docker e AWS.",
          },
        ],
      },
      {
        title: { en: "Full Stack Developer", pt: "Desenvolvedor Full Stack" },
        start: "2019-02",
        end: "2020-01",
        highlights: [
          {
            en: "Built backend features in PHP and C#, and frontend features in JavaScript.",
            pt: "Desenvolvi funcionalidades de backend em PHP e C#, e de frontend em JavaScript.",
          },
          {
            en: "Integrated hospital ERPs, including Tasy, MV, SPData and Smart, through REST and SOAP services.",
            pt: "Integrei ERPs hospitalares, como Tasy, MV, SPData e Smart, por meio de serviços REST e SOAP.",
          },
        ],
      },
    ],
    technologies: ["PHP", "C#", "JavaScript", "MySQL", "PostgreSQL", "Oracle", "REST", "SOAP"],
  },
  {
    company: "DialHost / LetsCloud",
    summary: {
      en: "Hosting and cloud services.",
      pt: "Serviços de hospedagem e cloud.",
    },
    roles: [
      {
        title: { en: "Mid-Level Software Developer", pt: "Desenvolvedor de Sistemas Pleno" },
        start: "2017-07",
        end: "2019-02",
        highlights: [
          {
            en: "Moved payment workflows from batch processing to real-time APIs and implemented transaction routing between providers.",
            pt: "Migrei fluxos de pagamento em lote para APIs em tempo real e implementei o roteamento de transações entre provedores.",
          },
          {
            en: "Integrated Adyen, Rede and Bradesco for card and boleto (bank slip) payments.",
            pt: "Integrei Adyen, Rede e Bradesco para pagamentos com cartão e boleto.",
          },
          {
            en: "Modernized the internal admin system and automated customer onboarding with hosting services and cPanel.",
            pt: "Modernizei o sistema administrativo interno e automatizei a ativação de clientes com os serviços de hospedagem e o cPanel.",
          },
          {
            en: "Built web interfaces with Laravel Blade for LetsCloud.",
            pt: "Desenvolvi interfaces web com Laravel Blade para a LetsCloud.",
          },
        ],
      },
    ],
    technologies: ["PHP", "Laravel", "Blade", { en: "Payment APIs", pt: "APIs de pagamento" }, "cPanel"],
  },
  {
    company: "IBS / FGV",
    summary: {
      en: "Internal business systems and IT operations.",
      pt: "Sistemas internos e operações de TI.",
    },
    roles: [
      {
        title: { en: "IT Analyst", pt: "Analista de TI" },
        start: "2012-03",
        end: "2017-07",
        highlights: [
          {
            en: "Developed and maintained internal systems with C#, ASP.NET, SQL Server and MySQL.",
            pt: "Desenvolvi e mantive sistemas internos com C#, ASP.NET, SQL Server e MySQL.",
          },
          {
            en: "Supported Windows and Linux environments, networks and backup routines.",
            pt: "Dei suporte a ambientes Windows e Linux, redes e rotinas de backup.",
          },
        ],
      },
    ],
    technologies: ["C#", "ASP.NET", "SQL Server", "MySQL", "Linux", "Windows"],
  },
];
