import type { Bilingual } from '../hooks/useI18n';

export type SkillDomainId = 'backend' | 'cloud-devops' | 'data-messaging' | 'frontend-obs';

export type QuadrantZone = 'core-production' | 'cloud-ops' | 'rapid-delivery' | 'exploration';

export interface SkillEntry {
  id: string;
  name: string;
  domain: SkillDomainId;
  /** Relative hands-on depth across verified projects (used for visual comparison) */
  score: number;
  /** X-axis (0-100): Daily Velocity / Frequency */
  velocity: number;
  /** Y-axis (0-100): Production Architecture Depth */
  depth: number;
  zone: QuadrantZone;
  evidence: Bilingual;
  projectSlugs: string[];
}

export const SKILL_DOMAINS: Array<{ id: SkillDomainId; label: Bilingual; summary: Bilingual }> = [
  {
    id: 'backend',
    label: { vi: 'Backend & Ngôn ngữ', en: 'Backend & Languages' },
    summary: {
      vi: 'Thiết kế REST API, WebSocket và dịch vụ đa ngôn ngữ chịu tải cao.',
      en: 'Designing REST APIs, real-time WebSockets, and polyglot backend services.',
    },
  },
  {
    id: 'cloud-devops',
    label: { vi: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    summary: {
      vi: 'AWS (DVA-C02), K3s/Kubernetes, Docker, Ansible IaC, CI/CD zero-downtime và tối ưu Linux.',
      en: 'AWS (DVA-C02), K3s/Kubernetes, Docker, Ansible IaC, zero-downtime CI/CD, and Linux tuning.',
    },
  },
  {
    id: 'data-messaging',
    label: { vi: 'Cơ sở dữ liệu & Event Bus', en: 'Data & Event Streaming' },
    summary: {
      vi: 'Thiết kế CSDL quan hệ, pooling, bộ nhớ đệm phân tán, Kafka KRaft và Vector DB.',
      en: 'Relational schema design, connection pooling, distributed caching, Kafka KRaft, and Vector DBs.',
    },
  },
  {
    id: 'frontend-obs',
    label: { vi: 'Frontend & Observability', en: 'Frontend & Observability' },
    summary: {
      vi: 'React/TypeScript, Flutter/Dart và hệ thống thu thập log/metrics giám sát sản phẩm.',
      en: 'React/TypeScript, Flutter/Dart, and production telemetry & alerting pipelines.',
    },
  },
];

export const QUADRANT_ZONES: Record<
  QuadrantZone,
  { title: Bilingual; note: Bilingual }
> = {
  'core-production': {
    title: { vi: 'Trục Production Cốt lõi', en: 'Core Production Stack' },
    note: {
      vi: 'Các công nghệ trực tiếp gánh tải hệ thống trong FHub và dự án OJT Rikkeisoft.',
      en: 'Battle-tested technologies carrying core workloads across FHub and Rikkeisoft OJT.',
    },
  },
  'cloud-ops': {
    title: { vi: 'Vận hành & Hạ tầng Sâu', en: 'Deep Cloud & Systems Ops' },
    note: {
      vi: 'Tinh chỉnh Linux/Proxmox, cô lập mạng Private Subnet và tự động hóa Ansible.',
      en: 'Linux/Proxmox tuning, AWS Private Subnets, and native Ansible infrastructure.',
    },
  },
  'rapid-delivery': {
    title: { vi: 'Tăng tốc Sản phẩm', en: 'Rapid Product Delivery' },
    note: {
      vi: 'Công cụ xây dựng giao diện tương tác, ứng dụng di động và tiện ích nhanh.',
      en: 'Tools for interactive frontends, cross-platform apps, and developer tooling.',
    },
  },
  exploration: {
    title: { vi: 'Mở rộng & Nghiên cứu', en: 'Specialized & Expanding' },
    note: {
      vi: 'Hệ sinh thái AI Vector DB, SecOps SIEM và tối ưu tự động hóa workflow.',
      en: 'AI vector search, SecOps SIEM automation, and local LLM orchestration.',
    },
  },
};

export const SKILLS: SkillEntry[] = [
  {
    id: 'java-spring',
    name: 'Java / Spring Boot',
    domain: 'backend',
    score: 92,
    velocity: 92,
    depth: 76,
    zone: 'core-production',
    evidence: {
      vi: '20+ REST APIs (Quiz/Auth) tại Rikkeisoft LMS, ChillStore (Spring Boot 3.5 + OAuth2).',
      en: '20+ REST APIs (Quiz/Auth) at Rikkeisoft LMS and ChillStore (Spring Boot 3.5 + OAuth2).',
    },
    projectSlugs: ['lms-rikkei', 'chillstore'],
  },
  {
    id: 'csharp-dotnet',
    name: 'C# / ASP.NET Core',
    domain: 'backend',
    score: 88,
    velocity: 78,
    depth: 74,
    zone: 'core-production',
    evidence: {
      vi: '5 core microservices trong FHub (identity, profile, taxonomy, content, governance) & Shopflow API.',
      en: '5 core microservices in FHub (identity, profile, taxonomy, content, governance) & Shopflow API.',
    },
    projectSlugs: ['fhub'],
  },
  {
    id: 'golang',
    name: 'Golang',
    domain: 'backend',
    score: 82,
    velocity: 60,
    depth: 80,
    zone: 'core-production',
    evidence: {
      vi: 'Dịch vụ REST chịu tải cao (interaction-svc) và WebSocket realtime (communication-svc) trên FHub.',
      en: 'High-throughput REST (interaction-svc) and real-time WebSocket (communication-svc) on FHub.',
    },
    projectSlugs: ['fhub'],
  },
  {
    id: 'aws',
    name: 'AWS (DVA-C02)',
    domain: 'cloud-devops',
    score: 94,
    velocity: 76,
    depth: 91,
    zone: 'core-production',
    evidence: {
      vi: 'Chứng chỉ AWS DVA-C02; vận hành ECS Fargate, Lambda, SQS, SES, RDS, ElastiCache, S3, CloudFront, ECR, ALB.',
      en: 'AWS DVA-C02 certified; production ECS Fargate, Lambda, SQS, SES, RDS, ElastiCache, S3, CloudFront, ECR, ALB.',
    },
    projectSlugs: ['lms-rikkei', 'fhub'],
  },
  {
    id: 'docker',
    name: 'Docker & Containerization',
    domain: 'cloud-devops',
    score: 93,
    velocity: 94,
    depth: 62,
    zone: 'core-production',
    evidence: {
      vi: 'Đóng gói multi-stage cho 10 microservices FHub, pipeline ECR của LMS và ChillStore.',
      en: 'Multi-stage builds for 10 FHub microservices, LMS ECR pipelines, and ChillStore.',
    },
    projectSlugs: ['fhub', 'lms-rikkei', 'chillstore'],
  },
  {
    id: 'k8s-proxmox',
    name: 'Kubernetes (K3s) & Proxmox VE',
    domain: 'cloud-devops',
    score: 89,
    velocity: 70,
    depth: 94,
    zone: 'cloud-ops',
    evidence: {
      vi: 'Vận hành cụm K3s hybrid-cloud trên Proxmox VE, NetworkPolicy, Sealed Secrets và tinh chỉnh Linux kernel.',
      en: 'Hybrid-cloud K3s on Proxmox VE, NetworkPolicies, Sealed Secrets, and Linux kernel/OOM tuning.',
    },
    projectSlugs: ['fhub'],
  },
  {
    id: 'cicd',
    name: 'GitHub Actions & Jenkins CI/CD',
    domain: 'cloud-devops',
    score: 90,
    velocity: 82,
    depth: 88,
    zone: 'core-production',
    evidence: {
      vi: 'Pipeline tự động test, build Docker image và zero-downtime rolling deployment cho FHub & LMS.',
      en: 'Automated test, container build, and zero-downtime rolling deploy pipelines for FHub & LMS.',
    },
    projectSlugs: ['fhub', 'lms-rikkei'],
  },
  {
    id: 'ansible-linux',
    name: 'Ansible IaC & Linux Tuning',
    domain: 'cloud-devops',
    score: 86,
    velocity: 44,
    depth: 90,
    zone: 'cloud-ops',
    evidence: {
      vi: 'Bộ Ansible playbook native triển khai SOC (Vault, systemd, Vagrant) và tinh chỉnh cgroup/LXC trên Ubuntu.',
      en: 'Idempotent native SOC Ansible playbooks (Vault, systemd, Vagrant) and Ubuntu cgroup/LXC tuning.',
    },
    projectSlugs: ['iac-soc-local', 'fhub'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL & PgBouncer',
    domain: 'data-messaging',
    score: 88,
    velocity: 66,
    depth: 66,
    zone: 'core-production',
    evidence: {
      vi: '7 schema độc lập chạy trên PostgreSQL LXC containers qua PgBouncer connection pooling cho FHub.',
      en: '7 isolated schemas running in PostgreSQL LXC containers behind PgBouncer pooling for FHub.',
    },
    projectSlugs: ['fhub'],
  },
  {
    id: 'kafka-redis',
    name: 'Apache Kafka (KRaft) & Redis',
    domain: 'data-messaging',
    score: 86,
    velocity: 48,
    depth: 88,
    zone: 'cloud-ops',
    evidence: {
      vi: 'Kafka KRaft StatefulSet & Redis Sentinel trên FHub; Kafka KRaft native làm event bus trong IaC SOC.',
      en: 'Kafka KRaft StatefulSet & Redis Sentinel on FHub; native Kafka KRaft event bus in IaC SOC.',
    },
    projectSlugs: ['fhub', 'iac-soc-local'],
  },
  {
    id: 'mysql-sqlserver',
    name: 'MySQL & SQL Server',
    domain: 'data-messaging',
    score: 84,
    velocity: 76,
    depth: 56,
    zone: 'core-production',
    evidence: {
      vi: 'Amazon RDS MySQL trong hệ thống LMS Rikkeisoft và SQL Server trên ChillStore.',
      en: 'Amazon RDS MySQL in Rikkeisoft LMS and SQL Server on ChillStore.',
    },
    projectSlugs: ['lms-rikkei', 'chillstore'],
  },
  {
    id: 'qdrant-ai',
    name: 'Qdrant Vector DB & Ollama',
    domain: 'data-messaging',
    score: 74,
    velocity: 36,
    depth: 44,
    zone: 'exploration',
    evidence: {
      vi: 'Tích hợp Qdrant Cloud tìm kiếm ngữ nghĩa cho FHub và Ollama local LLM trong IaC SOC.',
      en: 'Qdrant Cloud semantic search offload for FHub and Ollama local LLM triage in IaC SOC.',
    },
    projectSlugs: ['fhub', 'iac-soc-local'],
  },
  {
    id: 'react-ts',
    name: 'React & TypeScript',
    domain: 'frontend-obs',
    score: 84,
    velocity: 86,
    depth: 46,
    zone: 'rapid-delivery',
    evidence: {
      vi: 'FHub Web, LMS React client, convertLinkToQR, OrchaWeb, EcobrickWeb và website profile này.',
      en: 'FHub Web, LMS React client, convertLinkToQR, OrchaWeb, EcobrickWeb, and this portfolio.',
    },
    projectSlugs: ['fhub', 'lms-rikkei', 'antigravity-animation'],
  },
  {
    id: 'flutter-dart',
    name: 'Flutter & Dart',
    domain: 'frontend-obs',
    score: 72,
    velocity: 66,
    depth: 38,
    zone: 'rapid-delivery',
    evidence: {
      vi: 'Phát triển giao diện đa nền tảng và ứng dụng di động trong chương trình Kỹ thuật Phần mềm.',
      en: 'Cross-platform mobile application development within Software Engineering coursework.',
    },
    projectSlugs: [],
  },
  {
    id: 'observability',
    name: 'Prometheus, Vector & Grafana',
    domain: 'frontend-obs',
    score: 84,
    velocity: 42,
    depth: 82,
    zone: 'cloud-ops',
    evidence: {
      vi: 'Pipeline thu thập log/metrics nhẹ trên K3s đẩy Grafana Cloud kèm Alert Bot phân tích sự cố.',
      en: 'Lightweight K3s log/metric collectors streaming to Grafana Cloud with an automated alert bot.',
    },
    projectSlugs: ['fhub'],
  },
  {
    id: 'wazuh-n8n',
    name: 'Wazuh SIEM & n8n SOAR',
    domain: 'frontend-obs',
    score: 76,
    velocity: 30,
    depth: 48,
    zone: 'exploration',
    evidence: {
      vi: 'Tự động hóa cài đặt Wazuh và quy trình phản ứng sự cố n8n tích hợp VirusTotal/MISP/Discord.',
      en: 'Automated Wazuh SIEM integration and n8n SOAR workflows with VirusTotal, MISP, and Discord.',
    },
    projectSlugs: ['iac-soc-local'],
  },
];
