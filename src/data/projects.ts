import type { Bilingual } from '../hooks/useI18n';

export type ProjectCategory =
  | 'all'
  | 'k8s-microservices'
  | 'aws-cloud'
  | 'backend-fullstack'
  | 'creative-tooling';

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  tier: number;
  x: number;
  y: number;
  w: number;
  h: number;
  accent?: 1 | 2;
  detail: Bilingual;
}

export interface ArchEdge {
  from: string;
  to: string;
  protocol?: string;
}

export interface ProjectArchitecture {
  viewBox: string;
  title: Bilingual;
  caption: Bilingual;
  nodes: ArchNode[];
  edges: ArchEdge[];
}

export interface ProjectMetric {
  label: Bilingual;
  value: string;
}

export interface BenchmarkStat {
  label: Bilingual;
  value: string;
  note?: Bilingual;
}

export interface PodFootprint {
  name: string;
  runtime: string;
  ramMb: number;
  maxRamRefMb: number;
  cpuNote: string;
  accent?: 1 | 2;
}

export interface ProjectBenchmark {
  title: Bilingual;
  subtitle: Bilingual;
  targetUrl: string;
  date: string;
  summaryStats: BenchmarkStat[];
  pods: PodFootprint[];
  rcaNote: Bilingual;
}

export interface ProjectUpgradeModule {
  badge: string;
  title: Bilingual;
  summary: Bilingual;
  details: Bilingual[];
  tags: string[];
}

export interface ProjectItem {
  slug: string;
  name: string;
  period: string;
  category: Exclude<ProjectCategory, 'all'>;
  role: Bilingual;
  organization: Bilingual;
  summary: Bilingual;
  overview: Bilingual;
  highlights: Bilingual[];
  decisions: Array<{
    problem: Bilingual;
    solution: Bilingual;
  }>;
  techStack: string[];
  metrics: ProjectMetric[];
  links: Array<{
    label: Bilingual;
    href: string;
  }>;
  architecture?: ProjectArchitecture;
  benchmark?: ProjectBenchmark;
  upgradesHeading?: Bilingual;
  upgradesSubtitle?: Bilingual;
  upgrades?: ProjectUpgradeModule[];
}

export interface OutsourceProject {
  id: string;
  name: string;
  period: string;
  role: Bilingual;
  summary: Bilingual;
  highlights: Bilingual[];
  techStack: string[];
  liveHref?: string;
  repoHref: string;
}

export interface OtherRepo {
  name: string;
  language: string;
  stars?: number;
  summary: Bilingual;
  href: string;
  tags: string[];
}

