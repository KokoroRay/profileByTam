import { assetUrl } from '../lib/assetUrl';

export type SanzoPlateId = 'santorini' | 'zermatt' | 'kyoto' | 'kirkjufell' | '190' | '216';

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
  subtitleVi: string;
  subtitleEn: string;
  noteVi: string;
  noteEn: string;
  themeColor: string;
  /** Verified real photograph (Unsplash open license) for blurred backdrop & medallion */
  backdropSrc?: string;
  photoCredit?: string;
  swatches: SanzoSwatch[];
}

/**
 * Four distinct real-world landscapes paired with Sanzo Wada's
 * "A Dictionary of Color Combinations Vol. 1" (1933–1934, Seigensha),
 * plus two pure-print editions without photographic backdrops.
 */
export const SANZO_PLATES: SanzoPlate[] = [
  {
    id: 'santorini',
    combinationNumber: 131,
    colorCount: 4,
    mode: 'light',
    regionLabelVi: 'Santorini',
    regionLabelEn: 'Santorini',
    subtitleVi: 'Oia · Biển Địa Trung Hải',
    subtitleEn: 'Oia · Mediterranean Aegean',
    noteVi:
      'Sắc biển Aegean trong trẻo (#1A6F82), vòm đá vôi trắng ấm (#F6F3EC) và ánh đèn hổ phách – đất nung (#C56330) lấy từ ảnh chụp thực tế tại Oia, Hy Lạp.',
    noteEn:
      'Luminous Aegean cerulean (#1A6F82), warm whitewashed limestone (#F6F3EC), and golden terracotta lantern warmth (#C56330) drawn from real Oia photography.',
    themeColor: '#EEF2F1',
    backdropSrc: assetUrl('assets/regions/santorini.jpg'),
    photoCredit: 'Real Photography · Unsplash (Oia, Greece)',
    swatches: [
      {
        name: 'Aegean Peacock',
        jpName: '浅葱青',
        hex: '#1A6F82',
        roleVi: 'Sắc biển Địa Trung Hải',
        roleEn: 'Aegean Sea Blue',
      },
      {
        name: 'Coastal Sky',
        jpName: '空色',
        hex: '#7CB3C9',
        roleVi: 'Chân trời xanh sáng',
        roleEn: 'Sunlit Horizon Sky',
      },
      {
        name: 'Limestone White',
        jpName: '石灰白',
        hex: '#F6F3EC',
        roleVi: 'Bề mặt đá vôi ấm',
        roleEn: 'Whitewashed Stone',
      },
      {
        name: 'Amber Terracotta',
        jpName: '英国赤',
        hex: '#C56330',
        roleVi: '10% ánh đèn ấm',
        roleEn: '10% Lantern Accent',
      },
    ],
  },
  {
    id: 'zermatt',
    combinationNumber: 139,
    colorCount: 4,
    mode: 'light',
    regionLabelVi: 'Zermatt',
    regionLabelEn: 'Zermatt',
    subtitleVi: 'Matterhorn · Băng Hà Thụy Sĩ',
    subtitleEn: 'Matterhorn · Swiss Alps',
    noteVi:
      'Phong cách Thụy Sĩ lạnh giá và tinh khiết: xanh băng hà hồ Riffelsee (#326989), sương núi (#94B4CA), tuyết trắng (#F3F7FB) và điểm nhấn đồng thảo nguyên (#A8683C).',
    noteEn:
      'Crisp Swiss alpine minimalism: glacial Riffelsee blue (#326989), mountain mist (#94B4CA), fresh snow (#F3F7FB), and warm alpine grass bronze (#A8683C).',
    themeColor: '#EEF4F9',
    backdropSrc: assetUrl('assets/regions/zermatt.jpg'),
    photoCredit: 'Real Photography · Ilia Bronskiy / Unsplash (Zermatt)',
    swatches: [
      {
        name: 'Glacial Sky',
        jpName: '氷河青',
        hex: '#326989',
        roleVi: 'Xanh băng hà chủ đạo',
        roleEn: 'Dominant Glacial Blue',
      },
      {
        name: 'Salvia Frost',
        jpName: 'サルビア青',
        hex: '#94B4CA',
        roleVi: 'Sương đỉnh Matterhorn',
        roleEn: 'Matterhorn Mist',
      },
      {
        name: 'Alpine Snow',
        jpName: '雪白',
        hex: '#F3F7FB',
        roleVi: 'Mặt tuyết sáng sạch',
        roleEn: 'Crisp Snowfield',
      },
      {
        name: 'Meadow Bronze',
        jpName: '檜皮色',
        hex: '#A8683C',
        roleVi: '10% điểm nhấn ấm',
        roleEn: '10% Alpine Bronze',
      },
    ],
  },
  {
    id: 'kyoto',
    combinationNumber: 188,
    colorCount: 4,
    mode: 'light',
    regionLabelVi: 'Arashiyama',
    regionLabelEn: 'Arashiyama',
    subtitleVi: 'Rừng Trúc Sương Sớm · Kyoto',
    subtitleEn: 'Bamboo Mist · Kyoto, Japan',
    noteVi:
      'Phong cách Thiền Nhật Bản thanh tĩnh: xanh trúc ngọc (#275E4B), lá sương Rainette (#85A37B), giấy Washi sáng (#F4F5EE) và 10% đỏ son cổng đền Torii (#C34B2D).',
    noteEn:
      'Serene Japanese Kyoto craft: bamboo jade (#275E4B), misty Rainette green (#85A37B), sunlit Washi ivory (#F4F5EE), and 10% Torii vermilion (#C34B2D).',
    themeColor: '#EEF2EC',
    backdropSrc: assetUrl('assets/regions/kyoto-arashiyama.jpg'),
    photoCredit: 'Real Photography · Unsplash (Arashiyama, Kyoto)',
    swatches: [
      {
        name: 'Bamboo Jade',
        jpName: '竹青緑',
        hex: '#275E4B',
        roleVi: 'Xanh trúc chủ đạo',
        roleEn: 'Dominant Bamboo Jade',
      },
      {
        name: 'Rainette Green',
        jpName: '柳緑',
        hex: '#85A37B',
        roleVi: 'Tán trúc ánh sáng sớm',
        roleEn: 'Sunlit Canopy Mist',
      },
      {
        name: 'Washi Mist',
        jpName: '和紙白',
        hex: '#F4F5EE',
        roleVi: 'Nền giấy Washi dịu',
        roleEn: 'Soft Washi Ground',
      },
      {
        name: 'Torii Vermilion',
        jpName: '朱赤',
        hex: '#C34B2D',
        roleVi: '10% đỏ son đền cổ',
        roleEn: '10% Shrine Vermilion',
      },
    ],
  },
  {
    id: 'kirkjufell',
    combinationNumber: 340,
    colorCount: 4,
    mode: 'dark',
    regionLabelVi: 'Kirkjufell',
    regionLabelEn: 'Kirkjufell',
    subtitleVi: 'Cực Quang Băng Đảo · Iceland',
    subtitleEn: 'Nordic Aurora · Iceland',
    noteVi:
      'Đề xuất nghệ thuật Bắc Âu: đêm vịnh đá bazan trầm tĩnh (#101720) phản chiếu dải cực quang xanh lục khoáng (#55BD96) cùng ánh sương hồng tử đinh hương (#C79EB2).',
    noteEn:
      'Curated Nordic twilight: calm basalt fjord night (#101720) illuminated by restrained mineral aurora green (#55BD96) and pale twilight rose (#C79EB2).',
    themeColor: '#101720',
    backdropSrc: assetUrl('assets/regions/kirkjufell-iceland.jpg'),
    photoCredit: 'Real Photography · Unsplash (Kirkjufell, Iceland)',
    swatches: [
      {
        name: 'Fjord Basalt',
        jpName: '玄武黒',
        hex: '#101720',
        roleVi: 'Nền đêm vịnh băng',
        roleEn: 'Nordic Basalt Ground',
      },
      {
        name: 'Aurora Sea Green',
        jpName: '極光緑',
        hex: '#55BD96',
        roleVi: 'Ánh cực quang chính',
        roleEn: 'Primary Aurora Accent',
      },
      {
        name: 'Twilight Rose',
        jpName: '薄紫紅',
        hex: '#C79EB2',
        roleVi: 'Sương hoàng hôn Bắc Cực',
        roleEn: 'Arctic Twilight Tint',
      },
      {
        name: 'Glacier Mist',
        jpName: '氷霧白',
        hex: '#EAF1F5',
        roleVi: 'Mực chữ tuyết sáng',
        roleEn: 'Snow Ink Typography',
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
    subtitleVi: 'Ấn bản Giấy Mỹ thuật · Thuần màu',
    subtitleEn: 'Pure Print Edition · No Photo',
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
    subtitleVi: 'Ấn bản Than Mực · Thuần màu',
    subtitleEn: 'Pure Charcoal Edition · No Photo',
    noteVi:
      'Tùy chọn chế độ tối thuần không ảnh nền: than chì #111314, Đỏ Hoàng Thạch sắc nét và Xanh Lá Khoáng.',
    noteEn:
      'Minimal dark edition without photo backdrop: neutral Sumi charcoal #111314 balanced with Jasper Red and mineral Green.',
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
