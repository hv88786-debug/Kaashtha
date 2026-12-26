import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import type { Product } from '../data/products';
import { inr } from '../lib/format';
import { SmartImage } from './SmartImage';
import { WishlistButton } from './WishlistButton';
import type { Tone } from './Header';

interface Props {
  product: Product;
  tone?: Tone;
  index?: number;
  footer?: React.ReactNode;
}

export function ProductCard({ product, tone = 'light', index = 0, footer }: Props) {
  const dark = tone === 'dark';
  return (
    <m.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index, 7) * 0.05 }}
      className="h-full"
    >
      <div className={`card-lift group relative flex h-full flex-col overflow-hidden rounded-lg border ${dark ? 'border-forest-elevated bg-forest-card card-dark-ambient' : 'border-ivory-border bg-ivory-tint card-ambient'}`}>
        <Link to={`/product/${product.id}`} className="flex flex-1 flex-col">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <SmartImage name={product.id} alt={product.name} className="group-hover:scale-105" />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-gutter-xs p-gutter-md">
            <h3 className={`line-clamp-2 font-title text-title-md ${dark ? 'text-warm-ivory' : 'text-charcoal'}`}>{product.name}</h3>
            <p className={`text-label-lg tabular-nums ${dark ? 'text-champagne-gold' : 'text-walnut-brown'}`}>{inr(product.price)}</p>
          </div>
        </Link>
        <WishlistButton product={product} iconClass="text-title-lg" className="absolute right-gutter-sm top-gutter-sm flex h-9 w-9 items-center justify-center rounded-full bg-ivory-tint/90 text-walnut-brown backdrop-blur-sm transition-transform active:scale-90" />
        {footer && <div className="px-gutter-md pb-gutter-md">{footer}</div>}
      </div>
    </m.article>
  );
}