export const PROJECT_CATEGORIES: Array<{ id: ProjectCategory; label: Bilingual }> = [
  { id: 'all', label: { vi: 'Tất cả dự án', en: 'All Projects' } },
  { id: 'k8s-microservices', label: { vi: 'Kubernetes & Microservices', en: 'Kubernetes & Microservices' } },
  { id: 'aws-cloud', label: { vi: 'AWS Cloud & Serverless', en: 'AWS Cloud & Serverless' } },
  { id: 'backend-fullstack', label: { vi: 'Backend & Full-Stack', en: 'Backend & Full-Stack' } },
  { id: 'creative-tooling', label: { vi: 'Công cụ & Hoạt cảnh', en: 'Creative Tooling' } },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'fhub',
    name: 'FHub — Academic Social Network',
    period: '08/2026 – 12/2026',
    category: 'k8s-microservices',
    role: {
      vi: 'Product Owner · DevOps Lead & Core Backend Engineer',
      en: 'Product Owner · DevOps Lead & Core Backend Engineer',
    },
    organization: {
      vi: 'Đồ án Tốt nghiệp SEP490_07 · Đại học FPT (Nhóm 5 thành viên · #1 Đóng góp)',
      en: 'Graduation Capstone SEP490_07 · FPT University (5-member team · #1 Contributor)',
    },
    summary: {
      vi: 'Mạng xã hội học thuật kết nối 5 cơ sở ĐH FPT (mở rộng đăng ký công khai cho người dùng ngoài trường), vận hành 8 backend microservices (9 K8s workloads) trên Kubernetes + Proxmox VE, tích hợp RAG DeepSeek + Qdrant SSE và PhoBERT kiểm duyệt backlink.',
      en: 'Academic knowledge platform connecting 5 FPT University campuses (expanded with public Guest view & External registration), running 8 polyglot microservices (9 K8s workloads) on Kubernetes + Proxmox VE with DeepSeek RAG SSE streaming and PhoBERT backlink moderation.',
    },
    overview: {
      vi: 'FHub (fhub.com.vn & ops.fhub.com.vn) giải quyết bài toán chia sẻ tri thức học thuật tập trung trên Web (React 19) và Mobile (React Native / Expo) gồm 20 nhóm tính năng / 41 features / 161 chức năng: hỏi đáp ẩn danh theo Karma, quy trình học tập, đánh giá môn học, tài liệu, nhắn tin thời gian thực, tìm kiếm ngữ nghĩa & trợ lý AI RAG. Mình giữ vai trò Product Owner & DevOps Lead kiêm lập trình viên đóng góp #1 (46/188 backlog tasks, 5/14 complex tasks — 24% điểm đóng góp code; 50% tổng số chức năng phức tạp trong Final Backlog), phụ trách trọn vẹn hạ tầng Kubernetes, Database-per-Service, CI/CD, kiểm thử tải k6 và các module lõi Identity/Google SSO, Q&A Karma, Content Moderation và AI/NLP.',
      en: 'FHub (fhub.com.vn & ops.fhub.com.vn) unifies academic knowledge sharing across Web (React 19) and Mobile (React Native / Expo) with 20 feature groups / 41 features / 161 functions: Karma-gated anonymous Q&A, study workflows, course reviews, resources, real-time messaging, semantic search, and an AI RAG assistant. Serving as Product Owner, DevOps Lead, and #1 contributor (46/188 code tasks, 5/14 complex tasks — 24% score; 50% of all Complex functions in the Final Backlog), I owned the Kubernetes infrastructure, Database-per-Service isolation, CI/CD, k6 production load testing, and core Identity/Google SSO, Q&A, Moderation, and AI/NLP modules.',
    },
    highlights: [
      {
        vi: 'Kiến trúc & vận hành cụm Kubernetes (K8s) trên Proxmox VE điều phối 8 backend microservices (5 .NET 10 với Clean Architecture/CQRS/MediatR, 2 Go 1.25.1, 1 Python 3.12 FastAPI tách thành 2 K8s workloads ai-nlp-svc và ai-pipeline-worker), công khai an toàn qua Cloudflare Tunnel (zero open ports) và NGINX Ingress chống giả mạo header.',
        en: 'Architected and operated a Kubernetes (K8s) cluster on Proxmox VE running 8 backend microservices (5 .NET 10 with Clean Architecture/CQRS/MediatR, 2 Go 1.25.1, 1 Python 3.12 FastAPI split into ai-nlp-svc and ai-pipeline-worker workloads), exposed via Cloudflare Tunnel (zero open host ports) and header-stripping NGINX Ingress.',
      },
      {
        vi: 'Áp dụng Database-per-Service nghiêm ngặt: cô lập 7 cơ sở dữ liệu PostgreSQL 16 trên 2 Proxmox LXC nodes sau PgBouncer v1.23.1 (transaction pooling, scram-sha-256, 500 max clients) với least-privilege DB roles và script kiểm biên SQL trên CI (check-service-boundaries.py).',
        en: 'Enforced strict Database-per-Service isolation across 7 PostgreSQL 16 schemas on 2 Proxmox LXC nodes behind PgBouncer v1.23.1 (transaction pooling, scram-sha-256, 500 max clients) with least-privilege roles and CI SQL boundary checks (check-service-boundaries.py).',
      },
      {
        vi: 'Xây dựng thư viện dùng chung FHub.Messaging triển khai Transactional Outbox / Idempotent Inbox + entity versioning trên Apache Kafka 3.8.0 (KRaft mode), kết hợp Redis 7 (AOF / Sentinel) và Bitnami Sealed Secrets / K8s Secrets cho quản lý cấu hình an toàn.',
        en: 'Engineered shared FHub.Messaging implementing Transactional Outbox / Idempotent Inbox with entity versioning over Apache Kafka 3.8.0 (KRaft mode), paired with Redis 7 (AOF / Sentinel) and Bitnami Sealed Secrets / scoped K8s Secrets.',
      },
      {
        vi: 'Xây dựng pipeline GitHub Actions CI/CD chạy song song toàn bộ bộ test (1,554 Unit Tests + 1,153 System Tests đạt 100% pass; 77.4%–97.72% line coverage ở các dịch vụ .NET 10 lõi), đóng gói 8 Docker image gắn thẻ commit SHA và rolling deploy qua Tailscale VPN mesh + Bastion SSH ProxyJump.',
        en: 'Automated GitHub Actions CI/CD executing parallel test suites (1,554 Unit + 1,153 System test cases at 100% pass; 77.4%–97.72% line coverage on core .NET 10 services), building 8 SHA-pinned Docker images with zero-downtime rollouts over Tailscale VPN mesh + Bastion SSH ProxyJump.',
      },
      {
        vi: 'Triển khai tầng Observability siêu nhẹ (Prometheus Agent stateless giới hạn 256Mi RAM + Vector DaemonSet giới hạn 128Mi RAM đẩy về Grafana Cloud Metrics & Loki + RCA Alert Bot), giảm tải hạ tầng nội bộ bằng AWS S3 Presigned URLs và Qdrant Vector DB, kiểm chứng bằng k6 Load Test đạt 100 peak VUs / 8,500 requests với 0 pod restarts.',
        en: 'Deployed a lightweight observability stack (stateless Prometheus Agent capped at 256Mi + Vector DaemonSet capped at 128Mi streaming to Grafana Cloud Metrics & Loki with an automated RCA alert bot), offloaded blobs/vectors to AWS S3 Presigned URLs and Qdrant, and validated production capacity with k6 up to 100 peak VUs / 8,500 requests with 0 pod restarts.',
      },
    ],
    decisions: [
      {
        problem: {
          vi: 'Chạy 8 microservices, Kafka KRaft, Redis và 7 cơ sở dữ liệu PostgreSQL trên máy chủ Proxmox VE giới hạn RAM dễ gây tranh chấp bộ nhớ và OOMKill, đặc biệt khi cả API AI lẫn Kafka worker cùng nạp mô hình ONNX 2.2 GB.',
          en: 'Running 8 microservices, Kafka KRaft, Redis, and 7 PostgreSQL databases on resource-constrained Proxmox VE risked OOMKills—especially if both the AI REST service and Kafka indexing worker loaded duplicate 2.2 GB ONNX models.',
        },
        solution: {
          vi: 'Tách 7 PostgreSQL 16 DB ra 2 Proxmox LXC containers sau PgBouncer; thiết kế RemoteEmbedderClient để ai-pipeline-worker gọi embedding qua internal HTTP tới ai-nlp-svc (giữ worker ở mức ~100 MB RAM) và đẩy tệp nhị phân lên AWS S3 Presigned URLs.',
          en: 'Isolated 7 PostgreSQL 16 databases onto 2 Proxmox LXC nodes behind PgBouncer; built RemoteEmbedderClient so ai-pipeline-worker stays at ~100 MB RAM by delegating ONNX inference to ai-nlp-svc, while offloading media binaries to AWS S3 Presigned URLs.',
        },
      },
      {
        problem: {
          vi: 'Đồng bộ dữ liệu xuyên 8 microservices không thể dùng Cross-DB SQL join hay worker đồng bộ tập trung vì tạo điểm lỗi đơn (SPOF) và phá vỡ ranh giới dịch vụ.',
          en: 'Cross-service data sync via central sync workers or cross-schema SQL joins violates bounded contexts and creates single points of failure.',
        },
        solution: {
          vi: 'Loại bỏ hoàn toàn central data-sync, chuyển sang Transactional Outbox / Idempotent Inbox (FHub.Messaging) trên Kafka KRaft kết hợp version guard, đồng thời kiểm soát chặt bằng script check-service-boundaries.py trên CI.',
          en: 'Retired the central sync service in favor of Transactional Outbox / Idempotent Inbox (FHub.Messaging) over Kafka KRaft with version guards, continuously enforced by check-service-boundaries.py in CI.',
        },
      },
      {
        problem: {
          vi: 'Sau khi hoàn tất bảo vệ tốt nghiệp, FHub cần vừa phục vụ hỏi đáp tri thức tức thì dựa trên kho bài viết thật (không bịa đặt), vừa tự động chặn spam backlink cờ bạc/phim lậu/ảnh NSFW và mở cửa cho người ngoài trường trải nghiệm thực tế.',
          en: 'Post-defense, FHub needed grounded academic Q&A without hallucination, automated defense against gambling/piracy backlinks and NSFW images, and public accessibility so external visitors and recruiters can explore without an @fpt.edu.vn email.',
        },
        solution: {
          vi: 'Bổ sung RAG Pipeline 4 bước (DeepSeek V4.1-Flash + Qdrant fhub_rag_chunks + FPT Course Code Boosting + SSE), bộ phân loại PhoBERT Base v9 + VnCoreNLP tích hợp kiểm duyệt Tier 1.5, kiểm duyệt ảnh NSFW 2 tầng (OpenAI omni-moderation-latest + heuristic fallback) và mở rộng External Registration + Guest View-Only.',
          en: 'Shipped a 4-step RAG pipeline (DeepSeek V4.1-Flash + Qdrant fhub_rag_chunks + FPT Course Code Boosting + SSE), Tier-1.5 PhoBERT Base v9 + VnCoreNLP backlink classifier, 2-tier NSFW image moderation (OpenAI omni-moderation-latest + heuristic fallback), plus External User registration and Guest View-Only routes.',
        },
      },
    ],
    techStack: [
      'Kubernetes (K8s)',
      'Proxmox VE (LXC)',
      '.NET 10 (CQRS/MediatR)',
      'Go 1.25.1',
      'Python 3.12 FastAPI',
      'DeepSeek V4.1-Flash (RAG)',
      'PhoBERT v9 & VnCoreNLP',
      'Qdrant Vector DB',
      'PostgreSQL 16 & PgBouncer',
      'Apache Kafka (KRaft)',
      'Redis 7 (AOF / Sentinel)',
      'AWS S3 Presigned URLs',
      'Cloudflare Tunnel & NGINX',
      'Prometheus, Vector & Grafana',
      'k6 Load Testing',
      'React 19 / React Native',
    ],
    metrics: [
      { label: { vi: 'Microservices / K8s', en: 'Services / Workloads' }, value: '8 / 9' },
      { label: { vi: 'Test Cases (100% Pass)', en: 'Tests (100% Pass)' }, value: '2,707' },
      { label: { vi: 'Core Read (k6 Avg/p95)', en: 'Core Read (Avg/p95)' }, value: '149/496ms' },
      { label: { vi: 'Đóng góp đội 5 người', en: 'Team Contribution' }, value: '#1 (46/188)' },
    ],
    links: [
      { label: { vi: 'FHub Portal (Live)', en: 'FHub Portal (Live)' }, href: 'https://fhub.com.vn' },
      { label: { vi: 'Operations Console', en: 'Operations Console' }, href: 'https://ops.fhub.com.vn' },
      { label: { vi: 'GitHub Backend', en: 'GitHub Backend' }, href: 'https://github.com/KokoroRay/FHub-BE' },
      { label: { vi: 'GitHub Clients', en: 'GitHub Clients' }, href: 'https://github.com/KokoroRay/FHub-Clients' },
    ],
    architecture: {
      viewBox: '0 0 904 390',
      title: {
        vi: 'Kiến trúc Hybrid-Cloud Microservices 6 tầng (FHub — Kubernetes)',
        en: '6-Tier Hybrid-Cloud Microservices Architecture (FHub — Kubernetes)',
      },
      caption: {
        vi: 'Di chuột hoặc chọn từng thành phần để sáng luồng dữ liệu kết nối và xem ghi chú kỹ thuật thực tế.',
        en: 'Hover or select any node to trace connected data flows and inspect production architecture notes.',
      },
      nodes: [
        {
          id: 'edge',
          label: 'Cloudflare Edge',
          sublabel: 'Tunnel · WAF · TLS',
          tier: 1,
          x: 20,
          y: 152,
          w: 146,
          h: 64,
          accent: 1,
          detail: {
            vi: 'Cloudflare Tunnel (cloudflared) công khai fhub.com.vn, ops.fhub.com.vn và api.fhub.com.vn mà không mở bất kỳ port máy chủ gốc nào; kết hợp Cloudflare Pages cho SPA.',
            en: 'Cloudflare Tunnel (cloudflared) exposes fhub.com.vn, ops.fhub.com.vn, and api.fhub.com.vn with zero open origin ports, paired with Cloudflare Pages for the React SPA.',
          },
        },
        {
          id: 'ingress',
          label: 'Ingress NGINX',
          sublabel: 'K8s Routing · Guard',
          tier: 2,
          x: 204,
          y: 152,
          w: 138,
          h: 64,
          detail: {
            vi: 'Điều phối REST, SSE Streaming (/api/ai/chat/stream) và WebSocket vào cụm Kubernetes (K8s); tự động lọc bỏ header giả mạo (X-User-Id, X-User-Role) và áp đặt CORS/CSP/HSTS.',
            en: 'Routes REST, SSE Streaming (/api/ai/chat/stream), and WebSockets into Kubernetes (K8s) while stripping spoofed identity headers (X-User-Id, X-User-Role) and enforcing CORS/CSP/HSTS.',
          },
        },
        {
          id: 'dotnet',
          label: '.NET 10 Svcs',
          sublabel: '5 Core Services',
          tier: 3,
          x: 382,
          y: 34,
          w: 156,
          h: 64,
          accent: 1,
          detail: {
            vi: '5 dịch vụ nghiệp vụ cốt lõi: identity, profile, taxonomy, content, governance — Clean Architecture + MediatR CQRS + EF Core 10, bảo vệ bằng NetworkPolicy & Bitnami Sealed Secrets / K8s Secrets (77%–97% line coverage).',
            en: '5 core domain services (identity, profile, taxonomy, content, governance) built with Clean Architecture, MediatR CQRS, and EF Core 10, secured via NetworkPolicies & Bitnami Sealed Secrets / K8s Secrets (77%–97% line coverage).',
          },
        },
        {
          id: 'golang',
          label: 'Golang 1.25 Svcs',
          sublabel: 'REST & WebSocket',
          tier: 3,
          x: 382,
          y: 152,
          w: 156,
          h: 64,
          accent: 2,
          detail: {
            vi: 'interaction-service (Vote/Karma chịu tải cao) và communication-service (WebSocket nhắn tin thời gian thực) — tiêu thụ chỉ ~14 MB RAM dưới tải k6 100 VUs.',
            en: 'interaction-service (high-throughput voting/Karma) and communication-service (real-time WebSocket messaging) running at just ~14 MB RAM under 100-VU k6 load.',
          },
        },
        {
          id: 'python-ai',
          label: 'Python AI (2 Pods)',
          sublabel: 'RAG · PhoBERT · ONNX',
          tier: 3,
          x: 382,
          y: 270,
          w: 156,
          h: 64,
          detail: {
            vi: 'ai-nlp-svc (FastAPI: DeepSeek V4.1-Flash RAG SSE, PhoBERT Base v9 + VnCoreNLP Backlink Detection, multilingual-e5-large ONNX) và ai-pipeline-worker (Kafka consumer ~100 MB RAM).',
            en: 'ai-nlp-svc (FastAPI: DeepSeek V4.1-Flash RAG SSE, PhoBERT Base v9 + VnCoreNLP backlink detection, multilingual-e5-large ONNX) plus ai-pipeline-worker (Kafka consumer at ~100 MB RAM).',
          },
        },
        {
          id: 'bus',
          label: 'Kafka & Redis 7',
          sublabel: 'Outbox · AOF/Sentinel',
          tier: 4,
          x: 586,
          y: 34,
          w: 132,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Apache Kafka 3.8.0 KRaft StatefulSet vận hành Transactional Outbox / Idempotent Inbox (FHub.Messaging) kết hợp Redis 7 (AOF / Sentinel) cho cache và session.',
            en: 'Apache Kafka 3.8.0 KRaft StatefulSet powering Transactional Outbox / Idempotent Inbox (FHub.Messaging) alongside Redis 7 (AOF / Sentinel) for caching and sessions.',
          },
        },
        {
          id: 'pg',
          label: 'PostgreSQL LXC',
          sublabel: 'PgBouncer · 7 DBs',
          tier: 5,
          x: 586,
          y: 152,
          w: 132,
          h: 64,
          detail: {
            vi: '7 cơ sở dữ liệu PostgreSQL 16 cô lập trên 2 Proxmox LXC nodes qua PgBouncer v1.23.1 (transaction pooling, scram-sha-256, 500 max clients) với least-privilege DB roles.',
            en: '7 isolated PostgreSQL 16 databases across 2 Proxmox LXC nodes behind PgBouncer v1.23.1 (transaction pooling, scram-sha-256, 500 max clients) with least-privilege DB roles.',
          },
        },
        {
          id: 'cloud',
          label: 'S3 · Qdrant · LLMs',
          sublabel: 'Hybrid Offload',
          tier: 6,
          x: 586,
          y: 270,
          w: 132,
          h: 64,
          accent: 1,
          detail: {
            vi: 'AWS S3 Presigned URLs cho tệp/ảnh, Qdrant Dual Collections (fhub_knowledge_base & fhub_rag_chunks), DeepSeek V4.1-Flash RAG API và OpenAI omni-moderation-latest cho NSFW.',
            en: 'AWS S3 Presigned URLs for binaries, dual Qdrant collections (fhub_knowledge_base & fhub_rag_chunks), DeepSeek V4.1-Flash RAG API, and OpenAI omni-moderation-latest for NSFW vision checks.',
          },
        },
        {
          id: 'obs',
          label: 'Observability',
          sublabel: 'Prom · Vector · Bot',
          tier: 6,
          x: 744,
          y: 152,
          w: 146,
          h: 182,
          accent: 2,
          detail: {
            vi: 'Prometheus Agent stateless (256Mi cap) + Vector DaemonSet (128Mi cap) đẩy telemetry lên Grafana Cloud (Prometheus & Loki) tích hợp Alert Bot chẩn đoán nguyên nhân gốc tự động.',
            en: 'Stateless Prometheus Agent (256Mi cap) and Vector DaemonSet (128Mi cap) shipping metrics & logs to Grafana Cloud (Prometheus & Loki) with an automated RCA alert bot.',
          },
        },
      ],
      edges: [
        { from: 'edge', to: 'ingress', protocol: 'HTTPS / WSS' },
        { from: 'ingress', to: 'dotnet' },
        { from: 'ingress', to: 'golang' },
        { from: 'ingress', to: 'python-ai' },
        { from: 'dotnet', to: 'bus' },
        { from: 'golang', to: 'bus' },
        { from: 'python-ai', to: 'bus' },
        { from: 'dotnet', to: 'pg' },
        { from: 'golang', to: 'pg' },
        { from: 'python-ai', to: 'cloud' },
        { from: 'dotnet', to: 'cloud' },
        { from: 'bus', to: 'obs' },
        { from: 'pg', to: 'obs' },
        { from: 'cloud', to: 'obs' },
      ],
    },
    benchmark: {
      title: {
        vi: 'Kết quả k6 Production Load Test & Giám sát Grafana Cloud',
        en: 'k6 Production Load Test & Grafana Cloud Telemetry',
      },
      subtitle: {
        vi: 'Đo trực tiếp trên môi trường production (5-stage ramp lên đỉnh 100 VUs, đối chiếu Report 5 bản Hội đồng sửa cuối).',
        en: 'Measured directly against live production (5-stage ramp to 100 peak VUs, verified in Council-Revised Report 5).',
      },
      targetUrl: 'https://api.fhub.com.vn',
      date: '05/12/2026',
      summaryStats: [
        {
          label: { vi: 'Tổng Requests / Đỉnh VUs', en: 'Total Requests / Peak VUs' },
          value: '8,500 · 100 VUs',
          note: { vi: '98.3% checks pass toàn đợt', en: '98.3% checks pass overall' },
        },
        {
          label: { vi: 'Lưu lượng (Avg / Peak)', en: 'Throughput (Avg / Peak)' },
          value: '48.2 / ~90 RPS',
          note: { vi: '32.4 RPS ổn định tại 50 VUs', en: '32.4 RPS steady at 50 VUs' },
        },
        {
          label: { vi: 'Core Read APIs (Avg / p95)', en: 'Core Read APIs (Avg / p95)' },
          value: '149 ms / 496 ms',
          note: { vi: 'Median 103 ms · 0.0% lỗi @ 50 VUs', en: 'Median 103 ms · 0.0% err @ 50 VUs' },
        },
        {
          label: { vi: 'Độ ổn định Cụm K8s', en: 'K8s Cluster Stability' },
          value: '0 Restarts',
          note: { vi: 'Worker <50% CPU · 44.6% RAM', en: 'Worker <50% CPU · 44.6% RAM' },
        },
      ],
      pods: [
        { name: 'communication-service', runtime: 'Go 1.25', ramMb: 14, maxRamRefMb: 1600, cpuNote: '0.3–3.2m CPU', accent: 2 },
        { name: 'ai-pipeline-worker', runtime: 'Python Kafka', ramMb: 100, maxRamRefMb: 1600, cpuNote: '2.4–2.5m CPU', accent: 2 },
        { name: 'identity-service', runtime: '.NET 10', ramMb: 142, maxRamRefMb: 1600, cpuNote: '3.5–4.8m CPU', accent: 1 },
        { name: 'governance-service', runtime: '.NET 10', ramMb: 153, maxRamRefMb: 1600, cpuNote: '5.0–11.7m CPU', accent: 1 },
        { name: 'content-service', runtime: '.NET 10', ramMb: 204, maxRamRefMb: 1600, cpuNote: '4.1–41.3m CPU', accent: 1 },
        { name: 'ai-nlp-svc (ONNX CPU)', runtime: 'Python FastAPI', ramMb: 1555, maxRamRefMb: 1600, cpuNote: 'Peak 576m CPU', accent: 2 },
      ],
      rcaNote: {
        vi: 'Khoanh vùng điểm nghẽn (RCA): Toàn bộ dịch vụ .NET 10 & Go giữ mức 14–204 MB RAM, <42m CPU và đạt 0.0% lỗi ở 50 VUs. Tỷ lệ lỗi 1.7% ở đỉnh 100 VUs xuất phát duy nhất từ hàng đợi suy luận ONNX chạy CPU-only (intfloat/multilingual-e5-large) tại ai-nlp-svc (p95 45s) — đã tách RemoteEmbedderClient giúp worker không nạp trùng 2.2 GB model và định hướng scale ngang/GPU cho AI pod.',
        en: 'Bottleneck RCA: Every .NET 10 and Go service stayed within 14–204 MB RAM and <42m CPU with 0.0% errors at 50 VUs. The 1.7% error rate at the 100-VU spike was isolated solely to CPU-only ONNX embedding queueing (intfloat/multilingual-e5-large) inside ai-nlp-svc (45s p95), confirming the value of decoupling ai-pipeline-worker (~100 MB RAM) and guiding future AI pod scaling.',
      },
    },
    upgradesHeading: {
      vi: 'Nâng cấp AI & Mở rộng Công khai sau Bảo vệ (12/2026)',
      en: 'Post-Defense AI & Open Public Access Upgrades (Dec 2026)',
    },
    upgradesSubtitle: {
      vi: '4 cụm tính năng kỹ thuật mới phát triển bổ sung ngay sau khi bảo vệ đồ án để nâng tầm trải nghiệm thực tế và khả năng kiểm duyệt tự động.',
      en: 'Four major engineering upgrades shipped immediately after graduation defense to deliver grounded AI Q&A, Vietnamese anti-spam moderation, and frictionless public exploration.',
    },
    upgrades: [
      {
        badge: 'AI · RAG SSE',
        title: {
          vi: 'Trợ lý Học thuật FHub AI (DeepSeek V4.1-Flash + Qdrant RAG)',
          en: 'FHub AI Academic Assistant (DeepSeek V4.1-Flash + Qdrant RAG)',
        },
        summary: {
          vi: 'Hệ thống RAG 4 bước streaming từng token theo thời gian thực qua SSE, bám sát dữ liệu học thuật nội bộ và tuyệt đối không bịa đặt khi thiếu ngữ cảnh.',
          en: '4-step Retrieval-Augmented Generation pipeline streaming tokens over SSE, strictly grounded in internal academic content with clickable inline citations.',
        },
        details: [
          {
            vi: 'Chunker loại bỏ HTML & cắt chồng lấp (1200/200 ký tự) kèm header ngữ cảnh, lưu vào collection Qdrant riêng fhub_rag_chunks (1024-dim multilingual-e5-large), đồng bộ thời gian thực qua Kafka Worker & PgBouncer Backfill.',
            en: 'HTML-cleaning recursive chunker (1200/200 chars with context headers) indexed into dedicated Qdrant collection fhub_rag_chunks (1024-dim multilingual-e5-large), kept fresh via real-time Kafka sync and PgBouncer backfill.',
          },
          {
            vi: 'Luồng 4 bước: Query Rewrite đa lượt (6 turns) → Truy xuất lọc theo campus/major trên 5 nguồn dữ liệu (tự nới rộng fallback) → FPT Course Code Boosting (+0.12 cho mã môn SWP391, PRN212, PRJ301...) → Sinh câu trả lời gắn trích dẫn [1], [2].',
            en: '4-step pipeline: 6-turn Query Rewrite → campus/major-filtered retrieval across 5 sources with global fallback → FPT Course Code Boosting (+0.12 for SWP391, PRN212, PRJ301…) → grounded answers with [1], [2] inline citations.',
          },
          {
            vi: 'Giao diện Web toàn màn hình /ai-assistant (quản lý tối đa 50 phiên localStorage, tìm kiếm/xóa phiên, Starter Prompts, nút Stop/Copy, thẻ Citation mở thẳng bài gốc) đồng bộ tức thời với bong bóng AIChatWidget nổi.',
            en: 'Full-screen /ai-assistant workspace (up to 50 localStorage sessions, search, Starter Prompts, Stop/Copy controls, clickable source Citation cards) synchronized live with the floating AIChatWidget.',
          },
        ],
        tags: ['DeepSeek V4.1-Flash', 'Qdrant fhub_rag_chunks', 'SSE Streaming', 'Kafka Sync', 'FPT Code Boost +0.12'],
      },
      {
        badge: 'AI · NLP Security',
        title: {
          vi: 'Phát hiện Liên kết Độc hại (PhoBERT Base v9 + VnCoreNLP)',
          en: 'Malicious Backlink Detection (PhoBERT Base v9 + VnCoreNLP)',
        },
        summary: {
          vi: 'Tự động phát hiện và chặn backlink cờ bạc, phim lậu, bán hàng rác nhúng trong câu hỏi, bài viết và tài liệu học tập.',
          en: 'Automated Tier-1.5 moderation blocking gambling, pirated movie, and spam e-commerce backlinks embedded across Q&A, articles, and study materials.',
        },
        details: [
          {
            vi: 'Trích xuất URL từ Markdown/HTML, bỏ qua whitelist tên miền học thuật tin cậy (fhub.com.vn, fpt.edu.vn, github.com, stackoverflow.com...), tự scrape title & meta description có bộ lọc chống SSRF.',
            en: 'Extracts URLs from Markdown/HTML, bypasses trusted academic domains (fhub.com.vn, fpt.edu.vn, github.com, stackoverflow.com…), and scrapes page title/meta descriptions behind strict anti-SSRF host guards.',
          },
          {
            vi: 'Kết hợp tách từ tiếng Việt VnCoreNLP 1.2 + mô hình PhoBERT Base v9 (mount volume riêng trên K8s) + Regex Heuristic phân loại 4 nhãn (An toàn, Cờ bạc, Phim lậu, Spam thương mại) qua 4 endpoint /api/ai/backlinks/*.',
            en: 'Combines VnCoreNLP 1.2 word segmentation, mounted PhoBERT Base v9 sequence classification, and regex heuristics across 4 labels (Safe, Gambling, Pirated Movies, Spam E-commerce) exposed via 4 /api/ai/backlinks/* endpoints.',
          },
          {
            vi: 'Tích hợp trực tiếp vào ContentModerationService (BacklinkModerationService.cs) để tự động AUTO_REJECT nội dung chứa backlink độc hại ngay khi đăng/cập nhật.',
            en: 'Integrated directly into .NET ContentModerationService (BacklinkModerationService.cs) to AUTO_REJECT malicious backlinks automatically on create/update.',
          },
        ],
        tags: ['PhoBERT Base v9', 'VnCoreNLP', 'Anti-SSRF Scraper', 'FastAPI', 'Tier-1.5 Moderation'],
      },
      {
        badge: 'AI · Vision Safety',
        title: {
          vi: 'Kiểm duyệt Hình ảnh NSFW 2 tầng & Tự động Cách ly S3',
          en: '2-Tier NSFW Image Moderation & Automated S3 Quarantine',
        },
        summary: {
          vi: 'Bảo vệ an toàn cộng đồng cho cả ảnh đại diện lẫn ảnh nhúng trong nội dung Markdown với cơ chế fallback cục bộ và tự động thu hồi tệp trên AWS S3.',
          en: 'Protects community safety across cover images and embedded Markdown media using multimodal AI checks, local fallback heuristics, and automated S3 cleanup.',
        },
        details: [
          {
            vi: 'Tầng 1 (FastHeuristicScanner): quét nhanh tên tệp/URL, kiểm tra binary magic bytes (JPEG/PNG/GIF/WEBP, tối đa 15 MB) và chặn SVG XSS.',
            en: 'Tier 1 (FastHeuristicScanner): scans filenames/URLs, validates binary magic bytes (JPEG/PNG/GIF/WEBP up to 15 MB), and blocks SVG XSS payloads.',
          },
          {
            vi: 'Tầng 2 (IImageModerationService): tải stream từ bộ lưu trữ gửi qua OpenAI omni-moderation-latest (13 nhóm an toàn), tự động fallback sang thuật toán phân tích YCbCr skin-tone (StbImageSharp) khi thiếu key hoặc API lỗi.',
            en: 'Tier 2 (IImageModerationService): streams stored images to OpenAI omni-moderation-latest (13 safety categories) with automatic fallback to local StbImageSharp YCbCr skin-tone heuristics on outage.',
          },
          {
            vi: 'Phát hiện vi phạm sẽ AUTO_REJECT, xóa tức thì ảnh vi phạm khỏi AWS S3 và đưa bài vào hàng chờ cách ly khiếu nại 3 ngày (QuarantineCleanupWorker dọn dẹp theo giờ).',
            en: 'Violations trigger AUTO_REJECT, immediate AWS S3 purge of offending images, and a 3-day appeal quarantine enforced hourly by QuarantineCleanupWorker.',
          },
        ],
        tags: ['OpenAI omni-moderation', 'StbImageSharp Fallback', 'AWS S3 Auto-Purge', '3-Day Quarantine'],
      },
      {
        badge: 'Product · Public Access',
        title: {
          vi: 'Mở Đăng ký External User, Guest View-Only & @Mention',
          en: 'External User Registration, Guest View-Only & @Mention',
        },
        summary: {
          vi: 'Phá bỏ rào cản chỉ dành riêng cho email @fpt.edu.vn để người dùng bên ngoài và nhà tuyển dụng dễ dàng trải nghiệm trực tiếp toàn bộ nền tảng.',
          en: 'Expanded access beyond @fpt.edu.vn emails so external learners and recruiters can explore FHub immediately without friction.',
        },
        details: [
          {
            vi: 'Đăng ký mở (Email/OTP & Google SSO) cho mọi email hợp lệ: tài khoản ngoài trường nhận AcademicStatus = EXTERNAL và JWT claim is_external, hiển thị huy hiệu External Student kèm thẻ gửi xác minh nâng hạng thủ công.',
            en: 'Open Email/OTP and Google SSO registration for any valid email: non-FPT accounts receive AcademicStatus = EXTERNAL and JWT is_external claim with a manual verification upgrade workflow.',
          },
          {
            vi: 'Bổ sung 19 endpoint [AllowAnonymous] trên 10 controllers và mở cổng Guest View-Only trên Frontend (chỉ khóa tương tác cá nhân & /ai-assistant sau ProtectedRoute).',
            en: 'Added 19 [AllowAnonymous] read endpoints across 10 controllers and opened Guest View-Only browsing on the web portal (guarding interactive mutations & /ai-assistant behind ProtectedRoute).',
          },
          {
            vi: 'Hỗ trợ gắn thẻ @mention người dùng trong bình luận bài viết/câu hỏi qua MentionParser.cs (compiled regex) tự động phân tách và gửi thông báo thời gian thực.',
            en: 'Implemented @mention tagging across article and Q&A comments via compiled regex MentionParser.cs dispatching instant mention notifications.',
          },
        ],
        tags: ['External Registration', '19 [AllowAnonymous] APIs', 'Guest View-Only', 'JWT Claims', '@Mention'],
      },
    ],
  },
  {
    slug: 'lms-rikkei',
    name: 'LMS Platform — Rikkeisoft HCM',
    period: '09/2025 – 12/2025',
    category: 'aws-cloud',
    role: {
      vi: 'Backend Developer Intern (Đội 6 thành viên · 3 Backend)',
      en: 'Backend Developer Intern (6-member team · 3 Backend)',
    },
    organization: {
      vi: 'Công ty Cổ phần Rikkeisoft — Chi nhánh TP.HCM',
      en: 'Rikkeisoft HCM',
    },
    summary: {
      vi: 'Hệ thống Quản lý Học tập (LMS) triển khai chuẩn AWS Multi-AZ: trực tiếp phát triển 19+ chức năng Backend trên 13 controllers (143 endpoints), ECS Fargate Private Subnets, ElastiCache Redis, SQS/Lambda/SES và pipeline video AWS Elemental MediaConvert (HLS) + CloudFront/Lambda@Edge.',
      en: 'Cloud-native Learning Management System on Multi-AZ AWS: directly owned 19+ backend features across 13 controllers (143 endpoints), Private Subnet ECS Fargate, ElastiCache Redis, SQS/Lambda/SES, and serverless AWS Elemental MediaConvert (HLS) + CloudFront/Lambda@Edge video delivery.',
    },
    overview: {
      vi: 'Trong giai đoạn thực tập tại Rikkeisoft HCM (đội 6 thành viên gồm 3 Backend & 3 Frontend, tổng quy mô 46 REST controllers / 71 bảng MySQL), mình chịu trách nhiệm trọn vẹn 19+ chức năng Backend cốt lõi (13 controllers / 143 endpoints) bằng Java 17 / Spring Boot 3.3, đồng thời tham gia thiết kế và triển khai hạ tầng AWS Multi-AZ: cô lập ứng dụng/DB/cache trong Private Subnets (2 AZs), quản lý bí mật qua AWS Secrets Manager, tách luồng email bất đồng bộ và phân phối video HLS thích ứng qua AWS Elemental MediaConvert & CloudFront.',
      en: 'During my internship at Rikkeisoft HCM (6-member team with 3 Backend and 3 Frontend engineers; 46 controllers / 71 MySQL tables total), I directly owned 19+ core backend backlog features across 13 controllers (143 endpoints) in Java 17 / Spring Boot 3.3 while engineering the Multi-AZ AWS cloud architecture: private-subnet compute/database/cache isolation across 2 AZs, AWS Secrets Manager, decoupled async email dispatch, and adaptive HLS video delivery via AWS Elemental MediaConvert and CloudFront.',
    },
    highlights: [
      {
        vi: 'Phát triển trọn vẹn nhóm chức năng Đánh giá & Khảo thí (Quiz + tự động chấm điểm, hệ thống Exam & Ngân hàng câu hỏi theo thẻ, import hàng loạt câu hỏi từ Excel qua Apache POI 5.2.3 có rollback giao dịch, quản lý khung giờ thi ExamSlot, ghi nhận vi phạm anti-cheating và cơ chế cấp lượt thi bổ sung).',
        en: 'Engineered the end-to-end Assessment & Exam Engine: timed Quiz auto-grading, tagged Question Bank, bulk Excel ingestion via Apache POI 5.2.3 with transactional validation, time-windowed ExamSlots, server-side anti-cheating violation tracking, and attempt overrides.',
      },
      {
        vi: 'Xây dựng Diễn đàn thảo luận phản hồi đa cấp (Nested Discussion Forums), quản lý học viên / ghi danh lớp học và Hệ thống Thông báo thời gian thực qua WebSocket (STOMP + SockJS) kết hợp lịch chạy cron (@Scheduled) nhắc hạn thi và tự động dọn thông báo cũ.',
        en: 'Built multi-level nested Discussion Forums, Student & Class Enrollment management, and Real-Time Notifications over WebSocket (STOMP + SockJS) alongside @Scheduled cron reminders and automated 6-month cleanup jobs.',
      },
      {
        vi: 'Cô lập toàn bộ container ECS Fargate, Amazon RDS MySQL Multi-AZ (Master/Standby) và ElastiCache Redis trong AWS Private Subnets trên 2 Availability Zones, chỉ cho phép lưu lượng vào qua Route 53 → API Gateway (HTTP API) → Internal ALB và đọc thông tin kết nối an toàn từ AWS Secrets Manager.',
        en: 'Isolated ECS Fargate tasks, Multi-AZ Amazon RDS MySQL (Master/Standby), and ElastiCache Redis inside AWS Private Subnets across 2 AZs, routing ingress strictly via Route 53 → API Gateway (HTTP API) → Internal ALB with AWS Secrets Manager.',
      },
      {
        vi: 'Tách biệt tác vụ gửi email giao dịch khỏi luồng HTTP đồng bộ bằng Amazon SQS → AWS Lambda → Amazon SES, và đóng gói multi-stage Docker image (non-root JRE, container-aware JVM) đẩy lên Amazon ECR triển khai rolling update không gián đoạn trên ECS Fargate.',
        en: 'Decoupled transactional emails from synchronous HTTP threads via Amazon SQS → AWS Lambda → Amazon SES, and built multi-stage Docker images pushed to Amazon ECR for zero-downtime rolling updates on ECS Fargate.',
      },
      {
        vi: 'Tích hợp quy trình chuyển mã video bài giảng serverless hướng sự kiện: Amazon S3 (source, hỗ trợ tệp đến 3 GB) → AWS Lambda trigger → AWS Elemental MediaConvert (adaptive HLS 360p–1080p) → Output S3 → Amazon CloudFront CDN kết hợp Lambda@Edge bảo vệ đường dẫn.',
        en: 'Integrated an event-driven serverless VOD pipeline: Amazon S3 uploads (up to 3 GB) → AWS Lambda trigger → AWS Elemental MediaConvert (adaptive HLS 360p–1080p) → Output S3 → Amazon CloudFront CDN secured by Lambda@Edge.',
      },
    ],
    decisions: [
      {
        problem: {
          vi: 'Gửi email đồng bộ trong request API và chuyển mã video trực tiếp trên container ứng dụng gây nghẽn thread xử lý và quá tải CPU (cũng như vượt giới hạn thời gian chạy 15 phút nếu xử lý video trực tiếp bằng Lambda).',
          en: 'Synchronous SMTP delivery and in-container video processing stalled API threads and risked hitting AWS Lambda’s 15-minute execution limit on large lecture uploads.',
        },
        solution: {
          vi: 'Đẩy email qua hàng đợi SQS → Lambda → SES và để S3 + Lambda chỉ đóng vai trò kích hoạt job chuyên dụng trên AWS Elemental MediaConvert (HLS 360p–1080p), sau đó phân phối toàn cầu qua CloudFront + Lambda@Edge.',
          en: 'Offloaded email delivery to SQS → Lambda → SES and used S3 + Lambda strictly as an event trigger into AWS Elemental MediaConvert for adaptive HLS 360p–1080p transcoding, served via CloudFront + Lambda@Edge.',
        },
      },
      {
        problem: {
          vi: 'Hạ tầng cần đảm bảo khả năng chịu lỗi vùng (AZ) và không lưu thông tin mật cơ sở dữ liệu trong biến môi trường tĩnh.',
          en: 'Production workloads required Availability Zone fault tolerance without storing static database credentials in container configs.',
        },
        solution: {
          vi: 'Triển khai kiến trúc Multi-AZ VPC (2 AZs) cho ECS Fargate, RDS MySQL Master/Standby và ElastiCache Redis trong Private Subnets có NAT Gateways cho egress, đồng thời đọc bí mật động từ AWS Secrets Manager.',
          en: 'Deployed a 2-AZ Private Subnet VPC housing ECS Fargate, Multi-AZ RDS MySQL, and ElastiCache Redis with NAT Gateways for egress and AWS Secrets Manager for runtime credentials.',
        },
      },
    ],
    techStack: [
      'Java 17',
      'Spring Boot 3.3',
      'Spring Security (JWT + RBAC)',
      'JPA / Hibernate & MapStruct',
      'Apache POI 5.2',
      'WebSocket (STOMP / SockJS)',
      'AWS ECS Fargate & ECR',
      'Multi-AZ VPC · API GW · ALB',
      'AWS RDS MySQL Multi-AZ',
      'Amazon ElastiCache Redis',
      'AWS Secrets Manager',
      'AWS SQS · Lambda · SES',
      'AWS Elemental MediaConvert',
      'Amazon S3 & CloudFront + Lambda@Edge',
      'Docker',
      'React 18 · Ant Design · HLS.js',
    ],
    metrics: [
      { label: { vi: 'Tính năng BE sở hữu', en: 'Owned BE Features' }, value: '19+' },
      { label: { vi: 'Endpoints trực tiếp làm', en: 'Owned Endpoints' }, value: '143' },
      { label: { vi: 'Dịch vụ AWS tích hợp', en: 'AWS Services' }, value: '13+' },
      { label: { vi: 'Quy mô nhóm', en: 'Team Size' }, value: '6 (3 BE)' },
    ],
    links: [
      { label: { vi: 'Mã nguồn GitHub (LMS)', en: 'GitHub Repository (LMS)' }, href: 'https://github.com/KokoroRay/LMS' },
    ],
    architecture: {
      viewBox: '0 0 880 370',
      title: {
        vi: 'Kiến trúc AWS Multi-AZ Private Subnet & Event-Driven (LMS Rikkeisoft)',
        en: 'AWS Multi-AZ Private Subnet & Event-Driven Architecture (Rikkeisoft LMS)',
      },
      caption: {
        vi: 'Tách biệt hoàn toàn lưu lượng API Private 2-AZ, gửi email bất đồng bộ và pipeline chuyển mã video HLS qua MediaConvert.',
        en: 'Separates 2-AZ private API traffic, decoupled async email dispatch, and serverless MediaConvert HLS video delivery.',
      },
      nodes: [
        {
          id: 'client',
          label: 'React SPA (S3)',
          sublabel: 'Route 53 · HLS · STOMP',
          tier: 1,
          x: 20,
          y: 146,
          w: 148,
          h: 64,
          accent: 1,
          detail: {
            vi: 'React 18 + Ant Design lưu trên S3, phân phối qua CloudFront; tích hợp Monaco Editor, AntV G6, WebSocket STOMP và trình phát video HLS.js.',
            en: 'React 18 + Ant Design hosted on S3 behind CloudFront, featuring Monaco code editor, AntV G6 graphs, STOMP WebSockets, and HLS.js playback.',
          },
        },
        {
          id: 'edge-gw',
          label: 'API GW & Internal ALB',
          sublabel: 'Route 53 · HTTP API',
          tier: 2,
          x: 204,
          y: 72,
          w: 152,
          h: 64,
          detail: {
            vi: 'Điểm vào công khai duy nhất qua Route 53 → API Gateway (HTTP API) → Internal ALB phân tải cổng 8080 sang 2 Availability Zones.',
            en: 'Single public ingress via Route 53 → API Gateway (HTTP API) → Internal ALB balancing port 8080 across 2 Availability Zones.',
          },
        },
        {
          id: 'cdn',
          label: 'CloudFront + Edge',
          sublabel: 'Lambda@Edge · HLS',
          tier: 2,
          x: 204,
          y: 230,
          w: 152,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Phân phối luồng video HLS 360p–1080p độ trễ thấp toàn cầu kết hợp Lambda@Edge kiểm soát quyền truy cập nội dung.',
            en: 'Globally delivers adaptive HLS 360p–1080p video streams protected by Lambda@Edge access verification.',
          },
        },
        {
          id: 'fargate',
          label: 'ECS Fargate (2 AZs)',
          sublabel: 'Spring Boot · Private',
          tier: 3,
          x: 396,
          y: 72,
          w: 158,
          h: 64,
          accent: 1,
          detail: {
            vi: 'Spring Boot 3.3 / Java 17 đóng gói Docker qua Amazon ECR, chạy rolling deploy không gián đoạn trong Private App Subnets (2 AZs) có NAT Gateways và AWS Secrets Manager.',
            en: 'Spring Boot 3.3 / Java 17 built into Amazon ECR running zero-downtime rolling updates inside 2-AZ Private App Subnets with NAT Gateways and AWS Secrets Manager.',
          },
        },
        {
          id: 'rds-cache',
          label: 'RDS Multi-AZ & Redis',
          sublabel: 'MySQL · ElastiCache',
          tier: 4,
          x: 604,
          y: 22,
          w: 172,
          h: 62,
          detail: {
            vi: 'Amazon RDS MySQL Multi-AZ (Master/Standby) và Amazon ElastiCache Redis (2 AZs) cô lập hoàn toàn trong Private DB/Cache Subnets, đọc secret từ Secrets Manager.',
            en: 'Multi-AZ Amazon RDS MySQL (Master/Standby) and ElastiCache Redis across 2 private subnets, authenticated via AWS Secrets Manager.',
          },
        },
        {
          id: 'sqs-ses',
          label: 'SQS → Lambda → SES',
          sublabel: 'Async Email Pipe',
          tier: 4,
          x: 604,
          y: 124,
          w: 172,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Hàng đợi SQS tách biệt hoàn toàn việc gửi email giao dịch, kích hoạt AWS Lambda và Amazon SES không làm nghẽn API lõi.',
            en: 'Amazon SQS buffers transactional notifications processed asynchronously by AWS Lambda and Amazon SES without blocking core APIs.',
          },
        },
        {
          id: 's3-mediaconvert',
          label: 'S3 → MediaConvert',
          sublabel: 'Lambda · HLS 1080p',
          tier: 4,
          x: 604,
          y: 230,
          w: 172,
          h: 64,
          accent: 1,
          detail: {
            vi: 'Upload video lên S3 source tự kích hoạt AWS Lambda gửi job sang AWS Elemental MediaConvert xuất HLS 360p–1080p ra S3 output cho CloudFront.',
            en: 'S3 source uploads trigger AWS Lambda jobs in AWS Elemental MediaConvert producing adaptive HLS 360p–1080p outputs for CloudFront.',
          },
        },
      ],
      edges: [
        { from: 'client', to: 'edge-gw' },
        { from: 'client', to: 'cdn' },
        { from: 'edge-gw', to: 'fargate' },
        { from: 'fargate', to: 'rds-cache' },
        { from: 'fargate', to: 'sqs-ses' },
        { from: 'fargate', to: 's3-mediaconvert' },
        { from: 's3-mediaconvert', to: 'cdn' },
      ],
    },
  },
  {
    slug: 'biopestcontrol',
    name: 'BioPestControl — Monolith → K3s Microservices & Mobile',
    period: '01/2026 – 07/2026',
    category: 'k8s-microservices',
    role: {
      vi: 'Technical Lead, System Architect & DevOps Engineer',
      en: 'Technical Lead, System Architect & DevOps Engineer',
    },
    organization: {
      vi: 'PRN222 · PRN232 · PRM393 · Đại học FPT Cần Thơ (Nhóm 5–6 thành viên)',
      en: 'PRN222 · PRN232 · PRM393 · FPT University Can Tho (5–6 member team)',
    },
    summary: {
      vi: 'Hành trình nâng cấp hệ thống thương mại & tư vấn thuốc bảo vệ thực vật sinh học từ .NET 8 Monolith (3 UI MVC/Razor/Blazor + SignalR) lên kiến trúc 8 Microservices .NET 8 chạy trên cụm 3 VMs với K3s + HPA (1→8), Kong/Traefik Gateway, Kafka, Redis, MongoDB, Azure SQL và AI chẩn đoán sâu bệnh.',
      en: 'End-to-end architectural evolution of a biological pest-control e-commerce & advisory platform from a .NET 8 3-UI Monolith (MVC/Razor/Blazor + SignalR) into 8 distributed .NET 8 microservices on a 3-VM K3s cluster with HPA (1→8), Kong/Traefik, Kafka, Redis, MongoDB, Azure SQL, and RAG/Vision AI diagnosis.',
    },
    overview: {
      vi: 'Khởi đầu từ kiến trúc Monolith .NET 8 (PRN222, 01–03/2026), mình dẫn dắt việc tái cấu trúc toàn diện thành hệ thống 8 Microservices độc lập (PRN232, 04–07/2026) vận hành trên cụm 3 máy chủ ảo với K3s + Horizontal Pod Autoscaler, Kong Gateway 3.6 + Traefik v3 + Cloudflared, Database-per-Service (7 Azure SQL Serverless + 1 MongoDB), Apache Kafka bất đồng bộ, Redis cache tối ưu N+1, thanh toán PayOS và trợ lý AI nông nghiệp (RAG + Vision). Mình là chủ kho mã nguồn và đóng góp ~83.7% commits ở bản Microservices (164/196) cùng ~61.1% commits ở bản Monolith (113/185), đồng thời phối hợp phát triển ứng dụng di động song song (PRM393).',
      en: 'Starting from a .NET 8 monolithic platform (PRN222, Jan–Mar 2026), I architected and led its full decomposition into 8 independent .NET 8 microservices (PRN232, Apr–Jul 2026) deployed across a 3-VM topology featuring K3s with Horizontal Pod Autoscaling, Cloudflared + Traefik v3 + Kong 3.6 Gateway, Database-per-Service (7 Serverless Azure SQL DBs + 1 MongoDB), Kafka event streaming, Redis caching, PayOS payments, and an AI Agricultural Assistant (RAG + Vision). As repository owner, I authored ~83.7% of commits in the microservices rewrite (164/196) and ~61.1% in the monolith (113/185), alongside contributing to the parallel mobile companion app (PRM393).',
    },
    highlights: [
      {
        vi: 'Phân tách thành công từ Monolith lên 8 ASP.NET Core 8.0 microservices độc lập theo chuẩn Database-per-Service: identity, catalog, inventory, ordering, payment, trading, agri-expert và article (7 Azure SQL Serverless DBs + 1 MongoDB), đi kèm React 19 + TypeScript + Vite 8 SPA song ngữ VI/EN.',
        en: 'Decomposed the monolith into 8 independent ASP.NET Core 8.0 microservices following Database-per-Service (identity, catalog, inventory, ordering, payment, trading, agri-expert, article across 7 Serverless Azure SQL DBs + 1 MongoDB) paired with a bilingual VI/EN React 19 + TypeScript SPA.',
      },
      {
        vi: 'Thiết kế và vận hành hạ tầng cụm 3 VMs: VM1 Gateway (Cloudflared Tunnel → Traefik v3.0 → Kong Gateway 3.6 DB-less), VM2 Compute (K3s namespace biopest với 9 Deployments + HorizontalPodAutoscaler autoscaling/v2 scale 1→8 replicas ở ngưỡng 50% CPU), VM3 Infra (Kafka, Redis, MongoDB, Prometheus, Grafana và Private Docker Registry).',
        en: 'Architected and operated a 3-VM production cluster: VM1 Gateway (Cloudflared Tunnel → Traefik v3.0 → DB-less Kong 3.6), VM2 Compute (K3s running 9 Deployments with autoscaling/v2 HPA scaling 1→8 replicas at 50% CPU), and VM3 Infra (Kafka, Redis, MongoDB, Prometheus, Grafana, and Private Docker Registry).',
      },
      {
        vi: 'Tích hợp luồng sự kiện bất đồng bộ Apache Kafka giữa ordering-service (OrderEventProducer) và inventory-service (KafkaConsumerHostedService manual offset commit trên topic order.placed) để trừ tồn kho tin cậy; bổ sung Redis caching, Response Compression và gọi HTTP song song loại bỏ nút thắt N+1 ở catalog-service.',
        en: 'Implemented Kafka event-driven stock deduction between ordering-service and inventory-service (manual offset commit on topic order.placed), plus Redis caching, Response Compression, and concurrent HTTP fan-out eliminating N+1 queries in catalog-service.',
      },
      {
        vi: 'Xây dựng bộ công cụ chuyên sâu cho nông nghiệp: kiểm tra an toàn hoạt chất (tự động vô hiệu sản phẩm khi hoạt chất bị cấm), máy tính pha liều lượng phun, kiểm tra tương kỵ hoạt chất, dự báo thời tiết phun thuốc kèm BackgroundService pre-warm cache, thanh toán PayOS SDK và AI chẩn đoán sâu bệnh (RAG + Vision camera).',
        en: 'Engineered domain-specific agricultural features: cascading chemical-ban safety enforcement, spray dosage calculator, active-ingredient mixability checker, cached spraying weather advisory, PayOS SDK checkout, and an AI pest/disease assistant (RAG + Vision).',
      },
      {
        vi: 'Tự động hóa triển khai nhiều lớp bằng GitHub Actions (đồng bộ cấu hình VM1/VM3, build & push 9 image lên Registry, cập nhật K8s manifests/HPA và kiểm tra rollout status) cùng Docker Hub build matrix hiện hành.',
        en: 'Automated multi-node CI/CD via GitHub Actions (syncing VM1/VM3 configs, building and pushing 9 container images, applying K8s manifests/HPA, and verifying kubectl rollout status) plus an active Docker Hub matrix workflow.',
      },
    ],
    decisions: [
      {
        problem: {
          vi: 'Ở phiên bản Monolith v1, 3 giao diện (WebMVC, WebRazor, WebBlazor) dùng chung một cơ sở dữ liệu SQL Server khiến việc mở rộng độc lập theo từng phân hệ (như danh mục sản phẩm đọc nhiều hay AI tư vấn nặng tài nguyên) bị bó hẹp.',
          en: 'In v1 Monolith, 3 UI apps (MVC, Razor Pages, Blazor Server) shared one SQL Server instance, preventing independent scaling of read-heavy catalog queries versus compute-heavy AI advisory workloads.',
        },
        solution: {
          vi: 'Tách thành 8 microservices có cơ sở dữ liệu riêng biệt (Azure SQL cho giao dịch, MongoDB cho CMS/bài viết/phản hồi), triển khai trên K3s có HPA độc lập từng service và đặt Kong 3.6 + Traefik v3 định tuyến tập trung.',
          en: 'Split into 8 isolated microservices (Azure SQL for transactional domains, MongoDB for CMS/articles/feedback) on K3s with per-service HPA autoscaling behind declarative Kong 3.6 + Traefik v3 gateways.',
        },
      },
      {
        problem: {
          vi: 'Trừ kho đồng bộ trong lúc đặt hàng dễ gây trễ checkout hoặc sai lệch tồn kho khi dịch vụ kho bận, còn kết nối MongoDB Atlas bị nhà mạng chặn cổng outbound 27017.',
          en: 'Synchronous inventory deduction during checkout risked tight coupling and timeouts, while ISP outbound port-27017 blocking interrupted external MongoDB connectivity.',
        },
        solution: {
          vi: 'Tách trừ tồn kho sang Apache Kafka (topic order.placed với manual offset commit) để đảm bảo an toàn giao dịch, đồng thời tự chủ triển khai MongoDB nội bộ trên VM3 cùng Redis, Kafka và Prometheus/Grafana.',
          en: 'Decoupled stock deduction onto Apache Kafka (topic order.placed with manual offset commits) and self-hosted MongoDB directly on VM3 alongside Redis, Kafka, and Prometheus/Grafana.',
        },
      },
    ],
    techStack: [
      'C# / ASP.NET Core 8.0',
      'Kubernetes (K3s) & HPA',
      'Kong Gateway 3.6',
      'Traefik v3.0 & Cloudflared',
      'Apache Kafka',
      'Redis',
      'Azure SQL Serverless (7 DBs)',
      'MongoDB',
      'React 19 · TypeScript · Vite 8',
      'PayOS SDK',
      'AI RAG & Vision',
      'SignalR & Blazor (v1)',
      'Prometheus & Grafana',
      'GitHub Actions & Jenkins',
      'Docker',
    ],
    metrics: [
      { label: { vi: 'Microservices .NET 8', en: '.NET 8 Microservices' }, value: '8' },
      { label: { vi: 'Autoscaling K3s', en: 'K3s Autoscaling' }, value: 'HPA 1–8' },
      { label: { vi: 'Hạ tầng triển khai', en: 'Cluster Topology' }, value: '3 VMs' },
      { label: { vi: 'Đóng góp PRN232', en: 'PRN232 Commits' }, value: '83.7%' },
    ],
    links: [
      { label: { vi: 'GitHub Microservices (PRN232)', en: 'GitHub Microservices (PRN232)' }, href: 'https://github.com/KokoroRay/PRN232_BioPestControl' },
      { label: { vi: 'GitHub Monolith v1 (PRN222)', en: 'GitHub Monolith v1 (PRN222)' }, href: 'https://github.com/KokoroRay/PRN222_BioPestControl' },
    ],
    architecture: {
      viewBox: '0 0 920 370',
      title: {
        vi: 'Kiến trúc Cụm 3 VMs — K3s Microservices & HPA (BioPestControl v2)',
        en: '3-VM Production Cluster — K3s Microservices & HPA (BioPestControl v2)',
      },
      caption: {
        vi: 'Tách rõ tầng Gateway (VM1), cụm K3s tự động co giãn HPA (VM2), hạ tầng Messaging/Observability (VM3) và Azure SQL.',
        en: 'Separates Gateway ingress (VM1), autoscaling K3s workloads (VM2), messaging/observability infra (VM3), and managed Azure SQL.',
      },
      nodes: [
        {
          id: 'clients',
          label: 'React 19 SPA',
          sublabel: 'Customer · Staff · Admin',
          tier: 1,
          x: 16,
          y: 150,
          w: 164,
          h: 64,
          accent: 1,
          detail: {
            vi: 'React 19 + TypeScript + Vite 8 (song ngữ VI/EN) phục vụ 3 cổng Khách hàng, Nhân viên, Quản trị cùng tiện ích AI Camera chẩn đoán sâu bệnh.',
            en: 'Bilingual VI/EN React 19 + TypeScript + Vite 8 SPA serving Customer, Staff, and Admin portals with an embedded AI Camera diagnosis widget.',
          },
        },
        {
          id: 'vm1-gw',
          label: 'VM1 · Gateway',
          sublabel: 'Traefik v3 · Kong 3.6',
          tier: 2,
          x: 214,
          y: 150,
          w: 164,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Cloudflared Tunnel → Traefik v3.0 phân tách /api và / → Kong Gateway 3.6 (declarative DB-less) định tuyến toàn bộ 8 microservices cùng CORS plugin tập trung.',
            en: 'Cloudflared Tunnel → Traefik v3.0 splitting /api vs / → declarative DB-less Kong 3.6 routing all 8 microservices with unified CORS policy.',
          },
        },
        {
          id: 'vm2-core',
          label: 'VM2 · K3s Core (6)',
          sublabel: 'Order · Catalog · PayOS',
          tier: 3,
          x: 416,
          y: 44,
          w: 184,
          h: 64,
          accent: 1,
          detail: {
            vi: 'Các dịch vụ thương mại cốt lõi (.NET 8): identity, catalog, ordering, inventory, payment (PayOS) và trading — gắn HorizontalPodAutoscaler scale 1→8 pods ở 50% CPU.',
            en: 'Core commerce .NET 8 services (identity, catalog, ordering, inventory, payment with PayOS, trading) backed by HPA scaling 1→8 replicas at 50% CPU.',
          },
        },
        {
          id: 'vm2-domain',
          label: 'VM2 · K3s AI & CMS',
          sublabel: 'Agri-AI · Article · HPA',
          tier: 3,
          x: 416,
          y: 256,
          w: 184,
          h: 64,
          detail: {
            vi: 'agri-expert-service (an toàn hóa chất, tính liều lượng, tương kỵ, thời tiết, AI RAG/Vision) và article-service (CMS tin tức, phản hồi) chạy độc lập trong namespace biopest.',
            en: 'agri-expert-service (chemical safety, dosage/mixability calculators, weather, AI RAG/Vision) and article-service (CMS & feedback) isolated in namespace biopest.',
          },
        },
        {
          id: 'azure-sql',
          label: 'Azure SQL (7 DBs)',
          sublabel: 'Serverless · DB-per-Svc',
          tier: 4,
          x: 648,
          y: 28,
          w: 176,
          h: 62,
          accent: 1,
          detail: {
            vi: '7 cơ sở dữ liệu Azure SQL Serverless độc lập cho 7 dịch vụ giao dịch, đảm bảo tách biệt hoàn toàn schema và dữ liệu.',
            en: '7 dedicated Serverless Azure SQL databases enforcing strict Database-per-Service schema isolation.',
          },
        },
        {
          id: 'vm3-data',
          label: 'VM3 · Data & Bus',
          sublabel: 'Kafka · Redis · MongoDB',
          tier: 4,
          x: 648,
          y: 150,
          w: 176,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Apache Kafka (topic order.placed), Redis cache (Catalog & Trading), MongoDB (Article CMS) và Private Docker Registry phục vụ CI/CD.',
            en: 'Apache Kafka (order.placed events), Redis cache (Catalog & Trading), self-hosted MongoDB (Article CMS), and Private Docker Registry.',
          },
        },
        {
          id: 'vm3-obs',
          label: 'VM3 · Monitoring',
          sublabel: 'Prometheus · Grafana',
          tier: 4,
          x: 648,
          y: 264,
          w: 176,
          h: 62,
          detail: {
            vi: 'Prometheus thu thập metrics chu kỳ 15 giây kết hợp Grafana theo dõi tải CPU/RAM kích hoạt HPA và sức khỏe toàn cụm 3 VMs.',
            en: 'Prometheus (15s scrape interval) paired with Grafana dashboards tracking CPU/RAM utilization, HPA scaling triggers, and 3-VM cluster health.',
          },
        },
      ],
      edges: [
        { from: 'clients', to: 'vm1-gw' },
        { from: 'vm1-gw', to: 'vm2-core' },
        { from: 'vm1-gw', to: 'vm2-domain' },
        { from: 'vm2-core', to: 'azure-sql' },
        { from: 'vm2-domain', to: 'azure-sql' },
        { from: 'vm2-core', to: 'vm3-data' },
        { from: 'vm2-domain', to: 'vm3-data' },
        { from: 'vm2-core', to: 'vm3-obs' },
        { from: 'vm2-domain', to: 'vm3-obs' },
      ],
    },
    upgradesHeading: {
      vi: '3 Giai đoạn Tiến hóa Kiến trúc BioPestControl (01/2026 – 07/2026)',
      en: '3-Phase BioPestControl Architectural Evolution (Jan – Jul 2026)',
    },
    upgradesSubtitle: {
      vi: 'Minh chứng năng lực chuyển đổi một sản phẩm thực tế từ đơn khối sang hệ thống phân tán chịu tải và đa nền tảng.',
      en: 'Demonstrating the full engineering journey from a single-database monolith to an autoscaling distributed system and mobile companion.',
    },
    upgrades: [
      {
        badge: 'Phase 1 · 01–03/2026',
        title: {
          vi: 'Nền tảng Monolith .NET 8 (PRN222 · 3 Cổng UI & SignalR)',
          en: '.NET 8 Monolith Foundation (PRN222 · 3 UI Portals & SignalR)',
        },
        summary: {
          vi: 'Kiến trúc 3 tầng (DAL/BLL + 3 ứng dụng ASP.NET Core MVC, Razor Pages, Blazor Server) chia sẻ DI, tích hợp cập nhật thời gian thực SignalR.',
          en: '3-layer monolith uniting Customer MVC, Staff Razor Pages, and Admin Blazor Server portals with real-time SignalR hubs.',
        },
        details: [
          {
            vi: '2 SignalR hubs (PaymentHub & RevenueHub) cập nhật trạng thái đơn hàng PayOS và biểu đồ doanh thu Admin tức thời; BackgroundService tự làm mới cache thời tiết mỗi 15 phút.',
            en: 'Two SignalR hubs (PaymentHub & RevenueHub) pushing live PayOS order updates and Admin revenue charts, plus a BackgroundService pre-warming weather cache every 15 minutes.',
          },
          {
            vi: '28 EF Core models, 29 migrations trên SQL Server, 3 Dockerfile multi-stage + Docker Compose + Jenkinsfile CI/CD; đóng góp 113/185 commits (61.1%).',
            en: '28 EF Core models, 29 SQL Server migrations, 3 multi-stage Dockerfiles + Docker Compose + Jenkinsfile CI/CD; authored 113/185 commits (61.1%).',
          },
        ],
        tags: ['.NET 8', 'MVC · Razor · Blazor', 'SignalR', 'EF Core', 'Jenkins'],
      },
      {
        badge: 'Phase 2 · 04–07/2026',
        title: {
          vi: 'Tái kiến trúc 8 Microservices trên Cụm K3s (PRN232)',
          en: '8-Microservice K3s Distributed Rewrite (PRN232)',
        },
        summary: {
          vi: 'Chuyển đổi toàn bộ nghiệp vụ sang 8 dịch vụ độc lập, tách Frontend thành React 19 SPA và vận hành cụm 3 VMs có HPA autoscaling.',
          en: 'Full decomposition into 8 independent services, decoupled React 19 SPA, and 3-VM K3s production operations with HPA.',
        },
        details: [
          {
            vi: 'Database-per-Service (7 Azure SQL + 1 MongoDB), Kafka trừ kho bất đồng bộ, Redis cache loại bỏ N+1, Kong 3.6 + Traefik v3 + Cloudflared và K3s HPA (1→8 pods).',
            en: 'Database-per-Service (7 Azure SQL + 1 MongoDB), Kafka async stock deduction, Redis N+1 optimization, Kong 3.6 + Traefik v3 + Cloudflared, and K3s HPA (1→8 pods).',
          },
          {
            vi: 'Tích hợp AI Agricultural Assistant (RAG + Vision nhận diện sâu bệnh qua ảnh chụp) và PayOS SDK; đóng góp 164/196 commits (~83.7%).',
            en: 'Built the AI Agricultural Assistant (RAG + Vision crop/pest diagnosis) and PayOS SDK checkout; authored 164/196 commits (~83.7%).',
          },
        ],
        tags: ['8 Microservices', 'K3s + HPA', 'Kong & Traefik', 'Kafka & Redis', 'AI RAG/Vision'],
      },
      {
        badge: 'Companion · 05–07/2026',
        title: {
          vi: 'Ứng dụng Di động Song song (PRM393)',
          en: 'Parallel Mobile Companion App (PRM393)',
        },
        summary: {
          vi: 'Phát triển song song ứng dụng di động cùng hệ sinh thái BioPestControl (42 màn hình, 19 phân hệ) chia sẻ danh mục 160 sản phẩm sinh học.',
          en: 'Built in parallel across the BioPestControl ecosystem (42 screens, 19 modules) sharing the 160-product biological catalog.',
        },
        details: [
          {
            vi: 'Kiến trúc Clean Architecture + BLoC kết hợp SQLite local-first và Firebase Auth / Cloud Firestore, tích hợp PayOS QR và bản đồ OpenStreetMap/OSRM.',
            en: 'Clean Architecture + BLoC combining local-first SQLite with Firebase Auth/Firestore, PayOS QR payments, and OpenStreetMap/OSRM routing.',
          },
          {
            vi: 'Trực tiếp phát triển 3 module quản trị lõi trên Cloud Firestore: Manage Staff, Manage Profile và Manage Customer (kho mã nguồn nhóm riêng tư).',
            en: 'Delivered 3 core Cloud Firestore modules: Manage Staff, Manage Profile, and Manage Customer (private team repository).',
          },
        ],
        tags: ['Clean Architecture', 'Firebase & SQLite', 'PayOS QR', '160-Product Catalog'],
      },
    ],
  },
  {
    slug: 'orcha-aws-serverless',
    name: 'OrchaWeb — AWS Serverless E-Commerce (Go)',
    period: '01/2026 – 06/2026',
    category: 'aws-cloud',
    role: {
      vi: 'Sole Full-Stack & AWS Serverless Engineer (100% Kỹ thuật)',
      en: 'Sole Full-Stack & AWS Serverless Engineer (100% Ownership)',
    },
    organization: {
      vi: 'Dự án Khởi nghiệp Kinh tế Tuần hoàn EXE101 · orcha.io.vn',
      en: 'Circular-Economy Startup EXE101 · orcha.io.vn',
    },
    summary: {
      vi: 'Nền tảng thương mại điện tử bán đồ uống lên men postbiotic & phân bón sinh học chạy thực tế tại orcha.io.vn, vận hành 100% trên kiến trúc AWS Serverless với 8 Go Lambda functions, 28 API Gateway endpoints, 6 bảng DynamoDB và AWS SAM GitOps.',
      en: 'Live circular-economy e-commerce platform (orcha.io.vn) for fermented postbiotic beverages and bio-fertilizers, built 100% solo on AWS Serverless with 8 Go Lambda functions, 28 API Gateway endpoints, 6 DynamoDB tables, Cognito, and AWS SAM GitOps.',
    },
    overview: {
      vi: 'Trong đội khởi nghiệp 5 thành viên (EXE101), mình phụ trách 100% mảng kỹ thuật & hạ tầng đám mây (54/54 commits) xây dựng OrchaWeb (https://orcha.io.vn) theo mô hình AWS Serverless pay-per-use tối ưu chi phí vận hành cho startup. Toàn bộ Backend viết bằng Go chạy trên AWS Lambda (provided.al2023), quản lý hạ tầng bằng AWS SAM / CloudFormation triển khai nghiêm ngặt theo GitOps (GitHub Actions), tích hợp Amazon Cognito + Google OAuth 2.0, thanh toán PayOS, email xác nhận tự động qua Amazon SES và giao diện quản trị Recharts song ngữ VI/EN. Quá trình thực chiến dự án này cùng kỳ OJT Rikkeisoft và dự án outsource EcobrickWeb là nền tảng trực tiếp giúp mình chinh phục chứng chỉ AWS DVA-C02 (03/2026).',
      en: 'Within a 5-member startup team (EXE101), I held 100% technical ownership (54/54 commits) building OrchaWeb (https://orcha.io.vn) on a cost-efficient pay-per-use AWS Serverless architecture. The entire backend runs in Go on AWS Lambda (provided.al2023), provisioned strictly via AWS SAM / CloudFormation GitOps (GitHub Actions), integrating Amazon Cognito + Google OAuth 2.0, PayOS payments, automated Amazon SES confirmation emails, and a bilingual VI/EN React 19 + Recharts Admin Dashboard. Shipping OrchaWeb and EcobrickWeb alongside the Rikkeisoft OJT directly fueled earning my AWS DVA-C02 certification in March 2026.',
    },
    highlights: [
      {
        vi: 'Thiết kế và triển khai 8 AWS Lambda functions viết bằng Go 1.21 (provided.al2023, 128 MB RAM) phục vụ 28 REST endpoints trên Amazon API Gateway (products, categories, orders, cart, feedback, users, upload, payment).',
        en: 'Engineered 8 Go 1.21 AWS Lambda functions (provided.al2023, 128 MB RAM) serving 28 Amazon API Gateway REST endpoints across products, categories, orders, cart, feedback, users, media uploads, and payments.',
      },
      {
        vi: 'Thiết kế tầng dữ liệu NoSQL trên 6 bảng Amazon DynamoDB (chế độ PAY_PER_REQUEST) kèm 6 Global Secondary Indexes (GSIs) tối ưu truy vấn theo danh mục, người dùng và trạng thái đơn hàng.',
        en: 'Modeled NoSQL persistence across 6 on-demand Amazon DynamoDB tables (PAY_PER_REQUEST) with 6 Global Secondary Indexes (GSIs) optimized for catalog, user, and order-status access patterns.',
      },
      {
        vi: 'Xây dựng xác thực tập trung qua Amazon Cognito User Pool (Email/Password + xác minh mã OTP + Google OAuth 2.0 popup) và phân quyền Admin RBAC bằng cognito:groups thực thi đồng bộ tại API Gateway Authorizer lẫn Go Lambda.',
        en: 'Implemented identity and RBAC via Amazon Cognito User Pools (email verification + Google OAuth 2.0 popup exchange) enforcing cognito:groups Admin authorization across both API Gateway Authorizers and Go Lambdas.',
      },
      {
        vi: 'Tích hợp cổng thanh toán PayOS (payos-lib-golang: tạo/xác thực/hủy giao dịch, chống trùng lặp và chuyển đổi linh hoạt sang COD), gửi email xác nhận HTML tự động qua Amazon SES, upload ảnh ký SHA-1 lên Cloudinary và AI ChatBox tư vấn 24/7.',
        en: 'Integrated PayOS (Go SDK with duplicate-payment protection and COD fallback), automated Amazon SES HTML order confirmations, SHA-1 signed Cloudinary uploads, and a 24/7 AI product advisory ChatBox.',
      },
      {
        vi: 'Chuẩn hóa 100% hạ tầng thành mã (IaC) bằng AWS SAM / CloudFormation (template.yaml) và 3 pipeline GitHub Actions GitOps: PR build/verify, tự động sam build + sam deploy lên AWS và xuất bản React 19 SPA ra tên miền orcha.io.vn.',
        en: 'Codified 100% of cloud infrastructure in AWS SAM / CloudFormation (template.yaml) enforced by 3 GitHub Actions GitOps pipelines: PR verification, automated sam build/deploy, and React 19 SPA delivery to orcha.io.vn.',
      },
    ],
    decisions: [
      {
        problem: {
          vi: 'Startup sinh viên không có ngân sách duy trì máy chủ 24/7 nhưng vẫn cần website bán hàng có xác thực an toàn, thanh toán trực tuyến, email tự động và chịu được đợt truy cập tăng đột biến khi chạy chiến dịch.',
          en: 'A student startup needed zero idle server cost while supporting secure auth, online payments, transactional emails, and sudden promotional traffic bursts.',
        },
        solution: {
          vi: 'Chọn kiến trúc AWS Serverless thuần túy (Go Lambda khởi động siêu nhanh + DynamoDB PAY_PER_REQUEST + Cognito + SES + AWS SAM GitOps), đưa chi phí lúc nhàn rỗi về gần bằng 0 nhưng vẫn tự động co giãn tức thì.',
          en: 'Adopted pure AWS Serverless (fast cold-start Go Lambdas + on-demand DynamoDB + Cognito + SES + AWS SAM GitOps), driving idle infrastructure cost near zero while scaling seamlessly on demand.',
        },
      },
    ],
    techStack: [
      'Golang (AWS Lambda)',
      'AWS SAM & CloudFormation',
      'Amazon API Gateway',
      'Amazon DynamoDB (6 Tables / 6 GSIs)',
      'Amazon Cognito & Google OAuth',
      'Amazon SES',
      'PayOS Go SDK',
      'Cloudinary',
      'React 19 · TypeScript · Vite',
      'Recharts',
      'GitHub Actions (GitOps)',
    ],
    metrics: [
      { label: { vi: 'Go Lambda Functions', en: 'Go Lambda Functions' }, value: '8' },
      { label: { vi: 'API Gateway Routes', en: 'API Gateway Routes' }, value: '28' },
      { label: { vi: 'Bảng DynamoDB / GSI', en: 'DynamoDB / GSIs' }, value: '6 / 6' },
      { label: { vi: 'Quyền sở hữu kỹ thuật', en: 'Engineering Share' }, value: '100% Solo' },
    ],
    links: [
      { label: { vi: 'OrchaWeb Live (orcha.io.vn)', en: 'OrchaWeb Live (orcha.io.vn)' }, href: 'https://orcha.io.vn' },
      { label: { vi: 'GitHub OrchaWeb', en: 'GitHub OrchaWeb' }, href: 'https://github.com/KokoroRay/OrchaWeb' },
    ],
    architecture: {
      viewBox: '0 0 880 350',
      title: {
        vi: 'Kiến trúc AWS Serverless & GitOps (OrchaWeb — orcha.io.vn)',
        en: 'AWS Serverless & SAM GitOps Architecture (OrchaWeb — orcha.io.vn)',
      },
      caption: {
        vi: 'Toàn bộ backend Go Lambda và tài nguyên AWS được định nghĩa bằng AWS SAM và triển khai tự động qua GitHub Actions.',
        en: 'All Go Lambdas and cloud resources are codified via AWS SAM and deployed automatically through GitHub Actions GitOps.',
      },
      nodes: [
        {
          id: 'spa',
          label: 'React 19 SPA',
          sublabel: 'orcha.io.vn · VI/EN',
          tier: 1,
          x: 20,
          y: 138,
          w: 146,
          h: 64,
          accent: 1,
          detail: {
            vi: 'React 19 + TypeScript + Recharts Admin Dashboard (6 tabs) triển khai tự động qua GitHub Actions ra tên miền tùy chỉnh orcha.io.vn.',
            en: 'React 19 + TypeScript + 6-tab Recharts Admin Dashboard automatically published via GitHub Actions to custom domain orcha.io.vn.',
          },
        },
        {
          id: 'apigw',
          label: 'API Gateway + Cognito',
          sublabel: '28 REST · OAuth 2.0',
          tier: 2,
          x: 204,
          y: 138,
          w: 158,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Amazon API Gateway (prod stage) bảo vệ bằng Cognito Authorizer hỗ trợ Email/OTP, Google OAuth 2.0 popup và phân quyền cognito:groups.',
            en: 'Amazon API Gateway (prod stage) guarded by Cognito Authorizer supporting Email/OTP, Google OAuth 2.0 popup exchange, and cognito:groups RBAC.',
          },
        },
        {
          id: 'lambdas',
          label: '8 Go AWS Lambdas',
          sublabel: 'provided.al2023 · SAM',
          tier: 3,
          x: 404,
          y: 138,
          w: 162,
          h: 64,
          accent: 1,
          detail: {
            vi: '8 hàm Go độc lập (products, categories, orders, cart, feedback, users, upload, payment) triển khai bằng AWS SAM / CloudFormation GitOps.',
            en: '8 independent Go functions (products, categories, orders, cart, feedback, users, upload, payment) provisioned via AWS SAM / CloudFormation GitOps.',
          },
        },
        {
          id: 'ddb',
          label: 'Amazon DynamoDB',
          sublabel: '6 Tables · 6 GSIs',
          tier: 4,
          x: 620,
          y: 26,
          w: 170,
          h: 62,
          accent: 1,
          detail: {
            vi: '6 bảng NoSQL on-demand (PAY_PER_REQUEST) cho products, categories, orders, cart, feedback và users cùng 6 Global Secondary Indexes.',
            en: '6 on-demand NoSQL tables (PAY_PER_REQUEST) for products, categories, orders, cart, feedback, and users with 6 Global Secondary Indexes.',
          },
        },
        {
          id: 'ses-pay',
          label: 'SES · PayOS · Media',
          sublabel: 'Email · Payment · CDN',
          tier: 4,
          x: 620,
          y: 138,
          w: 170,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Amazon SES gửi email xác nhận đơn HTML, PayOS Go SDK xử lý thanh toán trực tuyến và Cloudinary lưu trữ ảnh sản phẩm ký SHA-1.',
            en: 'Amazon SES dispatches HTML order confirmations, PayOS Go SDK handles online checkout, and Cloudinary manages SHA-1 signed product images.',
          },
        },
        {
          id: 'gitops',
          label: 'GitHub Actions GitOps',
          sublabel: 'SAM Deploy · CI Verify',
          tier: 4,
          x: 620,
          y: 248,
          w: 170,
          h: 62,
          detail: {
            vi: '3 workflows kiểm tra TypeScript/Go trên PR, chạy sam build & sam deploy tự động lên ap-southeast-1 và phát hành Frontend không cần thao tác tay.',
            en: '3 workflows verifying TypeScript/Go builds on PRs, running automated sam build/deploy to ap-southeast-1, and publishing the frontend.',
          },
        },
      ],
      edges: [
        { from: 'spa', to: 'apigw' },
        { from: 'apigw', to: 'lambdas' },
        { from: 'lambdas', to: 'ddb' },
        { from: 'lambdas', to: 'ses-pay' },
        { from: 'gitops', to: 'lambdas' },
      ],
    },
  },
  {
    slug: 'chillstore',
    name: 'ChillStore — E-Commerce Platform',
    period: '05/2025 – 08/2025',
    category: 'backend-fullstack',
    role: {
      vi: 'Team Leader & Core Full-Stack Developer (Nhóm 5 thành viên · #1 Đóng góp)',
      en: 'Team Leader & Core Full-Stack Developer (5-member team · #1 Contributor)',
    },
    organization: {
      vi: 'Dự án SWP391 · Đại học FPT Cần Thơ',
      en: 'SWP391 Project · FPT University Can Tho',
    },
    summary: {
      vi: 'Dự án Spring Boot đầu tiên: nền tảng thương mại điện tử thiết bị điện lạnh gồm 3 phân hệ Admin/Staff/Customer, Spring Security 6 + Google OAuth2/OIDC, VNPay HMAC-SHA512, bảng phân tích doanh thu YoY/Pareto và Docker.',
      en: 'First Spring Boot platform: 3-portal home appliance e-commerce system (Admin/Staff/Customer) featuring Spring Security 6 + Google OAuth2/OIDC, VNPay HMAC-SHA512 payments, YoY/Pareto revenue analytics, and Docker CI.',
    },
    overview: {
      vi: 'Xây dựng hệ thống thương mại điện tử hoàn chỉnh với Java 17, Spring Boot 3.5.0 và Microsoft SQL Server (28 bảng, 138 tệp Java, 89 mẫu Thymeleaf). Mình dẫn dắt nhóm 5 thành viên và trực tiếp đóng góp nhiều nhất (287/800 commits — 35.9%), phụ trách kiến trúc phân lớp, luồng xác thực Spring Security 6 / Google OAuth2 / Email OTP, bảng điều khiển phân tích doanh thu Admin, cổng thanh toán VNPay và đóng gói Docker tối ưu bộ nhớ.',
      en: 'Built a complete appliance e-commerce platform using Java 17, Spring Boot 3.5.0, and Microsoft SQL Server (28 tables, 138 Java source files, 89 Thymeleaf views). I led the 5-developer team as #1 contributor (287/800 commits — 35.9%), owning the layered architecture, Spring Security 6 / Google OAuth2 / Email OTP auth, Admin Revenue Analytics dashboard, VNPay integration, and low-RAM Dockerization.',
    },
    highlights: [
      {
        vi: 'Thiết kế và triển khai xác thực đa lớp cho 3 vai trò (Admin, Staff, Customer) bằng Spring Security 6 (session/BCrypt/CSRF), đăng nhập Google OAuth2/OIDC và luồng quên mật khẩu gửi Email OTP lưu tạm qua Caffeine Cache (TTL 5 phút).',
        en: 'Implemented multi-role security across Admin, Staff, and Customer portals with Spring Security 6 (sessions, BCrypt, CSRF), Google OAuth2/OIDC sign-in, and Email OTP password reset backed by Caffeine Cache (5-minute TTL).',
      },
      {
        vi: 'Xây dựng Admin Revenue & Analytics Dashboard tính toán doanh thu gộp/ròng, AOV, tỷ lệ hủy đơn, biên lợi nhuận gộp, so sánh kỳ trước & YoY, phân bổ theo danh mục/khu vực và dữ liệu Pareto.',
        en: 'Engineered the Admin Revenue & Analytics Dashboard delivering Gross/Net revenue, AOV, cancellation rate, gross margin, period-over-period & YoY comparisons, category/region breakdowns, and Pareto analytics.',
      },
      {
        vi: 'Tích hợp cổng thanh toán trực tuyến VNPay (ký HMAC-SHA512, xử lý return callback & IPN xác thực giao dịch) cùng COD và quản lý nhập/xuất kho Excel qua Apache POI 5.2.3.',
        en: 'Integrated VNPay online checkout (HMAC-SHA512 signed URLs, verified return callbacks & IPN) alongside COD and Apache POI 5.2.3 Excel warehouse bulk import/export.',
      },
      {
        vi: 'Đóng gói multi-stage Docker image tối ưu RAM thấp (-Xmx96m, non-root JRE, lazy initialization) kết hợp Docker Compose (SQL Server 2022) và GitHub Actions build/push Docker Hub.',
        en: 'Packaged low-RAM multi-stage Docker images (-Xmx96m, non-root JRE, lazy initialization) paired with Docker Compose (SQL Server 2022) and GitHub Actions Docker Hub publishing.',
      },
    ],
    decisions: [
      {
        problem: {
          vi: 'Môi trường cục bộ không đồng nhất giữa 5 thành viên dễ gây lỗi kết nối SQL Server và lệch cấu hình Spring Security, đồng thời cần cơ chế quản lý mã OTP ngắn hạn gọn nhẹ không tốn thêm dịch vụ ngoài.',
          en: 'Inconsistent local setups across 5 developers caused SQL Server and security configuration drift, while OTP reset codes needed lightweight TTL expiration without extra infrastructure.',
        },
        solution: {
          vi: 'Chuẩn hóa quy trình bằng Docker Compose + code review theo nhánh tính năng và dùng Caffeine Cache cục bộ (TTL 5 phút, giới hạn 1,000 bản ghi) chuyên biệt cho xác thực OTP.',
          en: 'Standardized environments with Docker Compose and branch code reviews, using a bounded local Caffeine Cache (5-min TTL, 1,000-entry cap) strictly for short-lived OTP verification.',
        },
      },
    ],
    techStack: [
      'Java 17',
      'Spring Boot 3.5',
      'Spring Security 6 & OAuth2',
      'Spring Data JPA & MapStruct',
      'Caffeine Cache (OTP)',
      'VNPay API (HMAC-SHA512)',
      'Apache POI 5.2',
      'SQL Server',
      'Thymeleaf',
      'Docker & GitHub Actions',
    ],
    metrics: [
      { label: { vi: 'Quy mô nhóm', en: 'Team Size' }, value: '5 Devs' },
      { label: { vi: 'Đóng góp Git', en: 'Git Commits' }, value: '287 / 800' },
      { label: { vi: 'Cơ sở dữ liệu', en: 'SQL Tables' }, value: '28 Tables' },
      { label: { vi: 'GitHub Stars', en: 'GitHub Stars' }, value: '3 ★' },
    ],
    links: [
      { label: { vi: 'GitHub ChillStore', en: 'GitHub ChillStore' }, href: 'https://github.com/KokoroRay/ChillStore' },
    ],
  },
  {
    slug: 'antigravity-animation',
    name: 'Antigravity Startup Animation & Live Wallpaper',
    period: '10/2026',
    category: 'creative-tooling',
    role: {
      vi: 'Author & Creative Tooling Developer',
      en: 'Author & Creative Tooling Developer',
    },
    organization: {
      vi: 'Dự án mã nguồn mở cá nhân · GitHub @KokoroRay',
      en: 'Open-Source Personal Project · GitHub @KokoroRay',
    },
    summary: {
      vi: 'Bộ công cụ hoạt cảnh khởi động và live wallpaper cho IDE tích hợp Chrome DevTools Protocol (CDP), IndexedDB, thuật toán vector hóa nét vẽ và bộ unit test tự động.',
      en: 'Cinematic IDE startup animation & live wallpaper tool integrating Chrome DevTools Protocol (CDP), browser IndexedDB storage, contour vectorization, and automated unit tests.',
    },
    overview: {
      vi: 'Dự án thể hiện niềm yêu thích kỹ thuật chuyển động giao diện: xây dựng một preview server cục bộ không phụ thuộc thư viện nặng (zero-dependency Node.js ESM), thuật toán vector hóa đường viền artwork, lưu trữ video MP4/WebM ngay trong IndexedDB và tích hợp launcher CDP an toàn trên Windows.',
      en: 'A creative engineering showcase built with zero external runtime dependencies in Node.js ESM: includes a local preview server, artwork outline vectorization, local IndexedDB media customization, and a guarded Chrome DevTools Protocol (CDP) Windows launcher.',
    },
    highlights: [
      {
        vi: 'Không cần cài package npm cho trình xem trước và bộ kiểm thử — viết thuần ES Modules, HTML5 Video/Canvas và CSS.',
        en: 'Zero external npm runtime dependencies for both preview server and unit test suite — pure ES Modules, Canvas, and CSS.',
      },
      {
        vi: 'Xây dựng hộp thoại tùy chỉnh media (MP4/WebM/Artwork) lưu cục bộ trong IndexedDB kèm preset đồng bộ bảng màu tự động từ video.',
        en: 'Built an in-app customization dialog persisting user MP4/WebM/artwork locally in IndexedDB with automatic video color extraction.',
      },
      {
        vi: 'Viết bộ unit test tự động kiểm tra nhận diện cửa sổ CDP, bảo vệ local socket, cú pháp script tiêm vào và thuật toán vector hóa đường viền.',
        en: 'Authored automated unit tests validating CDP window discovery, local socket guards, injected script syntax, and outline vectorization.',
      },
    ],
    decisions: [
      {
        problem: {
          vi: 'Tùy chỉnh video dung lượng lớn không thể đưa lên server ngoài hoặc lưu trong localStorage giới hạn 5MB.',
          en: 'Custom MP4/WebM wallpapers exceed localStorage quotas and should never require external cloud uploads.',
        },
        solution: {
          vi: 'Lưu trữ nhị phân hoàn toàn cục bộ trong IndexedDB và phục vụ tức thì qua object URL ngay khi khởi động.',
          en: 'Persisted media blobs locally in IndexedDB and mounted them instantly via object URLs at boot.',
        },
      },
    ],
    techStack: ['JavaScript (ESM)', 'Node.js', 'Chrome DevTools Protocol', 'IndexedDB', 'Canvas & CSS Motion', 'Unit Testing'],
    metrics: [
      { label: { vi: 'Runtime Deps', en: 'Runtime Deps' }, value: '0' },
      { label: { vi: 'Giao thức', en: 'Protocol' }, value: 'CDP' },
      { label: { vi: 'Lưu trữ Media', en: 'Media Store' }, value: 'IndexedDB' },
      { label: { vi: 'Giấy phép', en: 'License' }, value: 'MIT' },
    ],
    links: [
      {
        label: { vi: 'GitHub animation-antigravity', en: 'GitHub animation-antigravity' },
        href: 'https://github.com/KokoroRay/animation-antigravity',
      },
    ],
  },
];

