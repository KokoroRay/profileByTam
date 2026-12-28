import type { Bilingual } from '../hooks/useI18n';
import { assetUrl } from '../lib/assetUrl';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'facebook' | 'email' | 'phone' | 'website';
  label: Bilingual;
  handle: string;
  href: string;
  external: boolean;
  copyValue?: string;
}

export interface SnapshotMetric {
  id: string;
  value: string;
  label: Bilingual;
  detail: Bilingual;
  route: string;
}

export const PROFILE = {
  fullName: 'Nguyễn Minh Tâm',
  displayName: 'Tam Nguyen',
  alias: 'Ray',
  githubHandle: 'KokoroRay',
  role: {
    vi: 'Backend & DevOps / Cloud Engineer',
    en: 'Backend & DevOps / Cloud Engineer',
  },
  headline: {
    vi: 'Xây dựng hệ thống Backend bền vững và hạ tầng Cloud tự động hóa.',
    en: 'Engineering resilient backend systems and automated cloud infrastructure.',
  },
  subheadline: {
    vi: 'Sinh viên năm cuối ngành Kỹ thuật Phần mềm tại Đại học FPT Cần Thơ, sở hữu chứng chỉ AWS Certified Developer – Associate. Tập trung vào kiến trúc microservices, Kubernetes (K3s), CI/CD zero-downtime và quan sát hệ thống.',
    en: 'Final-year Software Engineering student at FPT University Can Tho and AWS Certified Developer – Associate. Focused on polyglot microservices, Kubernetes (K3s), zero-downtime CI/CD, and cloud observability.',
  },
  tagline: '“Powered by passion, funded by your job offers.”',
  location: {
    vi: 'Bình Thủy, Cần Thơ · Cà Mau, Việt Nam',
    en: 'Binh Thuy, Can Tho · Ca Mau, Vietnam',
  },
  university: {
    vi: 'Đại học FPT Cần Thơ · Kỹ thuật Phần mềm (2022 – Hiện tại)',
    en: 'FPT University Can Tho · Software Engineering (2022 – Present)',
  },
  email: 'tamnguyen.engineer.work@gmail.com',
  phone: '0933561709',
  phoneDisplay: '0933 561 709',
  website: 'https://kokororay.io.vn',
  fhubUrl: 'https://fhub.com.vn',
  objectives: {
    shortTerm: {
      vi: 'Áp dụng tư duy Backend vững chắc và nền tảng kiến trúc Cloud để thiết kế, xây dựng những hệ thống có khả năng mở rộng và chịu tải ổn định.',
      en: 'Apply solid backend engineering and cloud architecture fundamentals to design and build scalable, resilient production systems.',
    },
    longTerm: {
      vi: 'Phát triển thành Kỹ sư DevOps chuyên nghiệp, làm chủ tự động hóa hạ tầng (IaC), đường ống CI/CD và tối ưu toàn diện vòng đời phát triển phần mềm.',
      en: 'Advance into a professional DevOps Engineer mastering Infrastructure as Code, CI/CD automation, and end-to-end software delivery optimization.',
    },
  },
  languages: [
    {
      name: { vi: 'Tiếng Việt', en: 'Vietnamese' },
      level: { vi: 'Bản ngữ', en: 'Native' },
    },
    {
      name: { vi: 'Tiếng Anh', en: 'English' },
      level: { vi: 'Sử dụng chuyên nghiệp trong công việc', en: 'Professional Working Proficiency' },
    },
    {
      name: { vi: 'Tiếng Nhật', en: 'Japanese' },
      level: { vi: 'Cơ bản', en: 'Basic' },
    },
  ],
  certification: {
    title: 'AWS Certified Developer – Associate',
    code: 'DVA-C02',
    issuedDate: '03/2026',
    issuer: 'Amazon Web Services (AWS)',
    verifyUrl: 'https://www.credly.com/badges/b8414a7a-996b-425d-927e-3c6cb3251967/public_url',
    badgeSrc: assetUrl('assets/aws-dva-badge.png'),
  },
  githubStats: {
    repos: 28,
    contributions: '2,350+',
    plan: 'GitHub Pro',
    achievements: ['Pull Shark ×3', 'Pair Extraordinaire', 'Quickdraw', 'YOLO'],
  },
  socials: [
    {
      id: 'email',
      label: { vi: 'Email công việc', en: 'Work Email' },
      handle: 'tamnguyen.engineer.work@gmail.com',
      href: 'mailto:tamnguyen.engineer.work@gmail.com',
      external: false,
      copyValue: 'tamnguyen.engineer.work@gmail.com',
    },
    {
      id: 'phone',
      label: { vi: 'Điện thoại / Zalo', en: 'Phone / Zalo' },
      handle: '0933 561 709',
      href: 'tel:0933561709',
      external: false,
      copyValue: '0933561709',
    },
    {
      id: 'github',
      label: { vi: 'GitHub', en: 'GitHub' },
      handle: 'github.com/KokoroRay',
      href: 'https://github.com/KokoroRay',
      external: true,
    },
    {
      id: 'linkedin',
      label: { vi: 'LinkedIn', en: 'LinkedIn' },
      handle: 'in/tam-nguyen-se-0503se',
      href: 'https://www.linkedin.com/in/tam-nguyen-se-0503se/',
      external: true,
    },
    {
      id: 'facebook',
      label: { vi: 'Facebook', en: 'Facebook' },
      handle: 'kokoro.ray.639',
      href: 'https://www.facebook.com/kokoro.ray.639/',
      external: true,
    },
    {
      id: 'website',
      label: { vi: 'Tên miền cá nhân', en: 'Personal Domain' },
      handle: 'kokororay.io.vn',
      href: 'https://kokororay.io.vn',
      external: true,
    },
  ] as SocialLink[],
  snapshots: [
    {
      id: 'microservices',
      value: '10',
      label: { vi: 'Microservices đa ngôn ngữ', en: 'Polyglot Microservices' },
      detail: { vi: 'K3s trên Proxmox VE · Dự án FHub', en: 'K3s on Proxmox VE · FHub Capstone' },
      route: '/projects/fhub',
    },
    {
      id: 'aws-apis',
      value: '20+',
      label: { vi: 'REST API & AWS Serverless', en: 'REST APIs & AWS Pipelines' },
      detail: { vi: 'ECS Fargate · Lambda · SQS · Rikkeisoft OJT', en: 'ECS Fargate · Lambda · SQS · Rikkeisoft OJT' },
      route: '/projects/lms-rikkei',
    },
    {
      id: 'aws-cert',
      value: 'DVA-C02',
      label: { vi: 'Chứng chỉ AWS Associate', en: 'AWS Developer Associate' },
      detail: { vi: 'Xác thực Credly · Tháng 03/2026', en: 'Credly Verified · March 2026' },
      route: '/journey',
    },
    {
      id: 'repos',
      value: '28',
      label: { vi: 'Kho mã nguồn công khai', en: 'Public Repositories' },
      detail: { vi: '2,350+ đóng góp · @KokoroRay', en: '2,350+ contributions · @KokoroRay' },
      route: '/skills',
    },
  ] as SnapshotMetric[],
};
