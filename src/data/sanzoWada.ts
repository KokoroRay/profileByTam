import { assetUrl } from '../lib/assetUrl';

export type SanzoPlateId = 'mediterranean' | 'alpine' | '190' | '216';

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
  regionLabelVi: string;
  regionLabelEn: string;
  titleVi: string;
  titleEn: string;
  noteVi: string;
  noteEn: string;
  themeColor: string;
  /** Optional real atmospheric landscape photo for blurred backdrop & region medallion */
  backdropSrc?: string;
  swatches: SanzoSwatch[];
}

/**
 * Curated Atmospheric Regions harmonized with Sanzo Wada's
 * "A Dictionary of Color Combinations Vol. 1" (1933–1934, Seigensha).
 * Zero flat corporate blues — every pigment derives from coastal, glacial, or print materials.
 */
export const SANZO_PLATES: SanzoPlate[] = [
  {
    id: 'mediterranean',
    combinationNumber: 131,
    colorCount: 4,
    mode: 'light',
    regionLabelVi: 'Địa Trung Hải',
    regionLabelEn: 'Mediterranean',
    titleVi: 'Địa Trung Hải · Sanzo Wada #131',
    titleEn: 'Mediterranean Coast · Sanzo Wada #131',
    noteVi:
      'Xanh biển Aegean trong trẻo (#1D7486), vòm đá vôi nắng ấm (#F6F3EC) và điểm nhấn đất nung Terracotta tiết chế (#BF5A34) kèm ảnh bờ biển mờ chiều sâu.',
    noteEn:
      'Sunlit Aegean sea blue (#1D7486), warm whitewashed limestone (#F6F3EC), and restrained terracotta clay (#BF5A34) backed by a softly blurred coastal horizon.',
    themeColor: '#EEF3F3',
    backdropSrc: assetUrl('assets/regions/mediterranean.jpg'),
    swatches: [
      {
        name: 'Aegean Peacock',
        jpName: '浅葱青',
        hex: '#1D7486',
        roleVi: 'Sắc biển Địa Trung Hải',
        roleEn: 'Aegean Sea Cerulean',
      },
      {
        name: 'Coastal Sky',
        jpName: '空色',
        hex: '#8EBAD2',
        roleVi: 'Ánh trời sáng dịu',
        roleEn: 'Sunlit Coastal Sky',
      },
      {
        name: 'Warm Limestone',
        jpName: '石灰白',
        hex: '#F6F3EC',
        roleVi: 'Bề mặt đá vôi ấm',
        roleEn: 'Whitewashed Limestone',
      },
      {
        name: 'Terracotta Clay',
        jpName: '英国赤',
        hex: '#BF5A34',
        roleVi: '10% điểm nhấn ấm',
        roleEn: '10% Terracotta Accent',
      },
    ],
  },
  {
    id: 'alpine',
    combinationNumber: 139,
    colorCount: 4,
    mode: 'light',
    regionLabelVi: 'Núi Tuyết',
    regionLabelEn: 'Alpine Snow',
    titleVi: 'Núi Tuyết Lạnh Giá · Sanzo Wada #139',
    titleEn: 'Alpine Snow Peak · Sanzo Wada #139',
    noteVi:
      'Bầu trời băng hà trong vắt (#386F90), tuyết trắng tinh khiết (#F3F7FB), bóng núi xanh sương (#9BBBD0) và nét nhấn đồng băng tiết chế.',
    noteEn:
      'Crystalline winter glacier sky (#386F90), crisp sunlit snowfield (#F3F7FB), cool alpine ridge mist (#9BBBD0), and restrained frosted bronze accents.',
    themeColor: '#EFF5FA',
    backdropSrc: assetUrl('assets/regions/alpine-snow.jpg'),
    swatches: [
      {
        name: 'Glacial Sky',
        jpName: '氷河青',
        hex: '#386F90',
        roleVi: 'Xanh băng hà chủ đạo',
        roleEn: 'Dominant Glacial Blue',
      },
      {
        name: 'Salvia Frost',
        jpName: 'サルビア青',
        hex: '#9BBBD0',
        roleVi: 'Sương núi lạnh giá',
        roleEn: 'Alpine Ridge Mist',
      },
      {
        name: 'Fresh Snow',
        jpName: '雪白',
        hex: '#F3F7FB',
        roleVi: 'Mặt tuyết sáng sạch',
        roleEn: 'Crisp Snowfield',
      },
      {
        name: 'Pine Slate',
        jpName: '濃藍灰',
        hex: '#132B3D',
        roleVi: 'Mực chữ chiều sâu',
        roleEn: 'Deep Pine-Slate Ink',
      },
    ],
  },
  {
    id: '190',
    combinationNumber: 190,
    colorCount: 3,
    mode: 'light',
    regionLabelVi: 'Giấy Kyoto',
    regionLabelEn: 'Kyoto Paper',
    titleVi: 'Giấy Ngà Nhật Bản · Sanzo Wada #190',
    titleEn: 'Kyoto Ivory Paper · Sanzo Wada #190',
    noteVi:
      'Không ảnh nền — thuần chất giấy mỹ thuật Ivory Buff ấm cổ điển, chữ mực Đen Sumi và điểm nhấn Đỏ Gạch Anh quốc.',
    noteEn:
      'Pure print edition without photo backdrop: warm Ivory Buff paper ground, Sumi Black ink, and classic English Red focus.',
    themeColor: '#F4EFE2',
    swatches: [
      {
        name: 'Ivory Buff',
        jpName: '象牙黄',
        hex: '#EBD3A2',
        roleVi: 'Tông giấy sáng',
        roleEn: 'Warm Paper Ground',
      },
      {
        name: 'English Red',
        jpName: '英国赤',
        hex: '#D96629',
        roleVi: 'Màu nhấn chính',
        roleEn: 'Primary Accent',
      },
      {
        name: 'Black',
        jpName: '黒',
        hex: '#111314',
        roleVi: 'Mực chữ & kết cấu',
        roleEn: 'Ink & Structure',
      },
    ],
  },
  {
    id: '216',
    combinationNumber: 216,
    colorCount: 3,
    mode: 'dark',
    regionLabelVi: 'Đêm Sumi',
    regionLabelEn: 'Sumi Night',
    titleVi: 'Đêm Than Mực · Sanzo Wada #216',
    titleEn: 'Sumi Charcoal Night · Sanzo Wada #216',
    noteVi:
      'Tùy chọn chế độ tối trung tính: nền than chì #111314, Đỏ Hoàng Thạch sắc nét và Xanh Lá Khoáng dịu mắt.',
    noteEn:
      'Optional dark-mode plate: neutral Sumi charcoal #111314 balanced with Jasper Red and mineral Green.',
    themeColor: '#111314',
    swatches: [
      {
        name: 'Black',
        jpName: '黒',
        hex: '#111314',
        roleVi: 'Nền than mực',
        roleEn: 'Neutral Charcoal Ground',
      },
      {
        name: 'Jasper Red',
        jpName: '碧玉赤',
        hex: '#EB5324',
        roleVi: 'Màu nhấn chính',
        roleEn: 'Primary Accent',
      },
      {
        name: 'Green',
        jpName: '緑',
        hex: '#489B6E',
        roleVi: 'Màu nhấn thứ cấp',
        roleEn: 'Secondary Telemetry',
      },
    ],
  },
];

export function getSanzoPlate(id: SanzoPlateId): SanzoPlate {
  return SANZO_PLATES.find((p) => p.id === id) ?? SANZO_PLATES[0];
}
