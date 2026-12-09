import {
  CharacterLoadout,
  CosmeticItemMeta,
  EffectId,
  HairColorId,
  HeadwearId,
  OutfitId,
} from '../types';

export const DEFAULT_LOADOUT: CharacterLoadout = {
  headwear: 'cat',
  outfit: 'orange_hoodie',
  hairColor: 'choco',
  effect: 'none',
};

export const DEFAULT_OWNED_ITEMS: string[] = [
  'cat',
  'bunny',
  'cap',
  'orange_hoodie',
  'choco',
  'none',
];

export const COSMETIC_ITEMS: CosmeticItemMeta[] = [
  // 1. Headwear (หมวก & เครื่องประดับหัว)
  {
    id: 'cat',
    category: 'headwear',
    title: 'หูแมวเหมียวแสด',
    subtitle: 'หูแมวสีส้มสดใสน่ารัก',
    price: 0,
    rarity: 'common',
    previewColor: '#FF5C1A',
    secondaryColor: '#FFA6B8',
  },
  {
    id: 'bunny',
    category: 'headwear',
    title: 'หูกระต่ายดุ๊กดิ๊ก',
    subtitle: 'หูกระต่ายขาวนุ่มฟูขยับตามจังหวะวิ่ง',
    price: 0,
    rarity: 'common',
    previewColor: '#FFF5EE',
    secondaryColor: '#FFA6B8',
  },
  {
    id: 'cap',
    category: 'headwear',
    title: 'หมวกแก๊ปสีแสด',
    subtitle: 'หมวกแก๊ปสปอร์ตสุดเท่',
    price: 0,
    rarity: 'common',
    previewColor: '#FF5C1A',
    secondaryColor: '#FFFFFF',
  },
  {
    id: 'headphones',
    category: 'headwear',
    title: 'หูฟังนีออนไซเบอร์',
    subtitle: 'หูฟังเรืองแสงสีฟ้าไซอันสุดล้ำ',
    price: 180,
    rarity: 'rare',
    effectTag: '✨ ออร่าคลื่นนีออนฟ้า',
    auraHex: 0x22d3ee,
    previewColor: '#0EA5E9',
    secondaryColor: '#22D3EE',
  },
  {
    id: 'crown',
    category: 'headwear',
    title: 'มงกุฎราชันคณิต',
    subtitle: 'มงกุฎทองคำประดับอัญมณีแห่งผู้พิชิต',
    price: 240,
    rarity: 'epic',
    effectTag: '👑 ออร่าวงแหวนทองราชัน',
    auraHex: 0xfbbf24,
    previewColor: '#F59E0B',
    secondaryColor: '#EF4444',
  },
  {
    id: 'halo',
    category: 'headwear',
    title: 'วงแหวนนางฟ้าเรืองแสง',
    subtitle: 'วงแหวนแสงสีทองลอยหมุนเหนือศีรษะ',
    price: 280,
    rarity: 'epic',
    effectTag: '✨ ออร่าแสงศักดิ์สิทธิ์',
    auraHex: 0xfde047,
    previewColor: '#FBBF24',
    secondaryColor: '#FEF08A',
  },
  {
    id: 'wizard',
    category: 'headwear',
    title: 'หมวกจอมเวทอวกาศ',
    subtitle: 'หมวกเวทมนตร์สีม่วงดาราคาดแถบทอง',
    price: 340,
    rarity: 'legendary',
    effectTag: '🔮 ออร่าวงเวทดาราม่วง',
    auraHex: 0xa855f7,
    previewColor: '#7C3AED',
    secondaryColor: '#FBBF24',
  },

  // 2. Outfits (เสื้อผ้า & ชุดแฟชั่น)
  {
    id: 'orange_hoodie',
    category: 'outfit',
    title: 'ฮู้ดดี้ส้มต้นฉบับ',
    subtitle: 'เสื้อฮู้ดสีส้มซิกเนเจอร์พร้อมกระเป๋าหน้า',
    price: 0,
    rarity: 'common',
    previewColor: '#FF6426',
    secondaryColor: '#1F2028',
  },
  {
    id: 'sky_uniform',
    category: 'outfit',
    title: 'ชุดนักเรียนฟ้าพาสเทล',
    subtitle: 'เสื้อเบลเซอร์สีฟ้าสดใสคาดไทส้ม',
    price: 140,
    rarity: 'rare',
    effectTag: '💠 ออร่าสายลมฟ้าคราม',
    auraHex: 0x38bdf8,
    previewColor: '#38BDF8',
    secondaryColor: '#1E3A8A',
  },
  {
    id: 'sakura_dress',
    category: 'outfit',
    title: 'ชุดซากุระชมพูหวาน',
    subtitle: 'ชุดชมพูพาสเทลพร้อมออร่ากลีบดอกไม้',
    price: 220,
    rarity: 'epic',
    effectTag: '🌸 ออร่ากลีบซากุระชมพู',
    auraHex: 0xf472b6,
    previewColor: '#F472B6',
    secondaryColor: '#FBCFE8',
  },
  {
    id: 'ninja_shadow',
    category: 'outfit',
    title: 'ชุดนินจาเงาอัสนี',
    subtitle: 'ชุดนินจาดำขลิบเขียวมรกตและผ้าพันคอพลิ้ว',
    price: 300,
    rarity: 'epic',
    effectTag: '⚡ ออร่าสายฟ้าเขียวมรกต',
    auraHex: 0x10b981,
    previewColor: '#18181B',
    secondaryColor: '#10B981',
  },
  {
    id: 'galaxy_suit',
    category: 'outfit',
    title: 'ชุดนักบินกาแล็กซี',
    subtitle: 'ชุดอวกาศม่วงนีออนส่องประกายดวงดาว',
    price: 380,
    rarity: 'legendary',
    effectTag: '🌌 ออร่าเนบิวลาดาราจักร',
    auraHex: 0x818cf8,
    previewColor: '#4F46E5',
    secondaryColor: '#38BDF8',
  },
  {
    id: 'golden_champion',
    category: 'outfit',
    title: 'ชุดแชมเปี้ยนทองคำ',
    subtitle: 'เกราะทองคำพร้อมผ้าคลุมแดงและออร่าทอง',
    price: 480,
    rarity: 'legendary',
    effectTag: '🏆 ผ้าคลุมราชัน + ออร่าทองคำ',
    auraHex: 0xf59e0b,
    previewColor: '#F59E0B',
    secondaryColor: '#DC2626',
  },

  // 3. Hair Colors (สีผม — ทุกสีที่ซื้อมีออร่าประกายแสง!)
  {
    id: 'choco',
    category: 'hairColor',
    title: 'น้ำตาลช็อกโกแลต',
    subtitle: 'สีผมน้ำตาลเข้มอบอุ่นเป็นธรรมชาติ',
    price: 0,
    rarity: 'common',
    previewColor: '#3B2820',
  },
  {
    id: 'blonde',
    category: 'hairColor',
    title: 'บลอนด์ทองซันไชน์',
    subtitle: 'สีผมบลอนด์ทองสว่างสดใส',
    price: 90,
    rarity: 'common',
    effectTag: '☀️ ออร่าประกายซันไชน์',
    auraHex: 0xfacc15,
    previewColor: '#F5B82E',
  },
  {
    id: 'sakura_pink',
    category: 'hairColor',
    title: 'ชมพูซากุระพาสเทล',
    subtitle: 'สีผมชมพูหวานละมุนสุดคิวท์',
    price: 110,
    rarity: 'rare',
    effectTag: '🌸 ออร่าชมพูโรสโกลด์',
    auraHex: 0xff7eb6,
    previewColor: '#FF7EB6',
  },
  {
    id: 'cyber_blue',
    category: 'hairColor',
    title: 'ฟ้าไอซ์บลู',
    subtitle: 'สีผมฟ้าคริสตัลเย็นตา',
    price: 120,
    rarity: 'rare',
    effectTag: '❄️ ออร่าฟ้าคริสตัล',
    auraHex: 0x38bdf8,
    previewColor: '#38BDF8',
  },
  {
    id: 'crimson',
    category: 'hairColor',
    title: 'แดงเพลิงเบอร์กันดี',
    subtitle: 'สีผมแดงสดทรงพลังโดดเด่นทุกเลน',
    price: 130,
    rarity: 'rare',
    effectTag: '🔥 ออร่าทับทิมเพลิง',
    auraHex: 0xf43f5e,
    previewColor: '#E11D48',
  },
  {
    id: 'silver_white',
    category: 'hairColor',
    title: 'ขาวซิลเวอร์มูน',
    subtitle: 'สีผมเงินประกายมุกสุดเท่',
    price: 160,
    rarity: 'epic',
    effectTag: '🌙 ออร่าแสงจันทร์สีเงิน',
    auraHex: 0xe2e8f0,
    previewColor: '#E2E8F0',
  },
  {
    id: 'violet_magic',
    category: 'hairColor',
    title: 'ม่วงอเมทิสต์เรืองแสง',
    subtitle: 'สีผมม่วงเวทมนตร์เปล่งแสงอ่อนๆ',
    price: 200,
    rarity: 'epic',
    effectTag: '✨ เส้นผมเรืองแสง + ออร่าม่วง',
    auraHex: 0xa855f7,
    previewColor: '#A855F7',
  },

  // 4. Special Wings & Non-Obstructive Ground Aura Effects (ออร่าพิเศษ ไม่บังจอ)
  {
    id: 'none',
    category: 'effect',
    title: 'ออร่ามาตรฐานตามชุด',
    subtitle: 'แสดงวงแหวนออร่าจากชุด/หมวก/สีผมที่ซื้อ',
    price: 0,
    rarity: 'common',
    previewColor: '#E4E4E7',
  },
  {
    id: 'rainbow_stars',
    category: 'effect',
    title: 'ออร่าวงแหวนสายรุ้ง',
    subtitle: 'วงแหวนแสงพาสเทลหมุนใต้เท้าพร้อมดาวระยิบ',
    price: 200,
    rarity: 'rare',
    effectTag: '🌈 ออร่าพื้นสายรุ้ง (ไม่บังจอ)',
    auraHex: 0xec4899,
    previewColor: '#EC4899',
    secondaryColor: '#38BDF8',
  },
  {
    id: 'ice_crystal',
    category: 'effect',
    title: 'ออร่าเกล็ดหิมะคริสตัล',
    subtitle: 'วงเวทน้ำแข็งโปร่งแสงหมุนระดับพื้นใต้เท้า',
    price: 300,
    rarity: 'epic',
    effectTag: '❄️ วงเวทน้ำแข็งใต้เท้า (ไม่บังจอ)',
    auraHex: 0x38bdf8,
    previewColor: '#38BDF8',
    secondaryColor: '#E0F2FE',
  },
  {
    id: 'fire_wings',
    category: 'effect',
    title: 'ออร่าปีกแสงฟีนิกซ์',
    subtitle: 'ปีกแสงโปร่งใสระดับเอวและวงแหวนเพลิงทอง',
    price: 380,
    rarity: 'legendary',
    effectTag: '🔥 ปีกแสงโปร่งใส + ออร่าทอง',
    auraHex: 0xff6b2b,
    previewColor: '#FF5C1A',
    secondaryColor: '#FACC15',
  },
  {
    id: 'orbit_orbs',
    category: 'effect',
    title: 'ออร่าดาวพิทักษ์โคจร',
    subtitle: 'ดวงแก้วแสงเล็กๆ โคจรระดับต่ำไม่บังสายตา',
    price: 440,
    rarity: 'legendary',
    effectTag: '🪐 ดาวโคจรระดับต่ำ (ไม่บังจอ)',
    auraHex: 0x8b5cf6,
    previewColor: '#8B5CF6',
    secondaryColor: '#F59E0B',
  },
];

