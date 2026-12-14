import api from '../lib/api';
import type { ApiProduct, ApiResponse } from '../types';

export interface PublicApiProduct extends ApiProduct {
  description?: string;
  categoryName?: string;
  showOnwebsite?: boolean;
}

const PRODUCT_IMAGES = [
  '/assets/Smoked%20fish%20in%20aesthetic%20detailing%201.png',
  '/assets/landingimages/Smoked%20fish%20presentation%20in%20smoky%20setting.png',
  '/assets/landingimages/Smoked%20fish%20presentation%20in%20smoky%20setting%201.png',
  '/assets/Smoked%20fish%20presentation%20in%20smoky%20setting%201%20(1).png',
  '/assets/landingimages/Smoked%20fishes%20in%20the%20oven%202.png',
  '/assets/process/Smoked%20fishes%20in%20the%20oven%201.png',
  '/assets/process/Smoked%20fish%20presentation%20in%20smoky%20setting%20(1).png',
];

export async function fetchPublicProducts(): Promise<PublicApiProduct[]> {
  const { data } = await api.get<ApiResponse<PublicApiProduct[]>>('/products/public');

  if (!data.success) {
    throw new Error(data.response_message || 'Failed to load products.');
  }

  const rows = data.data ?? [];
  return rows.map((p, idx) => ({
    ...p,
    id: String(p.id),
    productName: p.productName || 'Unnamed Product',
    basePrice: Number(p.basePrice) || 0,
    quantityAvailable: Number(p.quantityAvailable) || 0,
    unit: p.unit || 'Item',
    imageUrl: p.imageUrl || PRODUCT_IMAGES[idx % PRODUCT_IMAGES.length],
    description:
      p.description ||
      `Premium hygienically processed ${p.productName || 'Fendol fish'} from Aba, delivered nationwide.`,
    categoryName:
      p.categoryName ||
      (/pack/i.test(p.productName || '') ? 'Packs' : 'Fresh & Smoked Fish'),
  }));
}
