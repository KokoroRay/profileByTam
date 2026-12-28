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
    period: '09/2022 – 2024',
    kind: 'education',
    title: {
      vi: 'Nền tảng Kỹ thuật Phần mềm',
      en: 'Software Engineering Foundations',
    },
    organization: {
      vi: 'Đại học FPT Cần Thơ (Khóa K18)',
      en: 'FPT University Can Tho (Cohort K18)',
    },
    summary: {
      vi: 'Xây dựng nền tảng khoa học máy tính vững chắc: C/C++, Java OOP, Cấu trúc dữ liệu & Giải thuật (Graph/BST), Hệ điều hành và Thiết kế Cơ sở dữ liệu.',
      en: 'Established computer science fundamentals across C/C++, Java OOP, Data Structures & Algorithms (Graphs/BST), Operating Systems, and Database Design.',
    },
    outcomes: [
      {
        vi: 'Hoàn thiện các học phần cốt lõi PRO192, CSD201, DBI202, LAB211, PRJ301 với hệ thống kho bài tập và thực hành trên GitHub.',
        en: 'Completed core engineering coursework (PRO192, CSD201, DBI202, LAB211, PRJ301) documented in public repositories.',
      },
      {
        vi: 'Hình thành định hướng dài hạn kết hợp Backend Engineering và hạ tầng hệ thống (Linux, mạng, container).',
        en: 'Shaped a clear focus combining Backend Engineering with Linux, networking, and container infrastructure.',
      },
    ],
    tags: ['C/C++', 'Java OOP', 'DSA', 'SQL', 'Web Foundations'],
  },
  {
    id: 'chillstore-lead',
    yearLabel: '05/2025',
    period: '05/2025 – 07/2025',
    kind: 'project',
    title: {
      vi: 'Team Leader — Hệ thống E-Commerce ChillStore',
      en: 'Team Leader — ChillStore E-Commerce Platform',
    },
    organization: {
      vi: 'Dự án SWP391 · Nhóm 5 thành viên',
      en: 'SWP391 Team Project · 5 Members',
    },
    summary: {
      vi: 'Dẫn dắt nhóm 5 người xây dựng nền tảng bán thiết bị điện lạnh với 3 phân hệ Admin/Staff/Customer, thanh toán VNPay, Spring Security + OAuth2 và Docker.',
      en: 'Led a 5-member team building a 3-portal appliance e-commerce system with VNPay integration, Spring Security + OAuth2, and Docker.',
    },
    outcomes: [
      {
        vi: 'Thiết kế kiến trúc MVC/REST, chủ trì review code và chuẩn hóa môi trường triển khai bằng Docker.',
        en: 'Designed MVC/REST architecture, ran code reviews, and standardized deployments via Docker.',
      },
      {
        vi: 'Áp dụng Caffeine Cache cục bộ và Spring AOP để tối ưu luồng đọc và giám sát thực thi.',
        en: 'Introduced local Caffeine caching and Spring AOP instrumentation for hot-path reads.',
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
      vi: 'Backend Developer Intern (OJT)',
      en: 'Backend Developer Intern (OJT)',
    },
    organization: {
      vi: 'Rikkeisoft HCM · Chương trình Thực tập Doanh nghiệp',
      en: 'Rikkeisoft HCM · FPT University OJT Program',
    },
    summary: {
      vi: 'Trực tiếp phát triển 20+ RESTful APIs (Spring Boot) và triển khai hạ tầng AWS sản xuất cho hệ thống LMS: Private Subnets, ECS Fargate, SQS/Lambda/SES và pipeline video S3 + CloudFront.',
      en: 'Built 20+ Spring Boot REST APIs and production AWS cloud pipelines for an LMS: Private Subnets, ECS Fargate rolling deploys, SQS/Lambda/SES, and S3 + CloudFront media processing.',
    },
    outcomes: [
      {
        vi: 'Đạt chuẩn bảo mật mạng bằng cô lập dịch vụ trong Private Subnets sau API Gateway & ALB.',
        en: 'Secured internal workloads inside AWS Private Subnets strictly behind API Gateway and ALB.',
      },
      {
        vi: 'Hoàn thành xuất sắc kỳ thực tập OJT tại Rikkeisoft HCM và nắm vững tư duy kiến trúc hướng sự kiện trên AWS.',
        en: 'Completed the Rikkeisoft HCM OJT program with hands-on mastery of event-driven AWS architectures.',
      },
    ],
    tags: ['AWS ECS Fargate', 'Lambda & SQS', 'ECR CI/CD', 'CloudFront', 'Spring Boot'],
    linkedRoute: '/projects/lms-rikkei',
  },
  {
    id: 'aws-cert',
    yearLabel: '03/2026',
    period: '03/2026',
    kind: 'certification',
    title: {
      vi: 'Chứng chỉ AWS Certified Developer – Associate',
      en: 'AWS Certified Developer – Associate (DVA-C02)',
    },
    organization: {
      vi: 'Amazon Web Services (AWS) · Xác thực Credly',
      en: 'Amazon Web Services (AWS) · Credly Verified',
    },
    summary: {
      vi: 'Chinh phục chứng chỉ quốc tế AWS DVA-C02, chuẩn hóa kiến thức chuyên sâu về phát triển, bảo mật, triển khai CI/CD và gỡ lỗi ứng dụng Cloud-Native trên AWS.',
      en: 'Earned the AWS DVA-C02 credential validating deep proficiency in developing, securing, deploying, and troubleshooting cloud-native AWS workloads.',
    },
    outcomes: [
      {
        vi: 'Củng cố toàn diện mô hình Serverless, IAM least-privilege, container orchestration và observability trên AWS.',
        en: 'Solidified production practices across Serverless, least-privilege IAM, container orchestration, and observability.',
      },
    ],
    tags: ['AWS DVA-C02', 'Cloud Architecture', 'IAM & Security', 'Serverless'],
  },
  {
    id: 'fhub-capstone',
    yearLabel: '08/2026',
    period: '08/2026 – 12/2026',
    kind: 'project',
    title: {
      vi: 'Product Owner & DevOps Lead — FHub & IaC SOC',
      en: 'Product Owner & DevOps Lead — FHub & IaC SOC',
    },
    organization: {
      vi: 'Đồ án Tốt nghiệp SEP490_07 (fhub.com.vn) & Dự án Ansible SOC',
      en: 'Graduation Capstone SEP490_07 (fhub.com.vn) & Native Ansible SOC',
    },
    summary: {
      vi: 'Vận hành 10 microservices đa ngôn ngữ (.NET/Go/Python) của FHub trên cụm K3s + Proxmox VE hybrid-cloud, đồng thời phát triển bộ Ansible playbooks dựng SOC native (Wazuh, Kafka KRaft, n8n, Ollama).',
      en: 'Architected FHub’s 10 polyglot microservices (.NET/Go/Python) on hybrid-cloud K3s + Proxmox VE alongside building an idempotent native Ansible SOC stack (Wazuh, Kafka KRaft, n8n, Ollama).',
    },
    outcomes: [
      {
        vi: 'Tinh chỉnh Linux kernel, tách PostgreSQL LXC loại bỏ OOM và tự động hóa zero-downtime CI/CD trên GitHub Actions.',
        en: 'Eliminated OOM crashes via Linux kernel tuning and isolated PostgreSQL LXC containers with automated zero-downtime CI/CD.',
      },
      {
        vi: 'Xây dựng observability stack (Vector, Prometheus, Grafana Cloud) kèm alert bot chẩn đoán sự cố thời gian thực.',
        en: 'Deployed a lightweight observability stack (Vector, Prometheus, Grafana Cloud) plus a real-time root-cause alert bot.',
      },
    ],
    tags: ['K3s', 'Proxmox VE', 'Kafka KRaft', 'Ansible', 'Go & .NET'],
    linkedRoute: '/projects/fhub',
  },
];
