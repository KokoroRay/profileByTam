import type { Bilingual } from '../hooks/useI18n';

export type ProjectCategory = 'all' | 'cloud-microservices' | 'backend-fullstack' | 'devops-iac' | 'creative-tooling';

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
  { id: 'cloud-microservices', label: { vi: 'Cloud & Microservices', en: 'Cloud & Microservices' } },
  { id: 'backend-fullstack', label: { vi: 'Backend & Full-Stack', en: 'Backend & Full-Stack' } },
  { id: 'devops-iac', label: { vi: 'DevOps & IaC', en: 'DevOps & IaC' } },
  { id: 'creative-tooling', label: { vi: 'Công cụ & Hoạt cảnh', en: 'Creative Tooling' } },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'fhub',
    name: 'FHub — Academic Social Network',
    period: '08/2026 – 12/2026',
    category: 'cloud-microservices',
    role: {
      vi: 'Product Owner · Backend & DevOps Engineer',
      en: 'Product Owner · Backend & DevOps Engineer',
    },
    organization: {
      vi: 'Đồ án Tốt nghiệp SEP490_07 · Đại học FPT (Nhóm 5 thành viên)',
      en: 'Graduation Capstone SEP490_07 · FPT University (5-member team)',
    },
    summary: {
      vi: 'Mạng xã hội học thuật kết nối sinh viên 5 cơ sở Đại học FPT, vận hành 10 microservices đa ngôn ngữ trên cụm hybrid-cloud K3s + Proxmox VE.',
      en: 'Academic social network connecting FPT University students across 5 campuses, running 10 polyglot microservices on a hybrid-cloud K3s + Proxmox VE cluster.',
    },
    overview: {
      vi: 'FHub (fhub.com.vn) giải quyết bài toán chia sẻ tri thức học thuật tập trung cho sinh viên FPT trên cả Web (React) và Mobile (React Native) với 20 nhóm tính năng: hỏi đáp, quy trình học tập, đánh giá môn học, tài liệu, điểm Karma, nhắn tin thời gian thực và kiểm duyệt/tìm kiếm AI. Mình đảm nhiệm vai trò Product Owner kiêm kiến trúc & vận hành toàn bộ hạ tầng DevOps và phát triển dịch vụ Backend (.NET/Go).',
      en: 'FHub (fhub.com.vn) unifies academic knowledge sharing for FPT University students across Web (React) and Mobile (React Native) with 20 feature modules: Q&A, study workflows, course reviews, resources, Karma badges, real-time messaging, and AI search/moderation. I served as Product Owner alongside owning the hybrid-cloud DevOps architecture and .NET/Go backend services.',
    },
    highlights: [
      {
        vi: 'Thiết kế và duy trì hạ tầng hybrid-cloud chạy cụm K3s gọn nhẹ trên máy chủ Proxmox VE có tài nguyên giới hạn.',
        en: 'Architected and maintained a hybrid-cloud infrastructure hosting a lightweight K3s cluster on a resource-constrained Proxmox VE server.',
      },
      {
        vi: 'Container hóa và điều phối 10 microservices đa ngôn ngữ (.NET, Go, Python AI), tích hợp Apache Kafka (KRaft mode) và Redis Sentinel cache.',
        en: 'Containerized and orchestrated 10 polyglot microservices (.NET, Go, Python AI), integrating Kafka KRaft mode and Redis Sentinel caching.',
      },
      {
        vi: 'Tinh chỉnh giới hạn Linux kernel, bộ nhớ runtime và cô lập các PostgreSQL LXC containers nhằm loại bỏ hoàn toàn lỗi OOM dưới ngưỡng RAM chặt.',
        en: 'Tuned Linux kernel limits, runtime memory, and isolated PostgreSQL LXC containers to eliminate OOM failures under strict memory ceilings.',
      },
      {
        vi: 'Xây dựng đường ống GitHub Actions CI/CD tự động chạy test, đóng gói image và rolling deployment không gián đoạn (zero-downtime).',
        en: 'Engineered automated GitHub Actions CI/CD pipelines for automated testing, container builds, and zero-downtime rolling deployments.',
      },
      {
        vi: 'Giảm tải on-premise bằng cách đẩy tệp nhị phân lên AWS S3 (presigned URLs), tìm kiếm vector sang Qdrant Cloud và dựng hệ thống observability (Vector, Prometheus, Grafana Cloud) kèm alert bot chẩn đoán nguyên nhân gốc tự động.',
        en: 'Reduced on-premise footprint by offloading binaries to AWS S3 presigned URLs, vector search to Qdrant Cloud, and LLM inference to managed APIs; built a lightweight observability stack with an automated root-cause alert bot.',
      },
    ],
    decisions: [
      {
        problem: {
          vi: 'Chạy 10 microservices, Kafka, Redis và 7 schema PostgreSQL trên máy chủ Proxmox VE giới hạn RAM dễ gặp OOMKill khi tải tăng đột biến.',
          en: 'Hosting 10 microservices, Kafka, Redis, and 7 PostgreSQL schemas on a constrained Proxmox VE node risked cascading OOMKills under traffic spikes.',
        },
        solution: {
          vi: 'Tách cụm cơ sở dữ liệu ra LXC containers độc lập qua PgBouncer pooling, tinh chỉnh Linux kernel/cgroup limits, và giảm tải dữ liệu nặng (S3 presigned URLs + Qdrant Cloud).',
          en: 'Isolated PostgreSQL into dedicated LXC containers behind PgBouncer pooling, tuned Linux kernel and cgroup limits, and offloaded heavy blobs/vectors to AWS S3 and Qdrant Cloud.',
        },
      },
      {
        problem: {
          vi: 'Quản lý secret an toàn cho nhiều namespace (.NET, Golang, Python AI) mà vẫn hỗ trợ GitOps và CI/CD tự động.',
          en: 'Managing runtime secrets securely across .NET, Golang, and Python namespaces without breaking automated GitHub Actions deployments.',
        },
        solution: {
          vi: 'Áp dụng Kubernetes NetworkPolicy cô lập lưu lượng giữa các namespace kết hợp Bitnami Sealed Secrets Controller để mã hóa secret an toàn ngay trong repo.',
          en: 'Enforced namespace-scoped Kubernetes NetworkPolicies paired with Bitnami Sealed Secrets Controller for encrypted, version-controlled secret delivery.',
        },
      },
    ],
    techStack: [
      'K3s / Kubernetes',
      'Proxmox VE',
      '.NET Core',
      'Golang',
      'Python AI',
      'React / React Native',
      'Apache Kafka (KRaft)',
      'Redis Sentinel',
      'PostgreSQL / PgBouncer',
      'AWS S3',
      'Qdrant Cloud',
      'Cloudflare Edge',
      'Prometheus & Vector',
      'GitHub Actions',
    ],
    metrics: [
      { label: { vi: 'Microservices', en: 'Microservices' }, value: '10' },
      { label: { vi: 'Cơ sở FPT', en: 'FPT Campuses' }, value: '5' },
      { label: { vi: 'Nhóm tính năng', en: 'Feature Modules' }, value: '20' },
      { label: { vi: 'Schema PostgreSQL', en: 'DB Schemas' }, value: '7' },
    ],
    links: [
      { label: { vi: 'Cổng FHub Live', en: 'FHub Live Portal' }, href: 'https://fhub.com.vn' },
      { label: { vi: 'GitHub Backend', en: 'GitHub Backend' }, href: 'https://github.com/KokoroRay/FHub-BE' },
      { label: { vi: 'GitHub Clients', en: 'GitHub Clients' }, href: 'https://github.com/KokoroRay/FHub-Clients' },
    ],
    architecture: {
      viewBox: '0 0 904 390',
      title: {
        vi: 'Kiến trúc Hybrid-Cloud Microservices 6 tầng (FHub)',
        en: '6-Tier Hybrid-Cloud Microservices Architecture (FHub)',
      },
      caption: {
        vi: 'Di chuột hoặc chọn từng thành phần để sáng luồng dữ liệu kết nối và xem ghi chú kỹ thuật.',
        en: 'Hover or select any node to trace connected data flows and inspect architectural notes.',
      },
      nodes: [
        {
          id: 'edge',
          label: 'Cloudflare Edge',
          sublabel: 'WAF · TLS · CDN',
          tier: 1,
          x: 20,
          y: 152,
          w: 146,
          h: 64,
          accent: 1,
          detail: {
            vi: 'Bảo vệ tầng biên cho Web (React) và Mobile (React Native) với WAF, TLS termination và phân phối CDN.',
            en: 'Perimeter WAF, TLS termination, and CDN edge routing in front of Web (React) and Mobile (React Native) clients.',
          },
        },
        {
          id: 'ingress',
          label: 'Ingress NGINX',
          sublabel: 'K3s Routing',
          tier: 2,
          x: 204,
          y: 152,
          w: 138,
          h: 64,
          detail: {
            vi: 'Điều phối HTTP/REST và WebSocket vào từng namespace trên cụm K3s chạy trên Proxmox VE.',
            en: 'Routes REST and WebSocket traffic cleanly into isolated K3s namespaces running on Proxmox VE.',
          },
        },
        {
          id: 'dotnet',
          label: '.NET Core Svcs',
          sublabel: '5 Core Services',
          tier: 3,
          x: 382,
          y: 34,
          w: 156,
          h: 64,
          accent: 1,
          detail: {
            vi: '5 dịch vụ nghiệp vụ cốt lõi: identity-svc, profile-svc, taxonomy-svc, content-svc, governance-svc — cô lập bằng NetworkPolicy & Sealed Secrets.',
            en: '5 core domain services: identity, profile, taxonomy, content, and governance — guarded by NetworkPolicies and Sealed Secrets.',
          },
        },
        {
          id: 'golang',
          label: 'Golang Svcs',
          sublabel: 'REST & WebSocket',
          tier: 3,
          x: 382,
          y: 152,
          w: 156,
          h: 64,
          accent: 2,
          detail: {
            vi: 'interaction-svc (REST chịu tải cao) và communication-svc (WebSocket nhắn tin thời gian thực).',
            en: 'interaction-svc (high-throughput REST) and communication-svc (real-time WebSocket messaging).',
          },
        },
        {
          id: 'python-ai',
          label: 'Python AI Workers',
          sublabel: 'NLP & Pipeline',
          tier: 3,
          x: 382,
          y: 270,
          w: 156,
          h: 64,
          detail: {
            vi: 'ai-nlp-svc và ai-pipeline-worker xử lý gắn thẻ ngữ nghĩa, phát hiện trùng lặp, gợi ý bài viết và kiểm duyệt nội dung.',
            en: 'ai-nlp-svc and background pipeline workers handling semantic tagging, duplicate detection, recommendations, and moderation.',
          },
        },
        {
          id: 'bus',
          label: 'Kafka & Redis',
          sublabel: 'KRaft · Sentinel',
          tier: 4,
          x: 586,
          y: 34,
          w: 132,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Apache Kafka KRaft StatefulSet làm event bus bất đồng bộ và Redis Sentinel đảm bảo cache phân tán độ sẵn sàng cao.',
            en: 'Apache Kafka KRaft StatefulSet for asynchronous event streaming alongside Redis Sentinel for HA caching.',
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
            vi: 'Cô lập cơ sở dữ liệu trong Proxmox LXC với PgBouncer connection pooling và 7 schema độc lập tránh tranh chấp RAM với K3s.',
            en: 'Dedicated Proxmox LXC database isolation with PgBouncer connection pooling across 7 bounded schemas to prevent OOM contention.',
          },
        },
        {
          id: 'cloud',
          label: 'AWS S3 & Qdrant',
          sublabel: 'Hybrid Offload',
          tier: 6,
          x: 586,
          y: 270,
          w: 132,
          h: 64,
          accent: 1,
          detail: {
            vi: 'Đẩy tệp nhị phân qua AWS S3 Presigned URLs, tìm kiếm vector sang Qdrant Cloud và gọi LLM APIs để giữ máy chủ nội bộ luôn nhẹ.',
            en: 'Offloads binary storage to AWS S3 presigned URLs, vector search to Qdrant Cloud, and LLM inference to managed cloud APIs.',
          },
        },
        {
          id: 'obs',
          label: 'Observability',
          sublabel: 'Vector · Prom · Bot',
          tier: 6,
          x: 744,
          y: 152,
          w: 142,
          h: 182,
          accent: 2,
          detail: {
            vi: 'Vector DaemonSet + Prometheus thu thập log/metrics đẩy lên Grafana Cloud, tích hợp Alert Bot chẩn đoán sự cố thời gian thực.',
            en: 'Vector DaemonSet and Prometheus ship telemetry to Grafana Cloud, paired with an automated root-cause analysis alert bot.',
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
        { from: 'dotnet', to: 'pg' },
        { from: 'golang', to: 'pg' },
        { from: 'python-ai', to: 'cloud' },
        { from: 'dotnet', to: 'cloud' },
        { from: 'bus', to: 'obs' },
        { from: 'pg', to: 'obs' },
        { from: 'cloud', to: 'obs' },
      ],
    },
  },
  {
    slug: 'lms-rikkei',
    name: 'LMS Platform — Rikkeisoft HCM (OJT)',
    period: '09/2025 – 12/2025',
    category: 'cloud-microservices',
    role: {
      vi: 'Backend Developer Intern (Chương trình OJT ĐH FPT)',
      en: 'Backend Developer Intern (FPT University OJT Program)',
    },
    organization: {
      vi: 'Công ty Cổ phần RikkeiSoft — Chi nhánh TP.HCM',
      en: 'Rikkeisoft HCM — FPT University OJT Program',
    },
    summary: {
      vi: 'Hệ thống Quản lý Học tập (LMS) triển khai chuẩn AWS Cloud: 20+ REST APIs, ECS Fargate zero-downtime, SQS/Lambda/SES và pipeline transcoding video S3 + CloudFront.',
      en: 'Cloud-native Learning Management System on AWS: 20+ RESTful APIs, zero-downtime ECS Fargate deployments, async SQS/Lambda/SES messaging, and serverless S3 + CloudFront video delivery.',
    },
    overview: {
      vi: 'Trong kỳ thực tập OJT tại Rikkeisoft HCM, mình phụ trách phát triển Backend Spring Boot và thiết kế hạ tầng triển khai trên AWS cho hệ thống LMS (kết hợp frontend React có Monaco Editor, AntV G6, WebSocket STOMP và phát video HLS). Mục tiêu cốt lõi là bảo mật mạng nội bộ, tách luồng bất đồng bộ và phân phối video học tập ổn định.',
      en: 'During my OJT internship at Rikkeisoft HCM, I engineered the Java Spring Boot backend and AWS cloud deployment pipeline for an enterprise LMS (paired with a React client featuring Monaco Editor, AntV G6 graphs, STOMP WebSockets, and HLS streaming), focusing on private network isolation, async decoupling, and serverless video delivery.',
    },
    highlights: [
      {
        vi: 'Phát triển 20+ RESTful APIs (Quiz, Auth, quản lý khóa học) và cô lập dịch vụ trong AWS Private Subnets, chỉ cho phép lưu lượng đi qua AWS API Gateway và Application Load Balancer (ALB).',
        en: 'Engineered 20+ RESTful APIs (Quiz/Auth) and isolated services inside AWS Private Subnets, routing external traffic strictly through AWS API Gateway and Application Load Balancers (ALB).',
      },
      {
        vi: 'Tự động hóa pipeline đóng gói Docker image đẩy thẳng lên AWS ECR, triển khai rolling update không gián đoạn (zero-downtime) trên AWS ECS Fargate.',
        en: 'Streamlined CI/CD build pipelines pushing Docker images directly to AWS ECR for zero-downtime rolling deployments on AWS ECS Fargate.',
      },
      {
        vi: 'Loại bỏ nghẽn cổ chai ở luồng yêu cầu chính bằng cách tách toàn bộ email giao dịch sang kiến trúc bất đồng bộ với AWS SQS, Lambda và SES.',
        en: 'Eliminated core request bottlenecks by offloading high-latency transactional emails to an asynchronous AWS SQS, Lambda, and SES pipeline.',
      },
      {
        vi: 'Xây dựng quy trình chuyển mã video serverless kích hoạt sự kiện từ Amazon S3 + AWS Lambda, phân phối tốc độ cao toàn cầu qua CloudFront CDN.',
        en: 'Implemented an event-driven video transcoding pipeline triggered by Amazon S3 and processed by AWS Lambda, accelerating global delivery via CloudFront CDN.',
      },
    ],
    decisions: [
      {
        problem: {
          vi: 'Gửi email thông báo trực tiếp trong request API và xử lý tệp video trên server ứng dụng gây tăng độ trễ và tiêu tốn CPU của container.',
          en: 'Synchronous SMTP email delivery and in-app video processing stalled core API threads and saturated container CPU.',
        },
        solution: {
          vi: 'Chuyển hẳn sang kiến trúc hướng sự kiện (Event-Driven): API đẩy message vào SQS để Lambda/SES xử lý email, còn upload video lên S3 tự kích hoạt Lambda transcode rồi phát qua CloudFront.',
          en: 'Decoupled both workloads into event-driven pipelines: SQS + Lambda + SES for transactional mail, and S3 event triggers + Lambda + CloudFront CDN for video.',
        },
      },
    ],
    techStack: [
      'Java 17',
      'Spring Boot 3.3',
      'AWS ECS Fargate',
      'AWS Lambda',
      'AWS SQS & SES',
      'AWS RDS & ElastiCache',
      'AWS API Gateway & ALB',
      'Amazon S3 & CloudFront',
      'AWS ECR',
      'Docker',
      'React & Ant Design',
      'WebSocket STOMP',
    ],
    metrics: [
      { label: { vi: 'RESTful APIs', en: 'RESTful APIs' }, value: '20+' },
      { label: { vi: 'Dịch vụ AWS tích hợp', en: 'AWS Services' }, value: '11' },
      { label: { vi: 'Triển khai ECS', en: 'ECS Rollout' }, value: '0-Downtime' },
      { label: { vi: 'Thời gian OJT', en: 'OJT Duration' }, value: '4 Months' },
    ],
    links: [
      { label: { vi: 'Mã nguồn GitHub (LMS)', en: 'GitHub Repository (LMS)' }, href: 'https://github.com/KokoroRay/LMS' },
    ],
    architecture: {
      viewBox: '0 0 860 360',
      title: {
        vi: 'Kiến trúc AWS Private Subnet & Event-Driven (LMS Rikkeisoft)',
        en: 'AWS Private Subnet & Event-Driven Pipeline (Rikkeisoft LMS)',
      },
      caption: {
        vi: 'Tách biệt lưu lượng API lõi, xử lý email bất đồng bộ và chuyển mã video serverless.',
        en: 'Separates core private API traffic, decoupled async email dispatch, and serverless media transcoding.',
      },
      nodes: [
        {
          id: 'client',
          label: 'React LMS Client',
          sublabel: 'Monaco · HLS · G6',
          tier: 1,
          x: 20,
          y: 146,
          w: 144,
          h: 64,
          accent: 1,
          detail: {
            vi: 'Giao diện học tập React tích hợp trình soạn thảo mã nguồn Monaco, đồ thị kiến thức AntV G6 và trình phát HLS.',
            en: 'React client integrating Monaco code editor, AntV G6 learning graphs, and HLS adaptive video playback.',
          },
        },
        {
          id: 'edge-gw',
          label: 'API GW & ALB',
          sublabel: 'Public Entrypoint',
          tier: 2,
          x: 202,
          y: 78,
          w: 140,
          h: 64,
          detail: {
            vi: 'Điểm vào công khai duy nhất lọc và cân bằng tải lưu lượng vào cụm dịch vụ nằm bên trong Private Subnets.',
            en: 'Single public ingress enforcing auth, routing, and load balancing into private-subnet workloads.',
          },
        },
        {
          id: 'cdn',
          label: 'CloudFront CDN',
          sublabel: 'Global Media Edge',
          tier: 2,
          x: 202,
          y: 222,
          w: 140,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Phân phối luồng video học tập đã transcode ở độ trễ thấp trên phạm vi toàn cầu.',
            en: 'Accelerates transcoded HLS learning media globally with edge caching.',
          },
        },
        {
          id: 'fargate',
          label: 'ECS Fargate',
          sublabel: 'Spring Boot · Private',
          tier: 3,
          x: 388,
          y: 78,
          w: 152,
          h: 64,
          accent: 1,
          detail: {
            vi: '20+ REST APIs (Quiz/Auth) đóng gói Docker qua ECR, chạy rolling deployment không gián đoạn trong Private Subnet.',
            en: '20+ Spring Boot REST APIs built via ECR pipelines running zero-downtime rolling deployments inside Private Subnets.',
          },
        },
        {
          id: 'rds-cache',
          label: 'RDS & ElastiCache',
          sublabel: 'MySQL · Redis',
          tier: 4,
          x: 590,
          y: 24,
          w: 156,
          h: 60,
          detail: {
            vi: 'Tầng lưu trữ quan hệ Amazon RDS MySQL kết hợp bộ nhớ đệm ElastiCache bảo vệ trong mạng riêng.',
            en: 'Managed Amazon RDS MySQL database paired with ElastiCache in isolated subnets.',
          },
        },
        {
          id: 'sqs-ses',
          label: 'SQS → Lambda → SES',
          sublabel: 'Async Email Pipe',
          tier: 4,
          x: 590,
          y: 124,
          w: 156,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Hàng đợi SQS tách biệt tác vụ gửi email giao dịch, kích hoạt AWS Lambda và Amazon SES không làm chậm API chính.',
            en: 'Decouples transactional emails through Amazon SQS queues processed asynchronously by AWS Lambda and SES.',
          },
        },
        {
          id: 's3-lambda',
          label: 'S3 → Lambda',
          sublabel: 'Video Transcoder',
          tier: 4,
          x: 590,
          y: 222,
          w: 156,
          h: 64,
          accent: 1,
          detail: {
            vi: 'Khi giảng viên tải video lên S3, sự kiện tự động kích hoạt Lambda chuyển mã và xuất bản ra CloudFront CDN.',
            en: 'S3 upload events automatically trigger AWS Lambda video transcoding jobs served back via CloudFront.',
          },
        },
      ],
      edges: [
        { from: 'client', to: 'edge-gw' },
        { from: 'client', to: 'cdn' },
        { from: 'edge-gw', to: 'fargate' },
        { from: 'fargate', to: 'rds-cache' },
        { from: 'fargate', to: 'sqs-ses' },
        { from: 'fargate', to: 's3-lambda' },
        { from: 's3-lambda', to: 'cdn' },
      ],
    },
  },
  {
    slug: 'iac-soc-local',
    name: 'IaC SOC Local — Ansible Automation',
    period: '2026',
    category: 'devops-iac',
    role: {
      vi: 'DevOps & Infrastructure Engineer',
      en: 'DevOps & Infrastructure Engineer',
    },
    organization: {
      vi: 'Dự án Hạ tầng Bảo mật Tự động hóa (Native Linux)',
      en: 'Automated Security Operations Infrastructure (Native Linux)',
    },
    summary: {
      vi: 'Bộ Ansible playbooks triển khai trung tâm SOC nội bộ chạy native trên Ubuntu 22.04 (không Docker): Wazuh, Kafka KRaft, n8n, Ollama LLM và Ansible Vault.',
      en: 'Idempotent Ansible playbook suite deploying an on-premise native Ubuntu 22.04 SOC stack (no Docker): Wazuh, Kafka KRaft, n8n, Ollama LLM, and Ansible Vault.',
    },
    overview: {
      vi: 'Dự án giải quyết nhu cầu dựng nhanh hệ thống giám sát và phản ứng sự cố bảo mật (SOC) trực tiếp trên hạ tầng Linux vật lý/VM của khách hàng bằng một lệnh duy nhất. Thiết kế tách biệt hoàn toàn giữa luồng cài mới Wazuh Manager và luồng tích hợp an toàn vào hệ thống Wazuh khách hàng đã vận hành.',
      en: 'Designed for one-command deployment of an on-premise Security Operations Center directly on Ubuntu 22.04 hosts without Docker overhead. Cleanly separates greenfield Wazuh Manager installation from safe, non-destructive integration into existing customer Wazuh instances.',
    },
    highlights: [
      {
        vi: 'Thiết kế role độc lập, idempotent (chạy lại nhiều lần không làm hỏng dữ liệu, như format Kafka KRaft storage chỉ thực thi đúng một lần).',
        en: 'Modular, idempotent Ansible roles ensuring safe re-runs without state corruption (e.g., guarded one-time Kafka KRaft storage formatting).',
      },
      {
        vi: 'Phân tách rõ group wazuh_manager_install và wazuh_manager_existing: chỉ chèn block integration vào ossec.conf mà không ghi đè cấu hình sẵn có.',
        en: 'Separates wazuh_manager_install vs wazuh_manager_existing groups so existing customer deployments receive clean ossec.conf integration blocks safely.',
      },
      {
        vi: 'Mã hóa 100% API keys & webhook bằng Ansible Vault (VirusTotal, MISP, TheHive, Discord ChatOps, n8n encryption key).',
        en: 'Encrypts all secrets and tokens via Ansible Vault (VirusTotal, MISP, TheHive, Discord ChatOps, and n8n keys).',
      },
      {
        vi: 'Hỗ trợ tag rollout từng phần (--tags wazuh|kafka|n8n|ollama), wrapper đa nền tảng (deploy.sh / deploy.ps1) và Vagrantfile cho lab kiểm thử.',
        en: 'Supports selective tagged rollouts (--tags wazuh|kafka|n8n|ollama), cross-platform wrappers (deploy.sh / deploy.ps1), and a local Vagrant test lab.',
      },
    ],
    decisions: [
      {
        problem: {
          vi: 'Triển khai tự động trên máy chủ khách hàng đã có sẵn Wazuh dễ gây rủi ro cài đè hoặc mất cấu hình hiện hành.',
          en: 'Automated provisioning on customer servers with pre-existing Wazuh installations risks overwriting live security rules.',
        },
        solution: {
          vi: 'Tách riêng hai nhóm inventory và role chuyên biệt; role tích hợp chỉ xác thực, chèn cấu hình có kiểm soát và khởi động lại dịch vụ.',
          en: 'Split inventory groups into install vs existing roles so brownfield servers only inject validated integration blocks.',
        },
      },
    ],
    techStack: [
      'Ansible 2.14+',
      'Ansible Vault',
      'Ubuntu 22.04 LTS',
      'Wazuh SIEM',
      'Apache Kafka (KRaft)',
      'n8n Automation',
      'Ollama Local LLM',
      'systemd',
      'Vagrant',
      'Bash / PowerShell',
    ],
    metrics: [
      { label: { vi: 'Mô hình chạy', en: 'Runtime Model' }, value: 'Native' },
      { label: { vi: 'Thành phần lõi', en: 'Core Roles' }, value: '6' },
      { label: { vi: 'Quản lý Secret', en: 'Secrets' }, value: 'Vault' },
      { label: { vi: 'Triển khai', en: 'Provisioning' }, value: '1-Cmd' },
    ],
    links: [
      { label: { vi: 'Hồ sơ GitHub @KokoroRay', en: 'GitHub Profile @KokoroRay' }, href: 'https://github.com/KokoroRay' },
    ],
    architecture: {
      viewBox: '0 0 860 320',
      title: {
        vi: 'Luồng triển khai & Xử lý Sự cố Native SOC (Ansible)',
        en: 'Native SOC Provisioning & Alert Pipeline (Ansible)',
      },
      caption: {
        vi: 'Triển khai qua SSH + Ansible Vault không dùng Docker, kết nối cảnh báo tự động tới n8n & Ollama.',
        en: 'SSH + Ansible Vault native provisioning connecting Wazuh alerts through Kafka KRaft into n8n and local LLM triage.',
      },
      nodes: [
        {
          id: 'ansible',
          label: 'Ansible + Vault',
          sublabel: 'site.yml · SSH',
          tier: 1,
          x: 20,
          y: 128,
          w: 146,
          h: 64,
          accent: 1,
          detail: {
            vi: 'Control node chạy deploy.sh / deploy.ps1 giải mã Ansible Vault và thực thi các role theo tag trên cụm Ubuntu 22.04.',
            en: 'Control node executes deploy.sh / deploy.ps1, decrypts Ansible Vault secrets, and applies tagged roles over SSH.',
          },
        },
        {
          id: 'wazuh',
          label: 'Wazuh Manager',
          sublabel: 'Install / Existing',
          tier: 2,
          x: 214,
          y: 128,
          w: 148,
          h: 64,
          detail: {
            vi: 'Thu thập cảnh báo bảo mật từ Wazuh Agents; hỗ trợ cả cài mới hoàn toàn hoặc chỉ chèn integration vào ossec.conf sẵn có.',
            en: 'Collects security alerts from endpoints; safely supports greenfield install or brownfield ossec.conf integration.',
          },
        },
        {
          id: 'kafka-kraft',
          label: 'Kafka KRaft',
          sublabel: 'Port 9092 · No ZK',
          tier: 3,
          x: 410,
          y: 128,
          w: 140,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Event bus trung tâm chạy chế độ KRaft không cần Zookeeper, đảm bảo idempotent khi format storage.',
            en: 'Zookeeper-free KRaft event broker streaming alert telemetry reliably with idempotent storage setup.',
          },
        },
        {
          id: 'n8n',
          label: 'n8n Workflows',
          sublabel: 'Port 5678 · SOAR',
          tier: 4,
          x: 602,
          y: 54,
          w: 152,
          h: 64,
          accent: 1,
          detail: {
            vi: 'Chạy bằng user Linux riêng biệt; tự động làm giàu cảnh báo qua VirusTotal, MISP, TheHive và đẩy thông báo Discord.',
            en: 'Dedicated system user running SOAR workflows enriching alerts with VirusTotal, MISP, TheHive, and Discord.',
          },
        },
        {
          id: 'ollama',
          label: 'Ollama Local LLM',
          sublabel: '0.0.0.0:11434',
          tier: 4,
          x: 602,
          y: 196,
          w: 152,
          h: 64,
          accent: 2,
          detail: {
            vi: 'Cấu hình systemd override mở network nội bộ cho n8n gọi phân tích và tóm tắt sự cố bằng mô hình LLM cục bộ.',
            en: 'Configured via systemd override on LAN port 11434 to provide private, local LLM alert triage for n8n.',
          },
        },
      ],
      edges: [
        { from: 'ansible', to: 'wazuh' },
        { from: 'wazuh', to: 'kafka-kraft' },
        { from: 'kafka-kraft', to: 'n8n' },
        { from: 'n8n', to: 'ollama' },
      ],
    },
  },
  {
    slug: 'chillstore',
    name: 'ChillStore — E-Commerce Platform',
    period: '05/2025 – 07/2025',
    category: 'backend-fullstack',
    role: {
      vi: 'Team Leader & Full-Stack Developer (Nhóm 5 thành viên)',
      en: 'Team Leader & Full-Stack Developer (5-member team)',
    },
    organization: {
      vi: 'Dự án SWP391 · Đại học FPT Cần Thơ',
      en: 'SWP391 Project · FPT University Can Tho',
    },
    summary: {
      vi: 'Nền tảng thương mại điện tử bán thiết bị điện lạnh gồm 3 phân hệ Admin/Staff/Customer, tích hợp thanh toán VNPay, Spring Security + OAuth2 và Docker.',
      en: 'Full-stack home appliance e-commerce platform with Admin, Staff, and Customer portals, VNPay payments, Spring Security + OAuth2, and Docker deployment.',
    },
    overview: {
      vi: 'Xây dựng hệ thống thương mại điện tử hoàn chỉnh với Java Spring Boot 3.5.0 và SQL Server. Mình dẫn dắt nhóm 5 thành viên thiết kế kiến trúc MVC/REST rõ ràng, review code hàng tuần, tích hợp cổng thanh toán trực tuyến VNPay và đóng gói Docker để đồng nhất môi trường triển khai.',
      en: 'Built a complete appliance e-commerce platform using Java Spring Boot 3.5.0 and SQL Server. I led a 5-developer team covering MVC/REST architecture, weekly code reviews, multi-role access control, VNPay payment integration, and Docker containerization.',
    },
    highlights: [
      {
        vi: 'Xây dựng trọn vẹn 3 phân hệ nghiệp vụ (Admin, Staff, Customer) với phân quyền đa lớp bằng Spring Security và OAuth2.',
        en: 'Delivered 3 distinct operational portals (Admin, Staff, Customer) protected by multi-tier Spring Security and OAuth2.',
      },
      {
        vi: 'Tích hợp cổng thanh toán trực tuyến VNPay kèm xử lý callback xác thực giao dịch và quản lý trạng thái đơn hàng.',
        en: 'Integrated VNPay online payments with verified callback handling and transactional order state management.',
      },
      {
        vi: 'Triển khai cơ chế Caffeine Cache cục bộ kết hợp Spring AOP để tối ưu truy vấn lặp lại và giám sát hiệu năng tầng dịch vụ.',
        en: 'Applied local Caffeine caching paired with Spring AOP instrumentation to streamline hot reads and monitor service execution.',
      },
      {
        vi: 'Container hóa ứng dụng bằng Docker, giúp toàn nhóm 5 thành viên dựng môi trường phát triển và kiểm thử nhất quán.',
        en: 'Containerized the application with Docker to standardize development and testing environments across all 5 team members.',
      },
    ],
    decisions: [
      {
        problem: {
          vi: 'Môi trường cục bộ không đồng nhất giữa 5 thành viên làm phát sinh lỗi kết nối SQL Server và cấu hình Spring Security.',
          en: 'Inconsistent local setups across 5 developers caused recurring SQL Server connection and security configuration drift.',
        },
        solution: {
          vi: 'Chuẩn hóa quy trình chạy bằng Docker, khóa cấu trúc nhánh Git và áp dụng chuẩn code review theo từng tính năng.',
          en: 'Standardized runtime environments with Docker alongside strict Git feature-branch code reviews.',
        },
      },
    ],
    techStack: [
      'Java',
      'Spring Boot 3.5',
      'Spring Security & OAuth2',
      'Spring Data JPA',
      'Caffeine Cache & AOP',
      'VNPay API',
      'SQL Server',
      'Thymeleaf',
      'Docker',
      'Maven',
    ],
    metrics: [
      { label: { vi: 'Quy mô nhóm', en: 'Team Size' }, value: '5 Devs' },
      { label: { vi: 'Phân hệ', en: 'Portals' }, value: '3' },
      { label: { vi: 'GitHub Stars', en: 'GitHub Stars' }, value: '3 ★' },
      { label: { vi: 'Cổng thanh toán', en: 'Payments' }, value: 'VNPay' },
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

export const OTHER_REPOS: OtherRepo[] = [
  {
    name: 'OrchaWeb',
    language: 'TypeScript',
    stars: 1,
    summary: {
      vi: 'Ứng dụng web TypeScript được ghim trên hồ sơ GitHub @KokoroRay.',
      en: 'Pinned TypeScript web application on @KokoroRay GitHub profile.',
    },
    href: 'https://github.com/KokoroRay/OrchaWeb',
    tags: ['TypeScript', 'Frontend'],
  },
  {
    name: 'EcobrickWeb',
    language: 'TypeScript',
    stars: 1,
    summary: {
      vi: 'Ứng dụng web cộng đồng môi trường xây dựng với TypeScript.',
      en: 'Sustainability-focused web application built in TypeScript.',
    },
    href: 'https://github.com/KokoroRay/EcobrickWeb',
    tags: ['TypeScript', 'Web App'],
  },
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
