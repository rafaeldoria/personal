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
  /** Anchor on /about. */
  slug: string;
  company: string;
  summary: Translated;
  /** Most recent role first. */
  roles: Role[];
  technologies: Text[];
};

/** Most recent company first. */
export const experience: Experience[] = [
  {
    slug: "maismei",
    company: "MaisMei",
    summary: {
      en: "Financial software for Brazilian microentrepreneurs (MEIs). This is the company’s product, separate from my personal Financial Manager.",
      pt: "Software financeiro para microempreendedores individuais (MEIs). É o produto da empresa, separado do meu projeto pessoal Financial Manager.",
    },
    roles: [
      {
        title: { en: "Backend Developer", pt: "Desenvolvedor Backend" },
        start: "2026-05",
        highlights: [
          {
            en: "I played a leading role in designing and building the financial platform: accounts, cash flow, transfers, recurring entries and monthly reports. Balance updates are atomic, changes go to an append-only audit trail, and retrying a recurring job doesn’t post the same entry twice.",
            pt: "Tive papel de destaque no projeto e na implementação da plataforma financeira: contas, fluxo de caixa, transferências, lançamentos recorrentes e relatórios mensais. O saldo é atualizado de forma atômica, a trilha de auditoria só recebe inclusões e repetir uma recorrência não duplica o lançamento.",
          },
          {
            en: "I built integrations with credit and government services, with JWT authentication, Redis caching, request deduplication, timeouts and fallbacks. API contracts stayed compatible with older versions of the mobile app.",
            pt: "Desenvolvi integrações com serviços de crédito e do governo, com autenticação JWT, cache em Redis, controle de chamadas duplicadas, timeouts e fallbacks. Os contratos de API continuaram compatíveis com versões antigas do aplicativo.",
          },
          {
            en: "I replaced a per-video database lookup with a single batch query. In a local test with nine videos, that lookup went from nine queries to one.",
            pt: "Troquei uma consulta por vídeo por uma consulta em lote. Em um teste local com nove vídeos, essa etapa passou de nove consultas para uma.",
          },
          {
            en: "I set up Claude Code agents for planning, implementation, testing and review. They work from shared, reusable context about the domain, and engineers approve the critical decisions.",
            pt: "Configurei agentes no Claude Code para planejamento, implementação, testes e revisão. Eles partem de um contexto do domínio compartilhado e reutilizável, e os engenheiros aprovam as decisões críticas.",
          },
        ],
      },
    ],
    technologies: ["PHP", "Yii2", "Redis", { en: "REST APIs", pt: "APIs REST" }, "Vite", "Tailwind CSS", "Claude Code"],
  },
  {
    slug: "logcomex",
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
            en: "I worked on the validation of CEs (import and export documents) from architecture to production. The project ran several asynchronous processes that together validated about 6,000 documents per day on average.",
            pt: "Trabalhei na validação de CEs (documentos de importação e exportação), da arquitetura à produção. O projeto tinha vários processos assíncronos que, juntos, validavam em média 6.000 documentos por dia.",
          },
          {
            en: "I integrated data sources from several countries. Each one had its own formats, contracts and validation rules.",
            pt: "Integrei fontes de dados de vários países. Cada uma tinha formatos, contratos e regras de validação próprios.",
          },
          {
            en: "I used the transactional outbox pattern: the intent to publish an event is saved in PostgreSQL together with the data change, and the event then goes out through AWS SQS and RabbitMQ. Because processing is idempotent, a failed import can run again without duplicating records.",
            pt: "Usei o padrão Transactional Outbox: a intenção de publicar o evento é gravada no PostgreSQL junto com a mudança nos dados, e o evento sai depois por AWS SQS e RabbitMQ. Como o processamento é idempotente, uma importação que falhou pode ser reprocessada sem duplicar registros.",
          },
          {
            en: "I added structured logs and metrics to trace failures across services, and tuned PostgreSQL queries that slowed down imports.",
            pt: "Adicionei logs estruturados e métricas para rastrear falhas entre serviços e otimizei consultas PostgreSQL que deixavam as importações lentas.",
          },
        ],
      },
    ],
    technologies: ["PostgreSQL", "AWS SQS", "AWS SNS", "RabbitMQ", "Transactional Outbox", { en: "Microservices", pt: "Microsserviços" }, "Datadog", "Grafana", "Cursor"],
  },
  {
    slug: "monetizze",
    company: "Monetizze",
    summary: {
      en: "Sales platform with peaks of 1,000 sales per minute.",
      pt: "Plataforma de vendas com picos de 1.000 vendas por minuto.",
    },
    roles: [
      {
        title: { en: "Senior Full Stack Developer", pt: "Desenvolvedor Full Stack Sênior" },
        start: "2020-01",
        end: "2024-04",
        highlights: [
          {
            en: "I built PHP and Laravel services and REST APIs for the core sales platform, and integrated services such as Zapier, Omie, Facebook Pixel and TikTok.",
            pt: "Desenvolvi serviços e APIs REST em PHP e Laravel para a plataforma principal de vendas e integrei serviços como Zapier, Omie, Facebook Pixel e TikTok.",
          },
          {
            en: "I also led technical delivery for the core team. My leadership was technical: priorities and internal tools, worked out with Product and QA.",
            pt: "Também liderei as entregas técnicas da equipe principal. Minha liderança era técnica: prioridades e ferramentas internas, definidas com Produto e QA.",
          },
          {
            en: "I improved MySQL query performance and Redis caching, and investigated production incidents with New Relic and Zabbix.",
            pt: "Melhorei o desempenho de consultas MySQL e o cache em Redis e investiguei incidentes em produção com New Relic e Zabbix.",
          },
        ],
      },
    ],
    technologies: ["PHP", "Laravel", "MySQL", "Redis", "Elasticsearch", "AWS SQS", "New Relic", "Grafana", "Zabbix"],
  },
  {
    slug: "cm-tecnologia",
    company: "CM Tecnologia",
    summary: {
      en: "Online hospital scheduling, connected to the ERPs each hospital already used.",
      pt: "Agendamento hospitalar online, conectado aos ERPs que cada hospital já usava.",
    },
    roles: [
      {
        title: { en: "Technical Lead", pt: "Líder Técnico" },
        start: "2019-08",
        end: "2020-01",
        highlights: [
          {
            en: "I led technical delivery for the online scheduling system and set priorities with stakeholders. I also helped resolve critical customer issues and mentored junior developers in Git, Docker and AWS.",
            pt: "Liderei as entregas técnicas do sistema de agendamento online e defini prioridades com as áreas envolvidas. Também ajudei a resolver problemas críticos de clientes e orientei desenvolvedores juniores em Git, Docker e AWS.",
          },
        ],
      },
      {
        title: { en: "Full Stack Developer", pt: "Desenvolvedor Full Stack" },
        start: "2019-02",
        end: "2020-01",
        highlights: [
          {
            en: "I integrated the scheduling system with hospital ERPs, including Tasy, MV, SPData and Smart, through REST and SOAP services, and built features in PHP, C# and JavaScript.",
            pt: "Integrei o sistema de agendamento a ERPs hospitalares, como Tasy, MV, SPData e Smart, por serviços REST e SOAP, e desenvolvi funcionalidades em PHP, C# e JavaScript.",
          },
        ],
      },
    ],
    technologies: ["PHP", "C#", "JavaScript", "MySQL", "PostgreSQL", "Oracle", "REST", "SOAP"],
  },
  {
    slug: "dialhost-letscloud",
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
            en: "I moved payment workflows from batch processing to real-time APIs and implemented transaction routing between Adyen, Rede and Bradesco, for card and boleto (bank slip) payments.",
            pt: "Migrei fluxos de pagamento em lote para APIs em tempo real e implementei o roteamento de transações entre Adyen, Rede e Bradesco, para pagamentos com cartão e boleto.",
          },
          {
            en: "I automated customer onboarding with cPanel, modernized the internal admin system and built Laravel Blade interfaces for LetsCloud.",
            pt: "Automatizei a ativação de clientes com o cPanel, modernizei o sistema administrativo interno e desenvolvi interfaces em Laravel Blade para a LetsCloud.",
          },
        ],
      },
    ],
    technologies: ["PHP", "Laravel", "Blade", { en: "Payment APIs", pt: "APIs de pagamento" }, "cPanel"],
  },
  {
    slug: "ibs-fgv",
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
            en: "I supported Windows and Linux environments, networks and backups. In the same role, I developed and maintained internal systems in C# and ASP.NET, with SQL Server and MySQL.",
            pt: "Dei suporte a ambientes Windows e Linux, redes e backups. Na mesma função, desenvolvi e mantive sistemas internos em C# e ASP.NET, com SQL Server e MySQL.",
          },
        ],
      },
    ],
    technologies: ["C#", "ASP.NET", "SQL Server", "MySQL", "Linux", "Windows"],
  },
];
