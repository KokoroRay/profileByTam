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
    vi: 'Kỹ sư Phần mềm tốt nghiệp tại Đại học FPT Cần Thơ, sở hữu chứng chỉ AWS Certified Developer – Associate. Tập trung vào microservices đa ngôn ngữ (.NET 10, Go, Spring Boot), Kubernetes (K8s, K3s), AWS Multi-AZ & Serverless, CI/CD zero-downtime và hệ thống AI/RAG production.',
    en: 'Software Engineering graduate from FPT University Can Tho and AWS Certified Developer – Associate. Focused on polyglot microservices (.NET 10, Go, Spring Boot), Kubernetes (K8s, K3s), AWS Multi-AZ & Serverless, zero-downtime CI/CD, and production AI/RAG systems.',
  },
  tagline: '“Powered by passion, funded by your job offers.”',
  location: {
    vi: 'Bình Thủy, Cần Thơ · Cà Mau, Việt Nam',
    en: 'Binh Thuy, Can Tho · Ca Mau, Vietnam',
  },
  university: {
    vi: 'Đại học FPT Cần Thơ · Kỹ thuật Phần mềm (2022 – 2026)',
    en: 'FPT University Can Tho · Software Engineering (2022 – 2026)',
  },
  email: 'tamnguyen.engineer.work@gmail.com',
  phone: '0933561709',
  phoneDisplay: '0933 561 709',
  website: 'https://kokororay.io.vn',
  fhubUrl: 'https://fhub.com.vn',
  fhubOpsUrl: 'https://ops.fhub.com.vn',
  objectives: {
    shortTerm: {
      vi: 'Áp dụng tư duy Backend vững chắc và nền tảng kiến trúc Cloud để thiết kế, xây dựng những hệ thống có khả năng mở rộng và chịu tải ổn định.',
      en: 'Apply solid backend engineering and cloud architecture fundamentals to design and build scalable, resilient production systems.',
    },
    longTerm: {
      vi: 'Phát triển thành Kỹ sư DevOps chuyên nghiệp, làm chủ tự động hóa hạ tầng, đường ống CI/CD, khả năng quan sát hệ thống và tối ưu toàn diện vòng đời phát triển phần mềm.',
      en: 'Advance into a professional DevOps Engineer mastering infrastructure automation, CI/CD pipelines, production observability, and end-to-end software delivery.',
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
      value: '8',
      label: { vi: 'Microservices đa ngôn ngữ', en: 'Polyglot Microservices' },
      detail: { vi: '9 K8s workloads trên Proxmox VE · FHub', en: '9 K8s workloads on Proxmox VE · FHub' },
      route: '/projects/fhub',
    },
    {
      id: 'aws-apis',
      value: '19+',
      label: { vi: 'Chức năng LMS & AWS Multi-AZ', en: 'LMS Modules & AWS Multi-AZ' },
      detail: { vi: '143 BE endpoints · ECS Fargate · MediaConvert', en: '143 BE endpoints · ECS Fargate · MediaConvert' },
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
      id: 'quality',
      value: '2,707',
      label: { vi: 'Test Cases (100% Pass) & k6', en: 'Automated Tests (100%) & k6' },
      detail: { vi: '1,554 Unit · 1,153 System · 100-VU Load Test', en: '1,554 Unit · 1,153 System · 100-VU Load Test' },
      route: '/projects/fhub',
    },
  ] as SnapshotMetric[],
};
