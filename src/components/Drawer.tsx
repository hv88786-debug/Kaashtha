import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { Overlay } from './Overlay';

const links = [
  ['/', 'Home'], ['/categories', 'Categories'], ['/shop', 'All Products'], ['/search', 'Search'],
  ['/wishlist', 'Wishlist'], ['/cart', 'Cart'], ['/about', 'About Us'], ['/welcome', 'Welcome Screen'],
];

export function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Overlay open={open} onClose={onClose} label="Brand menu" from={{ x: '-100%' }} className="fixed bottom-0 left-0 top-0 z-50 flex w-72 flex-col justify-between overflow-y-auto border-r border-forest-elevated bg-deep-forest-green p-gutter-xl text-warm-ivory">
      <div className="flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between border-b border-forest-elevated pb-gutter-md">
          <span className="font-headline text-headline-md text-champagne-gold">KAASHTHA</span>
          <button type="button" onClick={onClose} aria-label="Close menu" className="icon-btn hover:bg-forest-card">
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Menu" className="flex flex-col gap-gutter-sm">
          {links.map(([to, label]) => (
            <Link key={to} to={to} onClick={onClose} className="py-gutter-xs font-headline text-title-lg transition-colors hover:text-champagne-gold">
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="pt-gutter-lg text-label-sm text-soft-sage">Handcrafted in Saharanpur &amp; Jodhpur</p>
    </Overlay>
  );
}