export const HAIR_COLOR_HEX: Record<HairColorId, { color: number; emissive: number }> = {
  choco: { color: 0x3b2820, emissive: 0x000000 },
  blonde: { color: 0xf5b82e, emissive: 0x221500 },
  sakura_pink: { color: 0xff7eb6, emissive: 0x240914 },
  cyber_blue: { color: 0x38bdf8, emissive: 0x062030 },
  crimson: { color: 0xe11d48, emissive: 0x20040a },
  silver_white: { color: 0xf1f5f9, emissive: 0x181c22 },
  violet_magic: { color: 0xa855f7, emissive: 0x3b0764 },
};

export interface OutfitPalette {
  torsoColor: number;
  torsoEmissive?: number;
  trimColor: number;
  pantsColor: number;
  hasCape?: boolean;
  capeColor?: number;
  hasScarf?: boolean;
  scarfColor?: number;
}

export const OUTFIT_PALETTES: Record<OutfitId, OutfitPalette> = {
  orange_hoodie: {
    torsoColor: 0xff6426,
    trimColor: 0xffffff,
    pantsColor: 0x1f2028,
  },
  sky_uniform: {
    torsoColor: 0x38bdf8,
    trimColor: 0xff6426,
    pantsColor: 0x1e3a8a,
  },
  sakura_dress: {
    torsoColor: 0xf472b6,
    trimColor: 0xfff1f5,
    pantsColor: 0xbe185d,
  },
  ninja_shadow: {
    torsoColor: 0x18181b,
    trimColor: 0x10b981,
    pantsColor: 0x09090b,
    hasScarf: true,
    scarfColor: 0x10b981,
  },
  galaxy_suit: {
    torsoColor: 0x4338ca,
    torsoEmissive: 0x1e1b4b,
    trimColor: 0x38bdf8,
    pantsColor: 0x1e1b4b,
  },
  golden_champion: {
    torsoColor: 0xf59e0b,
    torsoEmissive: 0x451a03,
    trimColor: 0xfef3c7,
    pantsColor: 0x78350f,
    hasCape: true,
    capeColor: 0xdc2626,
  },
};

