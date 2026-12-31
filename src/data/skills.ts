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
    label: { vi: 'Backend & Kiến trúc', en: 'Backend & Architecture' },
    summary: {
      vi: 'Clean Architecture / CQRS, REST API, WebSocket và dịch vụ đa ngôn ngữ chịu tải cao.',
      en: 'Clean Architecture / CQRS, REST APIs, real-time WebSockets, and polyglot backend services.',
    },
  },
  {
    id: 'cloud-devops',
    label: { vi: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    summary: {
      vi: 'AWS (DVA-C02), Kubernetes (K8s, K3s), Docker, Bash, CI/CD GitOps và tối ưu Linux/Networking.',
      en: 'AWS (DVA-C02), Kubernetes (K8s, K3s), Docker, Bash, CI/CD GitOps, and Linux/Edge networking.',
    },
  },
  {
    id: 'data-messaging',
    label: { vi: 'Dữ liệu, Event Bus & AI', en: 'Data, Messaging & AI' },
    summary: {
      vi: 'Database-per-Service, PgBouncer, Kafka KRaft Outbox/Inbox, Redis, NoSQL và RAG/Vector DB.',
      en: 'Database-per-Service, PgBouncer, Kafka KRaft Outbox/Inbox, Redis, NoSQL, and RAG/Vector DBs.',
    },
  },
  {
    id: 'frontend-obs',
    label: { vi: 'Frontend, QA & Observability', en: 'Frontend, QA & Observability' },
    summary: {
      vi: 'React 19/TypeScript, Prometheus/Vector/Grafana Cloud, k6 Load Testing và kiểm thử tự động.',
      en: 'React 19/TypeScript, Prometheus/Vector/Grafana Cloud, k6 Load Testing, and automated testing.',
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
      vi: 'Các công nghệ trực tiếp gánh tải hệ thống trong FHub, LMS Rikkeisoft, BioPestControl và OrchaWeb.',
      en: 'Battle-tested technologies carrying core production workloads across FHub, Rikkeisoft LMS, BioPestControl, and OrchaWeb.',
    },
  },
  'cloud-ops': {
    title: { vi: 'Vận hành & Hạ tầng Sâu', en: 'Deep Cloud & Systems Ops' },
    note: {
      vi: 'Điều phối K8s/K3s, tinh chỉnh Proxmox/Linux, cô lập mạng Private Subnet, Gateway và k6 telemetry.',
      en: 'K8s/K3s orchestration, Proxmox/Linux tuning, private networking, edge gateways, and k6 telemetry.',
    },
  },
  'rapid-delivery': {
    title: { vi: 'Tăng tốc Sản phẩm', en: 'Rapid Product Delivery' },
    note: {
      vi: 'Công cụ xây dựng giao diện tương tác, quản trị và tiện ích lập trình nhanh.',
      en: 'Tools for interactive web interfaces, admin dashboards, and developer tooling.',
    },
  },
  exploration: {
    title: { vi: 'Mở rộng & AI Production', en: 'AI & Specialized Systems' },
    note: {
      vi: 'Hệ sinh thái RAG (DeepSeek + Qdrant SSE), PhoBERT NLP tiếng Việt và kiểm duyệt nội dung AI.',
      en: 'Production RAG pipelines (DeepSeek + Qdrant SSE), Vietnamese PhoBERT NLP, and AI moderation.',
    },
  },
};

