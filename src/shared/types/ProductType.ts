import type { CategoryType } from './CategoryType';

export interface ProductType {
  id: number;
  name: string;
  description?: string;
  price?: number;
  weight: number;
  length: number;
  height: number;
  width: number;
  diameter: number;
  image?: string;
  category?: CategoryType;
}