export function getCosmeticById(id: string): CosmeticItemMeta | undefined {
  return COSMETIC_ITEMS.find((item) => item.id === id);
}

/**
 * Collects all active aura colors from any purchased items currently equipped
 * (outfit, headwear, hair color, and special effect).
 */
export function getActiveAuraColors(loadout: CharacterLoadout): number[] {
  const colors: number[] = [];
  const effectItem = getCosmeticById(loadout.effect);
  const outfitItem = getCosmeticById(loadout.outfit);
  const hatItem = getCosmeticById(loadout.headwear);
  const hairItem = getCosmeticById(loadout.hairColor);

  if (effectItem?.auraHex) colors.push(effectItem.auraHex);
  if (outfitItem?.auraHex) colors.push(outfitItem.auraHex);
  if (hatItem?.auraHex) colors.push(hatItem.auraHex);
  if (hairItem?.auraHex) colors.push(hairItem.auraHex);

  return colors;
}

export function getRarityLabel(rarity: CosmeticItemMeta['rarity']): string {
  switch (rarity) {
    case 'legendary':
      return 'LEGENDARY ✦';
    case 'epic':
      return 'EPIC ★';
    case 'rare':
      return 'RARE';
    default:
      return 'BASIC';
  }
}

export function isEffectEquipped(effect: EffectId): boolean {
  return effect !== 'none';
}