export const OUTSOURCE_PROJECTS: OutsourceProject[] = [
  {
    id: 'ecobrick-web',
    name: 'EcobrickWeb — Plastic Reward Platform',
    period: '02/2026 – 05/2026',
    role: {
      vi: 'Outsource · Full-Stack & AWS Serverless Engineer',
      en: 'Outsource · Full-Stack & AWS Serverless Engineer',
    },
    summary: {
      vi: 'Nền tảng thu gom nhựa tái chế đổi điểm nhận voucher xây dựng trên kiến trúc AWS Serverless tương đồng OrchaWeb nhưng tùy biến chuyên biệt cho quy trình quét mã QR đổi thưởng và quản trị chiến dịch.',
      en: 'Plastic-recycling reward platform engineered on an AWS Serverless architecture tailored from OrchaWeb with DynamoDB Single-Table Design, QR code redemption flows, and an Admin campaign dashboard.',
    },
    highlights: [
      {
        vi: 'Backend AWS Serverless viết bằng Go trên AWS Lambda (runtime provided.al2023, kiến trúc arm64) sau Amazon API Gateway + Amazon Cognito Authorizer và Amazon DynamoDB (Single-Table Design PK/SK).',
        en: 'Go AWS Lambda backend (provided.al2023 on arm64) behind API Gateway + Cognito Authorizer and DynamoDB Single-Table Design (PK/SK).',
      },
      {
        vi: 'Frontend React 19 + TypeScript + Vite tích hợp aws-amplify và thư viện quét/tạo mã QR trực tiếp (html5-qrcode & qrcode.react) phục vụ tích điểm và đổi voucher thời gian thực.',
        en: 'React 19 + TypeScript + Vite frontend integrating aws-amplify and live QR scanning/generation (html5-qrcode & qrcode.react) for real-time points & voucher redemption.',
      },
      {
        vi: 'Tự động hóa hoàn toàn bằng AWS SAM / CloudFormation và GitHub Actions GitOps, phân phối qua S3/CloudFront & GitHub Pages.',
        en: 'Fully automated via AWS SAM / CloudFormation and GitHub Actions GitOps pipelines.',
      },
    ],
    techStack: ['Go Lambda (arm64)', 'AWS SAM / CloudFormation', 'DynamoDB Single-Table', 'Amazon Cognito', 'React 19 · TypeScript', 'QR Code'],
    liveHref: 'https://kokororay.github.io/EcobrickWeb/',
    repoHref: 'https://github.com/KokoroRay/EcobrickWeb',
  },
  {
    id: 'uibrage',
    name: 'UIbrage — Digital Asset Marketplace & Community',
    period: '04/2026 – 07/2026',
    role: {
      vi: 'Outsource · Full-Stack Developer',
      en: 'Outsource · Full-Stack Developer',
    },
    summary: {
      vi: 'Nền tảng chợ tài nguyên số & cộng đồng sáng tạo (marketplace, tải lên/mua bán tài sản số, bài viết cộng đồng, nhắn tin thời gian thực, thanh toán PayOS và trang quản trị).',
      en: 'Digital asset marketplace and creator community supporting asset uploads, checkout, creator earnings, community posts, real-time messaging, PayOS checkout, and admin operations.',
    },
    highlights: [
      {
        vi: 'Xây dựng tầng máy chủ Express 5 (Node.js) với 11 nhóm tuyến API (assets, marketplace payments, community posts/comments, manuals, notifications, admin), xác thực JWT/JWKS và giao tiếp thời gian thực Socket.IO.',
        en: 'Built an Express 5 (Node.js) backend across 11 route modules (assets, payments, community posts/comments, manuals, notifications, admin) with JWT/JWKS auth and Socket.IO real-time messaging.',
      },
      {
        vi: 'Tích hợp cổng thanh toán PayOS, lưu trữ tệp đa phương tiện qua AWS S3 & Cloudinary, và kết hợp dữ liệu MongoDB (Mongoose) / MySQL (Sequelize).',
        en: 'Integrated PayOS online checkout, AWS S3 & Cloudinary asset storage, and hybrid MongoDB (Mongoose) / MySQL (Sequelize) persistence.',
      },
      {
        vi: 'Giao diện React 19 + Vite 8 triển khai thực tế trên Cloudflare Pages (uibrage.pages.dev) với hơn 25 màn hình nghiệp vụ đầy đủ.',
        en: 'React 19 + Vite 8 frontend deployed live on Cloudflare Pages (uibrage.pages.dev) spanning 25+ application views.',
      },
    ],
    techStack: ['React 19 · Vite 8', 'Node.js · Express 5', 'Socket.IO', 'PayOS', 'AWS S3 & Cloudinary', 'MongoDB & MySQL', 'Cloudflare Pages'],
    liveHref: 'https://uibrage.pages.dev',
    repoHref: 'https://github.com/Baonguyennn2/EXE__UIbrage',
  },
];

