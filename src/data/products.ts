export type CategoryId = 'home-decor' | 'showpieces' | 'wall-art' | 'furniture' | 'kitchen' | 'gifts';

export interface Product {
  id: string;
  name: string;
  price: number;
  mrp: number;
  categories: CategoryId[];
  type: string;
  material: 'Teak' | 'Rosewood' | 'Walnut' | 'Mango Wood' | 'Acacia' | 'Olive Wood';
  dimensions: string;
  finish: string;
  origin: string;
  description: string;
  rating: number;
  reviews: number;
  bestseller?: boolean;
  isNew?: boolean;
}

/** Demo catalogue. Prices, ratings and review counts are sample data. */
export const products: Product[] = [
  { id: 'lantern', name: 'Carved Wooden Lantern', price: 1799, mrp: 2499, categories: ['home-decor', 'gifts'], type: 'Lanterns', material: 'Teak', dimensions: '28 × 16 × 16 cm', finish: 'Natural Beeswax', origin: 'Saharanpur, India', description: 'A hand-carved Indian teakwood lantern featuring intricate lattice jali work. Designed to cast warm, poetic shadows across quiet evenings and reading corners.', rating: 4.8, reviews: 234, bestseller: true },
  { id: 'tree-art', name: 'Tree of Life Wall Art', price: 1499, mrp: 1999, categories: ['wall-art', 'home-decor'], type: 'Wall Art', material: 'Rosewood', dimensions: '60 × 60 × 3 cm', finish: 'Hand-rubbed Oil', origin: 'Jodhpur, India', description: 'A circular relief carving of the Tree of Life, its roots and branches woven into a single border. A quiet centrepiece for an entryway or living room.', rating: 4.9, reviews: 187, bestseller: true },
  { id: 'elephant', name: 'Rosewood Elephant', price: 2299, mrp: 2999, categories: ['showpieces', 'gifts'], type: 'Figurines', material: 'Rosewood', dimensions: '24 × 12 × 20 cm', finish: 'Polished Lacquer-free', origin: 'Mysuru, India', description: 'A ceremonial elephant with floral carving across its saddle cloth, shaped from a single block of rosewood.', rating: 4.9, reviews: 142, isNew: true },
  { id: 'walnut-bowl', name: 'Walnut Serving Bowl', price: 999, mrp: 1399, categories: ['kitchen', 'home-decor'], type: 'Bowls', material: 'Walnut', dimensions: '26 × 26 × 9 cm', finish: 'Food-safe Oil', origin: 'Srinagar, India', description: 'Hand-turned from walnut with a deep, even grain. Equally good for fruit, salads or keys by the door.', rating: 4.7, reviews: 98, isNew: true },
  { id: 'lamp', name: 'Jali Table Lamp', price: 1599, mrp: 2199, categories: ['home-decor'], type: 'Lamps', material: 'Mango Wood', dimensions: '45 × 24 × 24 cm', finish: 'Matte Walnut Stain', origin: 'Saharanpur, India', description: 'A carved wooden base and pierced jali shade that throws a soft patterned glow. Bulb not included.', rating: 4.6, reviews: 76, bestseller: true },
  { id: 'wall-panel', name: 'Teak Jali Wall Panel', price: 2499, mrp: 3299, categories: ['wall-art'], type: 'Wall Art', material: 'Teak', dimensions: '60 × 60 × 4 cm', finish: 'Antique Wax', origin: 'Jodhpur, India', description: 'Geometric star lattice set in a deep frame. The layered carving shifts character as daylight moves across it.', rating: 4.8, reviews: 64 },
  { id: 'salad-bowl', name: 'Acacia Salad Bowl Set', price: 1899, mrp: 2399, categories: ['kitchen', 'gifts'], type: 'Bowls', material: 'Acacia', dimensions: '32 × 32 × 11 cm', finish: 'Food-safe Oil', origin: 'Jaipur, India', description: 'A generous salad bowl with two carved servers, made for long family lunches.', rating: 4.7, reviews: 121, bestseller: true },
  { id: 'mortar', name: 'Olive Wood Mortar & Pestle', price: 849, mrp: 1099, categories: ['kitchen'], type: 'Tableware', material: 'Olive Wood', dimensions: '14 × 14 × 10 cm', finish: 'Food-safe Oil', origin: 'Jaipur, India', description: 'A heavy, swirling-grain mortar for fresh masalas and chutneys.', rating: 4.5, reviews: 53 },
  { id: 'keepsake-box', name: 'Rosewood Keepsake Box', price: 1299, mrp: 1699, categories: ['gifts', 'showpieces'], type: 'Boxes', material: 'Rosewood', dimensions: '22 × 14 × 10 cm', finish: 'Hand Polish', origin: 'Saharanpur, India', description: 'A brass-hinged box with softly rounded corners, tied with linen and ready to gift.', rating: 4.8, reviews: 89, isNew: true },
  { id: 'coasters', name: 'Live-Edge Coaster Set', price: 499, mrp: 699, categories: ['kitchen', 'gifts'], type: 'Tableware', material: 'Acacia', dimensions: '10 cm, set of 4', finish: 'Water-resistant Oil', origin: 'Dehradun, India', description: 'Four bark-edged slices, each with its own rings. No two sets are alike.', rating: 4.6, reviews: 167 },
  { id: 'vase-set', name: 'Turned Wood Vase Trio', price: 2199, mrp: 2799, categories: ['home-decor', 'showpieces'], type: 'Vases', material: 'Mango Wood', dimensions: 'Tallest 30 cm', finish: 'Distressed Wax', origin: 'Jodhpur, India', description: 'Three turned vases in varied heights for dried grasses and branches. Stems not included.', rating: 4.6, reviews: 41, isNew: true },
  { id: 'serving-trays', name: 'Nesting Serving Trays', price: 1699, mrp: 2199, categories: ['kitchen', 'home-decor'], type: 'Trays', material: 'Mango Wood', dimensions: 'Largest 42 × 28 cm, set of 4', finish: 'Food-safe Oil', origin: 'Jaipur, India', description: 'Four rustic trays that stack neatly and move from kitchen to coffee table.', rating: 4.5, reviews: 72 },
  { id: 'lounge-chair', name: 'Cane-Back Lounge Chair', price: 12999, mrp: 16999, categories: ['furniture'], type: 'Chairs', material: 'Teak', dimensions: '74 × 80 × 76 cm', finish: 'Natural Matte', origin: 'Jodhpur, India', description: 'A low teak lounge chair with a woven cane seat and back. Cushion and throw shown for styling.', rating: 4.7, reviews: 38, bestseller: true },
  { id: 'side-stool', name: 'Round Teak Side Stool', price: 3499, mrp: 4299, categories: ['furniture'], type: 'Stools', material: 'Teak', dimensions: '40 × 40 × 45 cm', finish: 'Natural Matte', origin: 'Jodhpur, India', description: 'A sturdy four-legged stool that doubles as a side table.', rating: 4.6, reviews: 29 },
  { id: 'console-table', name: 'Walnut Console Table', price: 18499, mrp: 22999, categories: ['furniture'], type: 'Tables', material: 'Walnut', dimensions: '120 × 38 × 78 cm', finish: 'Satin Oil', origin: 'Saharanpur, India', description: 'A slim two-drawer console for hallways and living rooms. Décor shown is sold separately.', rating: 4.8, reviews: 22 },
];

export const productById = (id: string) => products.find((p) => p.id === id);

export const galleryOf = (id: string) => [id, `${id}-d1`, `${id}-d2`];
