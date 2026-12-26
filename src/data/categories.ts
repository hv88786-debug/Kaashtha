import { products, type CategoryId } from './products';

export const categories: { id: CategoryId; name: string; tagline: string; image: string }[] = [
  { id: 'home-decor', name: 'Home Décor', tagline: 'Beautify Your Space', image: 'hero' },
  { id: 'showpieces', name: 'Wooden Showpieces', tagline: 'Sculptural Elegance', image: 'elephant' },
  { id: 'wall-art', name: 'Wall Art', tagline: 'Artistry in Relief', image: 'tree-art' },
  { id: 'furniture', name: 'Furniture', tagline: 'Crafted Comfort', image: 'living' },
  { id: 'kitchen', name: 'Kitchen & Dining', tagline: 'Earthy Tableware', image: 'salad-bowl' },
  { id: 'gifts', name: 'Gifts', tagline: 'Thoughtful Always', image: 'keepsake-box' },
];

export const countIn = (id: CategoryId) => products.filter((p) => p.categories.includes(id)).length;
