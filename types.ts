export enum EstimateCategory {
  PAINTING = 'Painting',
  FALSE_CEILING = 'False Ceiling',
  TILING = 'Flooring & Tiling',
  FURNITURE = 'Furniture',
  DESIGN = 'Design Consultation'
}

export interface PricingRate {
  id: string;
  name: string;
  rate: number; // per sqft or per unit
  unit: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface EstimateItem {
  category: EstimateCategory;
  subType: string;
  areaOrCount: number;
  rate: number;
  total: number;
}