export const OTHER_REPOS: OtherRepo[] = [
  {
    name: 'convertLinkToQR',
    language: 'TypeScript',
    summary: {
      vi: 'Tiện ích tạo và tùy biến mã QR tức thì xây dựng bằng React 19, TypeScript và Vite.',
      en: 'Instant styled QR code generator built with React 19, TypeScript, and Vite.',
    },
    href: 'https://github.com/KokoroRay/convertLinkToQR',
    tags: ['React 19', 'TypeScript', 'Vite'],
  },
  {
    name: 'Shopflow-E-commerce',
    language: 'C#',
    summary: {
      vi: 'Hệ thống REST API thương mại điện tử xây dựng bằng C# / ASP.NET Core.',
      en: 'E-commerce RESTful API built with C# and ASP.NET Core.',
    },
    href: 'https://github.com/KokoroRay/Shopflow-E-commerce',
    tags: ['C#', 'ASP.NET Core', 'API'],
  },
  {
    name: 'weather-disaster-system',
    language: 'Java',
    stars: 1,
    summary: {
      vi: 'Hệ thống theo dõi và cảnh báo thiên tai thời tiết viết bằng Java.',
      en: 'Weather monitoring and disaster alert system written in Java.',
    },
    href: 'https://github.com/KokoroRay/weather-disaster-system',
    tags: ['Java', 'Backend'],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
