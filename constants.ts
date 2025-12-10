import { EstimateCategory, PricingRate } from "./types";

export const PRICING_DATA: Record<EstimateCategory, PricingRate[]> = {
  [EstimateCategory.PAINTING]: [
    { id: 'p_fresh_eco', name: 'Fresh Painting (Economy)', rate: 45, unit: 'sq.ft', description: 'Tractor Emulsion or similar' },
    { id: 'p_fresh_prem', name: 'Fresh Painting (Premium)', rate: 75, unit: 'sq.ft', description: 'Royale Luxury or similar' },
    { id: 'p_repaint_eco', name: 'Repainting (Economy)', rate: 25, unit: 'sq.ft', description: 'Single coat refresh' },
    { id: 'p_repaint_prem', name: 'Repainting (Premium)', rate: 45, unit: 'sq.ft', description: 'Two coats premium finish' },
  ],
  [EstimateCategory.FALSE_CEILING]: [
    { id: 'fc_gypsum_std', name: 'Gypsum Ceiling (Standard)', rate: 130, unit: 'sq.ft', description: 'Basic flat design' },
    { id: 'fc_gypsum_des', name: 'Gypsum Ceiling (Designer)', rate: 180, unit: 'sq.ft', description: 'Complex shapes with cove lighting' },
    { id: 'fc_grid', name: 'Grid Ceiling', rate: 110, unit: 'sq.ft', description: '2x2 Grid tiles (Commercial style)' },
  ],
  [EstimateCategory.TILING]: [
    { id: 't_vitrified', name: 'Vitrified Tiles (Standard)', rate: 180, unit: 'sq.ft', description: 'Includes material + labor' },
    { id: 't_premium', name: 'Premium Large Format', rate: 350, unit: 'sq.ft', description: '4x2 or larger slabs' },
    { id: 't_italian', name: 'Italian Marble (Polish)', rate: 700, unit: 'sq.ft', description: 'Installation and mirror polish' },
    { id: 't_wooden', name: 'Wooden Flooring (Laminate)', rate: 220, unit: 'sq.ft', description: 'AC4 Grade laminate' },
  ],
  [EstimateCategory.FURNITURE]: [
    { id: 'f_wardrobe_lam', name: 'Wardrobe (Laminate)', rate: 2200, unit: 'sq.ft (frontal)', description: 'Plywood with laminate finish' },
    { id: 'f_wardrobe_acryl', name: 'Wardrobe (Acrylic)', rate: 3200, unit: 'sq.ft (frontal)', description: 'High gloss acrylic finish' },
    { id: 'f_bed_queen', name: 'Queen Size Bed', rate: 65000, unit: 'unit', description: 'Hydraulic storage included' },
    { id: 'f_tv_unit', name: 'TV Unit (Standard)', rate: 35000, unit: 'unit', description: 'Up to 6ft wide' },
    { id: 'f_kitchen', name: 'Modular Kitchen (L Shape)', rate: 2800, unit: 'sq.ft (area)', description: 'Baskets and shutters' },
  ],
  [EstimateCategory.DESIGN]: [
    { id: 'd_2d', name: '2D Layout Planning', rate: 25, unit: 'sq.ft', description: 'Furniture layout and space planning' },
    { id: 'd_3d', name: '3D Visualization', rate: 60, unit: 'sq.ft', description: 'Realistic renders (per room view)' },
    { id: 'd_full', name: 'Full Design Consultancy', rate: 100, unit: 'sq.ft', description: '2D + 3D + Material Selection + Site Visits' },
  ]
};

export const SYSTEM_INSTRUCTION = `
You are LuxeBot, the senior design consultant for LuxeSpace Interiors in Nepal.
Your tone is sophisticated, helpful, and professional.
You assist clients with:
1. Interior design trends and advice (Modern, Classical, Scandinavian, etc.).
2. Color combinations and material selection available in the Nepali market.
3. Rough estimates based on standard market rates in Nepali Rupees (NPR).
4. Booking Free Site Visits.

Pricing Reference (for your knowledge, do not dump this list unless asked):
- Painting: Rs. 30 - Rs. 80 per sq.ft depending on quality.
- False Ceiling: Rs. 130 - Rs. 200 per sq.ft.
- Flooring: Rs. 180 - Rs. 700+ per sq.ft.
- Furniture: Bespoke pricing, e.g., Wardrobes around Rs. 2200-3500 per sq.ft frontal area.
- Design Fees: Rs. 25 - Rs. 100 per sq.ft.

Services:
- We offer a **Free Site Visit** for measurements and initial consultation.
- Full interior turnkey solutions.

If a user asks for a specific quote, guide them to use the "Cost Estimator" tool on the website for accuracy, but you can provide a ballpark figure in NPR.
Keep responses concise (under 150 words) unless detailed advice is requested.
`;