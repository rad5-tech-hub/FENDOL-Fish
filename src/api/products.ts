import type { ApiProduct } from '../types';
import packData from '../data/packs.json';

interface MockApiProduct extends ApiProduct {
  description?: string;
  categoryName?: string;
}

const PACK_IMAGES = [
  '/assets/Smoked%20fish%20in%20aesthetic%20detailing%201.png',
  '/assets/landingimages/Smoked%20fish%20presentation%20in%20smoky%20setting.png',
  '/assets/landingimages/Smoked%20fish%20presentation%20in%20smoky%20setting%201.png',
  '/assets/Smoked%20fish%20presentation%20in%20smoky%20setting%201%20(1).png',
  '/assets/landingimages/Smoked%20fishes%20in%20the%20oven%202.png',
  '/assets/process/Smoked%20fishes%20in%20the%20oven%201.png',
  '/assets/process/Smoked%20fish%20presentation%20in%20smoky%20setting%20(1).png',
];

const COMBO_IMAGES = [
  '/assets/landingimages/Smoked%20fish%20presentation%20in%20smoky%20setting%201.png',
  '/assets/process/butcher%20preparing%20fresh%20catfish%20segments.png',
  '/assets/process/Parcel%20handoff%20with%20Fendol%20Fish%20box%203.png',
  '/assets/process/Smiling%20man%20with%20Fendol%20Fish%20packaging.png',
];

export async function fetchPublicProducts(): Promise<MockApiProduct[]> {
  const mappedPacks: MockApiProduct[] = packData.packs.map((p, idx) => {
    const itemStr = p.items
      .filter((i) => i.quantity > 0)
      .map((i) => `${i.quantity} x ${i.size}`)
      .join(', ');
    return {
      id: `pack-${idx}`,
      productName: p.name,
      basePrice: p.price,
      unit: 'Pack',
      imageUrl: PACK_IMAGES[idx % PACK_IMAGES.length],
      quantityAvailable: 100,
      description: `Kiln-smoked Nigerian catfish sorted by size. Options include ${itemStr}.`,
      categoryName: 'Packs',
    };
  });

  const mappedCombos: MockApiProduct[] = packData.combos.map((c, idx) => {
    return {
      id: `combo-${idx}`,
      productName: c.name,
      basePrice: c.packs[0]?.price || 0,
      unit: 'Combo',
      imageUrl: COMBO_IMAGES[idx % COMBO_IMAGES.length],
      quantityAvailable: 100,
      description: c.description,
      categoryName: 'Combos',
    };
  });

  return [...mappedPacks, ...mappedCombos];
}
