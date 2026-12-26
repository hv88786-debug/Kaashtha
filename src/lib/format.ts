export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

export const discountPercent = (price: number, mrp: number) => Math.round((1 - price / mrp) * 100);

export const pieces = (n: number) => `${n} ${n === 1 ? 'Piece' : 'Pieces'}`;
