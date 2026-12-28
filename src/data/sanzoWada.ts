export type SanzoPlateId = '155' | '211' | '139' | '232' | '241' | '340';

export interface SanzoSwatch {
  name: string;
  jpName: string;
  hex: string;
  roleVi: string;
  roleEn: string;
}

export interface SanzoPlate {
  id: SanzoPlateId;
  combinationNumber: number;
  colorCount: 3 | 4;
  mode: 'dark' | 'light';
  titleVi: string;
  titleEn: string;
  noteVi: string;
  noteEn: string;
  themeColor: string;
  swatches: SanzoSwatch[];
}

/**
 * Verified combinations from:
 * Sanzo Wada — "A Dictionary of Color Combinations Vol. 1"
 * (Haishoku Sōkan, 1933–1934, Seigensha Art Publishing — 159 colors, 348 combinations).
 */
export const SANZO_PLATES: SanzoPlate[] = [
  {
    id: '155',
    combinationNumber: 155,
    colorCount: 3,
    mode: 'dark',
    titleVi: 'Tổ hợp #155 — Mặc định',
    titleEn: 'Combination #155 — Default',
    noteVi:
      'Chàm sâu đối trọng với Đỏ Hoàng Thạch và Xanh Khoáng Benzol — chiều sâu kỹ thuật chuẩn mực cho giao diện dữ liệu.',
    noteEn:
      'Deep Indigo anchored against mineral Jasper Red and Benzol Green — poised contrast built for technical storytelling.',
    themeColor: '#051230',
    swatches: [
      {
        name: 'Deep Indigo',
        jpName: '濃藍',
        hex: '#051230',
        roleVi: 'Nền chủ đạo (Ground)',
        roleEn: 'Dominant Ground',
      },
      {
        name: 'Jasper Red',
        jpName: '碧玉赤',
        hex: '#EB5324',
        roleVi: 'Màu nhấn chính (Primary Accent)',
        roleEn: 'Primary Accent',
      },
      {
        name: 'Benzol Green',
        jpName: 'ベンゾール緑',
        hex: '#00978D',
        roleVi: 'Màu nhấn thứ cấp (Telemetry)',
        roleEn: 'Secondary Telemetry',
      },
    ],
  },
  {
    id: '211',
    combinationNumber: 211,
    colorCount: 3,
    mode: 'dark',
    titleVi: 'Tổ hợp #211 — Ấm áp & Kiến trúc',
    titleEn: 'Combination #211 — Warm Architecture',
    noteVi:
      'Cam Mơ ấm kết hợp Vàng Ô-liu trên nền Chàm Sâu, dịu mắt nhưng giàu sắc thái ấn phẩm in ấn.',
    noteEn:
      'Apricot Orange and Olive Yellow balanced over Deep Indigo for a warm, print-inspired architectural tone.',
    themeColor: '#051230',
    swatches: [
      {
        name: 'Deep Indigo',
        jpName: '濃藍',
        hex: '#051230',
        roleVi: 'Nền chủ đạo (Ground)',
        roleEn: 'Dominant Ground',
      },
      {
        name: 'Apricot Orange',
        jpName: '杏色',
        hex: '#F68C50',
        roleVi: 'Màu nhấn chính (Primary Accent)',
        roleEn: 'Primary Accent',
      },
      {
        name: 'Olive Yellow',
        jpName: 'オリーブ黄',
        hex: '#A6A159',
        roleVi: 'Màu nhấn thứ cấp (Secondary)',
        roleEn: 'Secondary Accent',
      },
    ],
  },
  {
    id: '139',
    combinationNumber: 139,
    colorCount: 3,
    mode: 'dark',
    titleVi: 'Tổ hợp #139 — Trầm tĩnh & Dữ liệu',
    titleEn: 'Combination #139 — Mineral Calm',
    noteVi:
      'Ba sắc độ lạnh hòa hợp giữa Chàm Sâu, Lam Xô Thơm và Xám Trung Tính — tối ưu tập trung đọc biểu đồ dày.',
    noteEn:
      'Cool mineral triad of Deep Indigo, Salvia Blue, and Neutral Gray tuned for dense analytical reading.',
    themeColor: '#051230',
    swatches: [
      {
        name: 'Deep Indigo',
        jpName: '濃藍',
        hex: '#051230',
        roleVi: 'Nền chủ đạo (Ground)',
        roleEn: 'Dominant Ground',
      },
      {
        name: 'Salvia Blue',
        jpName: 'サルビア青',
        hex: '#97ACC8',
        roleVi: 'Màu nhấn chính (Primary Accent)',
        roleEn: 'Primary Accent',
      },
      {
        name: 'Neutral Gray',
        jpName: 'ニュートラル灰',
        hex: '#A2B0AD',
        roleVi: 'Màu nhấn thứ cấp (Secondary)',
        roleEn: 'Secondary Accent',
      },
    ],
  },
  {
    id: '232',
    combinationNumber: 232,
    colorCount: 3,
    mode: 'dark',
    titleVi: 'Tổ hợp #232 — Ấn phẩm Editorial',
    titleEn: 'Combination #232 — Editorial Crimson',
    noteVi:
      'Đỏ Yên Chi sắc sảo cùng Quế Hồng dịu mắt trên nền Chàm Sâu, đậm chất bìa tạp chí thiết kế Nhật Bản.',
    noteEn:
      'Vivid Carmine paired with warm Pinkish Cinnamon over Deep Indigo — unmistakable Shōwa editorial poise.',
    themeColor: '#051230',
    swatches: [
      {
        name: 'Deep Indigo',
        jpName: '濃藍',
        hex: '#051230',
        roleVi: 'Nền chủ đạo (Ground)',
        roleEn: 'Dominant Ground',
      },
      {
        name: 'Carmine',
        jpName: '洋紅',
        hex: '#CC1236',
        roleVi: 'Màu nhấn chính (Primary Accent)',
        roleEn: 'Primary Accent',
      },
      {
        name: 'Pinkish Cinnamon',
        jpName: '肉桂桃',
        hex: '#EEB480',
        roleVi: 'Màu nhấn thứ cấp (Secondary)',
        roleEn: 'Secondary Accent',
      },
    ],
  },
  {
    id: '241',
    combinationNumber: 241,
    colorCount: 4,
    mode: 'light',
    titleVi: 'Tổ hợp #241 — Nền giấy sáng Shōwa',
    titleEn: 'Combination #241 — Shōwa Light Paper',
    noteVi:
      'Tổ hợp 4 màu kinh điển trên nền Vàng Chanh Nhạt, chữ Lam Medici Đậm và điểm nhấn Đỏ Cam rực rỡ như trang in Vol. 1.',
    noteEn:
      'Classic 4-color light paper plate: Pale Lemon Yellow ground, Dark Medici Blue ink, Isabella tone, and Red Orange focus.',
    themeColor: '#F5EECA',
    swatches: [
      {
        name: 'Pale Lemon Yellow',
        jpName: '淡檸檬黄',
        hex: '#FFEFAE',
        roleVi: 'Tông giấy sáng (Paper Ground)',
        roleEn: 'Light Paper Ground',
      },
      {
        name: 'Dark Medici Blue',
        jpName: '暗メディチ青',
        hex: '#547076',
        roleVi: 'Màu mực & kết cấu (Ink & Structure)',
        roleEn: 'Ink & Structure',
      },
      {
        name: 'Red Orange',
        jpName: '朱色',
        hex: '#DD4027',
        roleVi: 'Màu nhấn chính (Primary Accent)',
        roleEn: 'Primary Accent',
      },
      {
        name: 'Isabella Color',
        jpName: 'イザベラ色',
        hex: '#C5A56E',
        roleVi: 'Màu phụ trợ (Warm Rule)',
        roleEn: 'Warm Secondary',
      },
    ],
  },
  {
    id: '340',
    combinationNumber: 340,
    colorCount: 4,
    mode: 'dark',
    titleVi: 'Tổ hợp #340 — Đen Mực & Đỏ Đào',
    titleEn: 'Combination #340 — Sumi Ink & Peach Red',
    noteVi:
      'Cầu nối mạnh mẽ giữa Sanzo Wada Vol. 1 và Bad Apple: Đen thuần kết hợp Đỏ Đào, Xanh Biển và Xám Trung Tính.',
    noteEn:
      'High-contrast bridge toward monochrome: pure Black ink energized by Peach Red, Sea Green, and Neutral Gray.',
    themeColor: '#000000',
    swatches: [
      {
        name: 'Black',
        jpName: '黒',
        hex: '#000000',
        roleVi: 'Nền đen mực (Sumi Ground)',
        roleEn: 'Pure Ink Ground',
      },
      {
        name: 'Peach Red',
        jpName: '桃赤',
        hex: '#F15A30',
        roleVi: 'Màu nhấn chính (Primary Accent)',
        roleEn: 'Primary Accent',
      },
      {
        name: 'Sea Green',
        jpName: '海緑',
        hex: '#00B49B',
        roleVi: 'Màu nhấn thứ cấp (Secondary)',
        roleEn: 'Secondary Accent',
      },
      {
        name: 'Neutral Gray',
        jpName: 'ニュートラル灰',
        hex: '#A2B0AD',
        roleVi: 'Tông trung tính (Structure)',
        roleEn: 'Neutral Structure',
      },
    ],
  },
];

export function getSanzoPlate(id: SanzoPlateId): SanzoPlate {
  return SANZO_PLATES.find((p) => p.id === id) ?? SANZO_PLATES[0];
}
