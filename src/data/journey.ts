import type { Bilingual } from '../hooks/useI18n';

export interface JourneyMilestone {
  id: string;
  yearLabel: string;
  period: string;
  kind: 'education' | 'project' | 'experience' | 'certification';
  title: Bilingual;
  organization: Bilingual;
  summary: Bilingual;
  outcomes: Bilingual[];
  tags: string[];
  linkedRoute?: string;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'fpt-start',
    yearLabel: '2022',
    period: '09/2022 – 04/2025',
    kind: 'education',
    title: {
      vi: 'Nền tảng Kỹ thuật Phần mềm',
      en: 'Software Engineering Foundations',
    },
    organization: {
      vi: 'Đại học FPT Cần Thơ (2022 – 2026)',
      en: 'FPT University Can Tho (2022 – 2026)',
    },
    summary: {
      vi: 'Xây dựng nền tảng khoa học máy tính vững chắc về lập trình hướng đối tượng Java, cấu trúc dữ liệu, thiết kế cơ sở dữ liệu quan hệ, mạng máy tính và hệ điều hành Linux.',
      en: 'Built strong software engineering fundamentals across Java OOP, data structures, relational database design, networking, and Linux systems.',
    },
    outcomes: [
      {
        vi: 'Hình thành tư duy thiết kế phần mềm theo tầng, viết mã sạch và chuẩn hóa quy trình cộng tác Git trên các dự án nhóm.',
        en: 'Developed layered software design habits, clean coding practices, and collaborative Git workflows across team projects.',
      },
      {
        vi: 'Định hình lộ trình chuyên sâu kết hợp Backend Engineering với hạ tầng Cloud, container và tự động hóa triển khai.',
        en: 'Established a focused engineering trajectory uniting Backend Engineering with cloud infrastructure, containers, and deployment automation.',
      },
    ],
    tags: ['Java OOP', 'Relational SQL', 'Linux', 'Git', 'System Design'],
  },
  {
    id: 'chillstore-lead',
    yearLabel: '05/2025',
    period: '05/2025 – 08/2025',
    kind: 'project',
    title: {
      vi: 'Team Leader — ChillStore (Spring Boot)',
      en: 'Team Leader — ChillStore (Spring Boot)',
    },
    organization: {
      vi: 'Dự án SWP391 · Nhóm 5 thành viên',
      en: 'SWP391 Team Project · 5 Members',
    },
    summary: {
      vi: 'Dẫn dắt nhóm 5 người xây dựng dự án Spring Boot đầu tiên: nền tảng thương mại điện tử điện lạnh 3 phân hệ Admin/Staff/Customer, VNPay HMAC-SHA512, Spring Security 6 + Google OAuth2/OIDC và Docker.',
      en: 'Led a 5-member team building my first Spring Boot platform: a 3-portal appliance e-commerce system with VNPay HMAC-SHA512, Spring Security 6 + Google OAuth2/OIDC, and Docker.',
    },
    outcomes: [
      {
        vi: 'Đóng góp #1 (287/800 commits), trực tiếp xây dựng bảng phân tích doanh thu YoY/Pareto, xác thực Google OAuth2 và Email OTP với Caffeine Cache (TTL 5 phút).',
        en: 'Top contributor (287/800 commits), owning YoY/Pareto revenue analytics, Google OAuth2 authentication, and Email OTP verification via Caffeine Cache (5-min TTL).',
      },
      {
        vi: 'Chuẩn hóa đóng gói Docker tối ưu RAM (-Xmx96m) cùng GitHub Actions build tự động cho cả nhóm.',
        en: 'Standardized low-RAM Docker packaging (-Xmx96m) and GitHub Actions CI builds for the entire team.',
      },
    ],
    tags: ['Spring Boot 3.5', 'OAuth2', 'VNPay', 'SQL Server', 'Docker'],
    linkedRoute: '/projects/chillstore',
  },
  {
    id: 'rikkei-ojt',
    yearLabel: '09/2025',
    period: '09/2025 – 12/2025',
    kind: 'experience',
    title: {
      vi: 'Backend Developer Intern — LMS AWS',
      en: 'Backend Developer Intern — AWS LMS',
    },
    organization: {
      vi: 'Rikkeisoft HCM · Đội 6 thành viên (3 Backend)',
      en: 'Rikkeisoft HCM · 6-Member Team (3 Backend)',
    },
    summary: {
      vi: 'Trực tiếp phát triển 19+ chức năng Backend (13 controllers / 143 endpoints) bằng Spring Boot 3.3 và triển khai kiến trúc AWS Multi-AZ: ECS Fargate Private Subnets, RDS Multi-AZ, ElastiCache Redis, SQS/Lambda/SES và MediaConvert HLS.',
      en: 'Directly owned 19+ Spring Boot 3.3 backend features (13 controllers / 143 endpoints) and Multi-AZ AWS cloud pipelines: Private Subnet ECS Fargate, Multi-AZ RDS, ElastiCache Redis, SQS/Lambda/SES, and MediaConvert HLS.',
    },
    outcomes: [
      {
        vi: 'Xây dựng hoàn chỉnh hệ thống Quiz/Exam tự động chấm điểm, Ngân hàng câu hỏi import Excel (Apache POI), chống gian lận, Diễn đàn phản hồi đa cấp và Thông báo WebSocket STOMP.',
        en: 'Delivered Quiz/Exam auto-grading, Excel Question Bank ingestion (Apache POI), anti-cheating controls, nested discussion forums, and STOMP WebSocket notifications.',
      },
      {
        vi: 'Làm chủ thực chiến mô hình cô lập Private Subnets (2 AZs), AWS Secrets Manager, tách luồng bất đồng bộ và phân phối video HLS qua AWS Elemental MediaConvert + CloudFront/Lambda@Edge.',
        en: 'Gained hands-on enterprise mastery of 2-AZ Private Subnets, AWS Secrets Manager, async decoupling, and serverless MediaConvert + CloudFront/Lambda@Edge video streaming.',
      },
    ],
    tags: ['AWS ECS Fargate', 'Multi-AZ RDS & Redis', 'MediaConvert HLS', 'SQS & Lambda', 'Spring Boot'],
    linkedRoute: '/projects/lms-rikkei',
  },
  {
    id: 'aws-serverless-cert',
    yearLabel: '01–03/2026',
    period: '01/2026 – 03/2026',
    kind: 'certification',
    title: {
      vi: 'AWS DVA-C02, Serverless Go & BioPest v1',
      en: 'AWS DVA-C02, Serverless Go & BioPest v1',
    },
    organization: {
      vi: 'AWS Certification · OrchaWeb (orcha.io.vn) · EcobrickWeb · PRN222',
      en: 'AWS Certification · OrchaWeb (orcha.io.vn) · EcobrickWeb · PRN222',
    },
    summary: {
      vi: 'Phát triển song song BioPestControl v1 (.NET 8 Monolith 3 UI + SignalR), nền tảng bán nước OrchaWeb (100% AWS Serverless Go + SAM GitOps) và dự án outsource EcobrickWeb; hoàn tất chứng chỉ AWS Certified Developer – Associate (03/2026).',
      en: 'Simultaneously built BioPestControl v1 (.NET 8 3-UI Monolith + SignalR), solo-engineered OrchaWeb (AWS Serverless Go + SAM GitOps), delivered outsource EcobrickWeb, and earned AWS Certified Developer – Associate (03/2026).',
    },
    outcomes: [
      {
        vi: 'Chứng thực năng lực AWS Cloud-Native qua chứng chỉ DVA-C02 (Credly Verified), đúc kết trực tiếp từ kỳ thực tập Rikkeisoft HCM và 2 hệ thống AWS Serverless chạy thật (Go Lambda, DynamoDB, Cognito, SES, SAM GitOps).',
        en: 'Earned Credly-verified AWS DVA-C02 directly reinforced by Rikkeisoft enterprise AWS experience and 2 live AWS Serverless systems (Go Lambda, DynamoDB, Cognito, SES, SAM GitOps).',
      },
      {
        vi: 'Đặt nền móng nghiệp vụ nông nghiệp sinh học cho BioPestControl với SignalR thời gian thực, kiểm soát an toàn hóa chất và bộ máy tính liều lượng.',
        en: 'Built the BioPestControl agricultural domain foundation with real-time SignalR hubs, chemical-safety rules, and dosage calculators.',
      },
    ],
    tags: ['AWS DVA-C02', 'Go Lambda', 'DynamoDB & SAM', '.NET 8 & SignalR'],
    linkedRoute: '/projects/orcha-aws-serverless',
  },
  {
    id: 'biopest-k3s',
    yearLabel: '04–07/2026',
    period: '04/2026 – 07/2026',
    kind: 'project',
    title: {
      vi: 'Microservices K3s — BioPestControl v2 & UIbrage',
      en: 'K3s Microservices — BioPestControl v2 & UIbrage',
    },
    organization: {
      vi: 'PRN232 · PRM393 & Dự án Outsource UIbrage (uibrage.pages.dev)',
      en: 'PRN232 · PRM393 & Outsource UIbrage (uibrage.pages.dev)',
    },
    summary: {
      vi: 'Tái kiến trúc BioPestControl từ Monolith lên 8 Microservices .NET 8 vận hành trên cụm 3 VMs (K3s + HPA 1→8, Kong/Traefik, Kafka, Redis, MongoDB, Azure SQL, AI RAG/Vision), phối hợp phát triển app di động song song và giao sản phẩm outsource UIbrage.',
      en: 'Re-architected BioPestControl from Monolith into 8 .NET 8 microservices on a 3-VM K3s cluster (HPA 1→8, Kong/Traefik, Kafka, Redis, MongoDB, Azure SQL, AI RAG/Vision), contributed to the parallel mobile app, and shipped outsource UIbrage.',
    },
    outcomes: [
      {
        vi: 'Đóng góp ~83.7% commits (164/196) cho bản Microservices PRN232, trực tiếp dựng toàn bộ cụm 3 VMs, tự động co giãn HPA, trừ kho Kafka và AI chẩn đoán sâu bệnh.',
        en: 'Authored ~83.7% of commits (164/196) in PRN232 Microservices, owning the 3-VM K3s cluster, HPA autoscaling, Kafka stock events, and AI pest diagnosis.',
      },
      {
        vi: 'Bàn giao song song nền tảng chợ tài nguyên số UIbrage (React 19, Express 5, Socket.IO, PayOS, AWS S3) triển khai trên Cloudflare Pages.',
        en: 'Delivered the outsource UIbrage digital asset marketplace (React 19, Express 5, Socket.IO, PayOS, AWS S3) live on Cloudflare Pages.',
      },
    ],
    tags: ['K3s + HPA', 'Kong & Traefik', '8 .NET Microservices', 'Kafka & Redis', 'Outsource'],
    linkedRoute: '/projects/biopestcontrol',
  },
  {
    id: 'fhub-capstone',
    yearLabel: '08–12/2026',
    period: '08/2026 – 12/2026',
    kind: 'project',
    title: {
      vi: 'Product Owner & DevOps Lead — FHub (K8s & AI RAG)',
      en: 'Product Owner & DevOps Lead — FHub (K8s & AI RAG)',
    },
    organization: {
      vi: 'Đồ án Tốt nghiệp SEP490_07 · fhub.com.vn & ops.fhub.com.vn',
      en: 'Graduation Capstone SEP490_07 · fhub.com.vn & ops.fhub.com.vn',
    },
    summary: {
      vi: 'Vận hành 8 microservices đa ngôn ngữ (9 K8s workloads) của FHub trên Kubernetes + Proxmox VE, đạt 2,707 test cases (100% pass), kiểm thử tải k6 100 VUs (0 restarts) và bổ sung hệ thống AI RAG DeepSeek SSE, PhoBERT Backlink Detection, NSFW Moderation & mở đăng ký công khai.',
      en: 'Architected FHub’s 8 polyglot microservices (9 K8s workloads) on Kubernetes + Proxmox VE with 2,707 passing tests, 100-VU k6 validation (0 restarts), and post-defense DeepSeek RAG SSE, PhoBERT backlink detection, 2-tier NSFW moderation, and open public access.',
    },
    outcomes: [
      {
        vi: 'Đóng góp #1 trong đội 5 người (46/188 tasks, 50% chức năng phức tạp), thiết kế 7 PostgreSQL 16 LXCs + PgBouncer, Kafka KRaft Outbox/Inbox (FHub.Messaging) và Observability siêu nhẹ (Prometheus Agent 256Mi + Vector 128Mi).',
        en: '#1 team contributor (46/188 tasks, 50% of Complex functions), owning 7 PostgreSQL 16 LXCs + PgBouncer, Kafka KRaft Outbox/Inbox (FHub.Messaging), and lightweight observability (Prometheus Agent 256Mi + Vector 128Mi).',
      },
      {
        vi: 'Nâng cấp sau bảo vệ (12/2026): Trợ lý FHub AI RAG (DeepSeek V4.1-Flash + Qdrant + FPT Course Code Boosting + SSE), chặn backlink độc hại bằng PhoBERT Base v9 + VnCoreNLP, kiểm duyệt ảnh NSFW 2 tầng và mở rộng Guest/External User.',
        en: 'Post-defense upgrades (Dec 2026): FHub AI RAG assistant (DeepSeek V4.1-Flash + Qdrant + FPT Course Code Boosting + SSE), PhoBERT Base v9 + VnCoreNLP backlink defense, 2-tier NSFW image moderation, and Guest/External User access.',
      },
    ],
    tags: ['Kubernetes (K8s)', 'Proxmox VE', 'DeepSeek RAG', 'PhoBERT', 'k6 100 VUs'],
    linkedRoute: '/projects/fhub',
  },
];
