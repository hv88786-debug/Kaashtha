import { useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { Icon } from './Icon';
import { useStore } from '../store/store';
import type { Product } from '../data/products';

export function WishlistButton({ product, className, iconClass = '' }: { product: Product; className: string; iconClass?: string }) {
  const { wishlist, toggleWishlist } = useStore();
  const [pop, setPop] = useState(false);
  const reduced = useReducedMotion();
  const saved = wishlist.includes(product.id);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`${saved ? 'Remove' : 'Save'} ${product.name} ${saved ? 'from' : 'to'} wishlist`}
      onClick={() => { setPop(true); toggleWishlist(product.id); }}
      className={className}
    >
      <m.span className="flex" animate={pop && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={{ duration: 0.32 }} onAnimationComplete={() => setPop(false)}>
        <Icon name="favorite" filled={saved} className={iconClass} />
      </m.span>
    </button>
  );
}