export const SKILLS: SkillEntry[] = [
  {
    id: 'csharp-dotnet',
    name: 'C# / .NET 10 (Clean Arch & CQRS)',
    domain: 'backend',
    score: 93,
    velocity: 90,
    depth: 84,
    zone: 'core-production',
    evidence: {
      vi: '5 core microservices .NET 10 trong FHub (Clean Architecture, MediatR CQRS, EF Core 10, 77%–97% coverage) và 8 microservices .NET 8 trong BioPestControl.',
      en: '5 .NET 10 microservices in FHub (Clean Architecture, MediatR CQRS, EF Core 10, 77%–97% coverage) plus 8 .NET 8 microservices in BioPestControl.',
    },
    projectSlugs: ['fhub', 'biopestcontrol'],
  },
  {
    id: 'java-spring',
    name: 'Java 17 / Spring Boot 3',
    domain: 'backend',
    score: 91,
    velocity: 94,
    depth: 67,
    zone: 'core-production',
    evidence: {
      vi: '19+ chức năng Backend sở hữu (143 endpoints, Apache POI, WebSocket STOMP) tại LMS Rikkeisoft HCM và Team Leader ChillStore (Spring Boot 3.5).',
      en: '19+ owned backend modules (143 endpoints, Apache POI, STOMP WebSockets) at Rikkeisoft HCM LMS and Team Leader on ChillStore (Spring Boot 3.5).',
    },
    projectSlugs: ['lms-rikkei', 'chillstore'],
  },
  {
    id: 'golang',
    name: 'Golang (REST, WS & Lambda)',
    domain: 'backend',
    score: 86,
    velocity: 66,
    depth: 77,
    zone: 'core-production',
    evidence: {
      vi: '2 microservices Go 1.25 chịu tải cao (~14 MB RAM) trên FHub cùng 8 Go AWS Lambda functions trên OrchaWeb (orcha.io.vn) và EcobrickWeb (arm64).',
      en: '2 high-throughput Go 1.25 microservices (~14 MB RAM) on FHub plus 8 Go AWS Lambda functions on OrchaWeb (orcha.io.vn) and EcobrickWeb (arm64).',
    },
    projectSlugs: ['fhub', 'orcha-aws-serverless'],
  },
  {
    id: 'python-fastapi',
    name: 'Python 3.12 & FastAPI',
    domain: 'backend',
    score: 80,
    velocity: 44,
    depth: 44,
    zone: 'exploration',
    evidence: {
      vi: 'Xây dựng ai-nlp-svc và ai-pipeline-worker trên FHub phục vụ DeepSeek RAG SSE, PhoBERT Base v9 + VnCoreNLP backlink detection và tìm kiếm ngữ nghĩa.',
      en: 'Built ai-nlp-svc and ai-pipeline-worker on FHub powering DeepSeek RAG SSE streaming, PhoBERT Base v9 + VnCoreNLP backlink detection, and semantic search.',
    },
    projectSlugs: ['fhub'],
  },
  {
    id: 'aws',
    name: 'AWS (DVA-C02 · Multi-AZ & Serverless)',
    domain: 'cloud-devops',
    score: 95,
    velocity: 75,
    depth: 95,
    zone: 'core-production',
    evidence: {
      vi: 'Chứng chỉ AWS DVA-C02 (03/2026); vận hành ECS Fargate, Multi-AZ VPC/RDS, ElastiCache, MediaConvert HLS, Lambda@Edge, SQS/SES, Secrets Manager (LMS), Lambda/API GW/DynamoDB/Cognito/SAM GitOps (OrchaWeb, EcobrickWeb) và S3 Presigned URLs (FHub).',
      en: 'AWS DVA-C02 certified (03/2026); production ECS Fargate, Multi-AZ VPC/RDS, ElastiCache, MediaConvert HLS, Lambda@Edge, SQS/SES, Secrets Manager (LMS), Lambda/API GW/DynamoDB/Cognito/SAM GitOps (OrchaWeb, EcobrickWeb), and S3 Presigned URLs (FHub).',
    },
    projectSlugs: ['lms-rikkei', 'orcha-aws-serverless', 'fhub'],
  },
  {
    id: 'k8s-proxmox',
    name: 'Kubernetes (K8s, K3s) & Proxmox VE',
    domain: 'cloud-devops',
    score: 91,
    velocity: 56,
    depth: 93,
    zone: 'core-production',
    evidence: {
      vi: 'Vận hành cụm Kubernetes (K8s) cho 9 workloads FHub trên Proxmox VE (NetworkPolicy, Sealed Secrets) và cụm K3s + HPA (1→8 replicas) trên BioPestControl.',
      en: 'Operated Kubernetes (K8s) hosting 9 FHub workloads on Proxmox VE (NetworkPolicies, Sealed Secrets) plus K3s + HPA (1→8 replicas) on BioPestControl.',
    },
    projectSlugs: ['fhub', 'biopestcontrol'],
  },
  {
    id: 'docker',
    name: 'Docker & Containerization',
    domain: 'cloud-devops',
    score: 92,
    velocity: 92,
    depth: 55,
    zone: 'core-production',
    evidence: {
      vi: 'Đóng gói multi-stage tối ưu RAM cho 8 microservices FHub, 8 microservices BioPestControl, pipeline ECR của LMS và ChillStore (-Xmx96m).',
      en: 'Memory-tuned multi-stage Docker builds across 8 FHub microservices, 8 BioPestControl microservices, LMS ECR pipelines, and ChillStore (-Xmx96m).',
    },
    projectSlugs: ['fhub', 'biopestcontrol', 'lms-rikkei', 'chillstore'],
  },
  {
    id: 'cicd',
    name: 'GitHub Actions, SAM GitOps & Jenkins',
    domain: 'cloud-devops',
    score: 90,
    velocity: 80,
    depth: 74,
    zone: 'core-production',
    evidence: {
      vi: 'Pipeline matrix test & SHA-pinned zero-downtime rollout qua Tailscale/Bastion (FHub), AWS SAM GitOps (OrchaWeb/EcobrickWeb), ECR/ECS (LMS) và Jenkins/Self-hosted runner (BioPestControl).',
      en: 'Parallel matrix test & SHA-pinned rollouts over Tailscale/Bastion (FHub), AWS SAM GitOps (OrchaWeb/EcobrickWeb), ECR/ECS (LMS), and Jenkins/Self-hosted runner (BioPestControl).',
    },
    projectSlugs: ['fhub', 'lms-rikkei', 'orcha-aws-serverless', 'biopestcontrol'],
  },
  {
    id: 'linux-bash-edge',
    name: 'Linux, Bash & Edge Gateways',
    domain: 'cloud-devops',
    score: 88,
    velocity: 40,
    depth: 91,
    zone: 'cloud-ops',
    evidence: {
      vi: 'Tinh chỉnh Proxmox LXC/cgroup, viết Bash script triển khai & kiểm biên CI; vận hành Cloudflare Tunnel, NGINX Ingress, Kong 3.6, Traefik v3 và Tailscale VPN.',
      en: 'Proxmox LXC/cgroup tuning, Bash deployment & CI automation scripts, plus Cloudflare Tunnel, NGINX Ingress, Kong 3.6, Traefik v3, and Tailscale VPN.',
    },
    projectSlugs: ['fhub', 'biopestcontrol'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL 16 & PgBouncer',
    domain: 'data-messaging',
    score: 89,
    velocity: 56,
    depth: 64,
    zone: 'core-production',
    evidence: {
      vi: '7 cơ sở dữ liệu PostgreSQL 16 cô lập trên 2 Proxmox LXC nodes qua PgBouncer v1.23.1 (transaction pooling, scram-sha-256, 500 max clients) cho FHub.',
      en: '7 isolated PostgreSQL 16 databases across 2 Proxmox LXC nodes behind PgBouncer v1.23.1 (transaction pooling, scram-sha-256, 500 max clients) for FHub.',
    },
    projectSlugs: ['fhub'],
  },
  {
    id: 'kafka-redis',
    name: 'Apache Kafka (KRaft) & Redis',
    domain: 'data-messaging',
    score: 88,
    velocity: 42,
    depth: 71,
    zone: 'cloud-ops',
    evidence: {
      vi: 'Kafka 3.8.0 KRaft Transactional Outbox/Inbox (FHub.Messaging) & Redis 7 (AOF/Sentinel) trên FHub; Kafka trừ kho & Redis cache trên BioPestControl; ElastiCache Redis trên LMS.',
      en: 'Kafka 3.8.0 KRaft Transactional Outbox/Inbox (FHub.Messaging) & Redis 7 (AOF/Sentinel) on FHub; Kafka stock events & Redis cache on BioPestControl; ElastiCache Redis on LMS.',
    },
    projectSlugs: ['fhub', 'biopestcontrol', 'lms-rikkei'],
  },
  {
    id: 'sql-nosql',
    name: 'MySQL, Azure SQL, DynamoDB & MongoDB',
    domain: 'data-messaging',
    score: 86,
    velocity: 72,
    depth: 56,
    zone: 'core-production',
    evidence: {
      vi: 'RDS MySQL Multi-AZ (LMS), 7 Azure SQL Serverless + MongoDB (BioPestControl), 6 bảng DynamoDB + 6 GSIs / Single-Table (OrchaWeb & EcobrickWeb) và SQL Server (ChillStore).',
      en: 'Multi-AZ RDS MySQL (LMS), 7 Serverless Azure SQL DBs + MongoDB (BioPestControl), DynamoDB GSIs & Single-Table (OrchaWeb & EcobrickWeb), and SQL Server (ChillStore).',
    },
    projectSlugs: ['lms-rikkei', 'biopestcontrol', 'orcha-aws-serverless', 'chillstore'],
  },
  {
    id: 'ai-rag',
    name: 'AI Systems (RAG, DeepSeek, PhoBERT, Qdrant)',
    domain: 'data-messaging',
    score: 82,
    velocity: 28,
    depth: 42,
    zone: 'exploration',
    evidence: {
      vi: 'DeepSeek V4.1-Flash RAG SSE + Qdrant dual collections + PhoBERT Base v9/VnCoreNLP backlink detection + OpenAI NSFW moderation trên FHub; RAG/Vision chẩn đoán sâu bệnh trên BioPestControl.',
      en: 'DeepSeek V4.1-Flash RAG SSE, dual Qdrant collections, PhoBERT Base v9/VnCoreNLP backlink detection, and OpenAI NSFW moderation on FHub; RAG/Vision pest diagnosis on BioPestControl.',
    },
    projectSlugs: ['fhub', 'biopestcontrol'],
  },
  {
    id: 'observability-k6',
    name: 'Observability & k6 Load Testing',
    domain: 'frontend-obs',
    score: 87,
    velocity: 20,
    depth: 84,
    zone: 'cloud-ops',
    evidence: {
      vi: 'Prometheus Agent (256Mi) + Vector (128Mi) → Grafana Cloud (Loki/Prometheus) + RCA Alert Bot và kiểm thử tải k6 100 VUs / 8,500 reqs (cùng 2,707 test cases pass 100%) trên FHub; Prometheus/Grafana trên BioPestControl.',
      en: 'Prometheus Agent (256Mi) + Vector (128Mi) → Grafana Cloud + RCA Alert Bot and 100-VU / 8,500-req k6 production load testing (plus 2,707 passing tests) on FHub; Prometheus/Grafana on BioPestControl.',
    },
    projectSlugs: ['fhub', 'biopestcontrol'],
  },
  {
    id: 'react-ts',
    name: 'React 19 & TypeScript',
    domain: 'frontend-obs',
    score: 85,
    velocity: 82,
    depth: 38,
    zone: 'rapid-delivery',
    evidence: {
      vi: 'FHub Web (AI Assistant SSE UI & Ops Console), OrchaWeb, BioPestControl SPA, EcobrickWeb, UIbrage, LMS client và website profile này.',
      en: 'FHub Web (AI Assistant SSE UI & Ops Console), OrchaWeb, BioPestControl SPA, EcobrickWeb, UIbrage, LMS client, and this portfolio.',
    },
    projectSlugs: ['fhub', 'orcha-aws-serverless', 'biopestcontrol', 'lms-rikkei'],
  },
];
