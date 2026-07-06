import type { ApiResponse, ApiProduct } from '../types';
import packData from '../data/packs.json';

// Define an extended type to include description and category for the hook to use
interface MockApiProduct extends ApiProduct {
  description?: string;
  categoryName?: string;
}

export async function fetchPublicProducts(): Promise<MockApiProduct[]> {
  // Simulate network delay if desired, or return immediately
  const mappedPacks: MockApiProduct[] = packData.packs.map((p, idx) => {
    const itemStr = p.items.filter(i => i.quantity > 0).map(i => `${i.quantity} x ${i.size}`).join(', ');
    return {
      id: `pack-${idx}`,
      productName: p.name,
      basePrice: p.price,
      unit: 'Pack',
      imageUrl: '/assets/landingimages/Smoked fish presentation in smoky setting.png',
      quantityAvailable: 100,
      description: `Premium quality smoked catfish. Includes: ${itemStr}.`,
      categoryName: 'Packs'
    };
  });

  const mappedCombos: MockApiProduct[] = packData.combos.map((c, idx) => {
    return {
      id: `combo-${idx}`,
      productName: c.name,
      basePrice: c.packs[0]?.price || 0,
      unit: 'Combo',
      imageUrl: '/assets/landingimages/Smoked fish presentation in smoky setting.png',
      quantityAvailable: 100,
      description: c.description,
      categoryName: 'Combos'
    };
  });

  return [...mappedPacks, ...mappedCombos];
}
