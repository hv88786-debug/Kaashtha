import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { m, useReducedMotion } from 'framer-motion';
import { Icon } from './Icon';
import { Emblem } from './Logo';
import { Drawer } from './Drawer';
import { useStore } from '../store/store';

export type Tone = 'light' | 'dark';

const tones = {
  light: { bar: 'bg-light-surface/85 border-ivory-border text-deep-forest-green', hover: 'hover:bg-ivory-card' },
  dark: { bar: 'bg-deep-forest-green/85 border-forest-elevated text-warm-ivory', hover: 'hover:bg-forest-card' },
};

export const desktopLinks = [
  { to: '/', label: 'Home' },
  { to: '/categories', label: 'Categories' },
  { to: '/shop', label: 'Shop' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/about', label: 'About' },
];

export function useBack() {
  const navigate = useNavigate();
  const { key } = useLocation();
  // "default" means this is the first entry, so there is nothing to go back to.
  return () => (key === 'default' ? navigate('/') : navigate(-1));
}

export function CartButton({ tone }: { tone: Tone }) {
  const { count } = useStore();
  const reduced = useReducedMotion();
  return (
    <Link to="/cart" aria-label={`Shopping cart, ${count} items`} className={`icon-btn ${tones[tone].hover}`}>
      <Icon name="shopping_bag" />
      {count > 0 && (
        <m.span
          key={count}
          initial={reduced ? false : { scale: 1.4 }}
          animate={{ scale: 1 }}
          className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-walnut-brown px-1 text-[11px] font-semibold tabular-nums text-light-on-secondary"
        >
          {count > 99 ? '99+' : count}
        </m.span>
      )}
    </Link>
  );
}

interface Props {
  tone: Tone;
  title?: string;
  /** Home shows the menu button and centred logo instead of back + title. */
  brand?: boolean;
  actions?: React.ReactNode;
}

export function Header({ tone, title, brand, actions }: Props) {
  const back = useBack();
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setMenu(false), [pathname]);
  const t = tones[tone];

  return (
    <>
      <header className={`sticky top-0 z-30 border-b backdrop-blur-md ${t.bar}`}>
        <div className="shell flex min-h-16 items-center justify-between gap-gutter-sm px-page-margin py-gutter-sm">
          {brand ? (
            <button type="button" onClick={() => setMenu(true)} aria-label="Open menu" className={`icon-btn md:hidden ${t.hover}`}>
              <Icon name="menu" />
            </button>
          ) : (
            <button type="button" onClick={back} aria-label="Go back" className={`icon-btn ${t.hover}`}>
              <Icon name="arrow_back" />
            </button>
          )}

          <Link to="/" className={`hidden items-center gap-gutter-sm md:flex ${brand ? '' : 'mr-gutter-md'}`}>
            <Emblem />
            <span className="font-headline text-title-lg tracking-wide">KAASHTHA</span>
          </Link>

          {brand ? (
            <Link to="/" className="ml-10 flex flex-col items-center md:hidden">
              <Emblem className="mb-0.5 h-6 w-6" />
              <span className="font-headline text-title-md tracking-wide">KAASHTHA</span>
            </Link>
          ) : (
            <p className="min-w-0 flex-1 truncate text-center font-headline text-headline-md md:hidden">{title}</p>
          )}

          <nav aria-label="Site" className="hidden flex-1 justify-center gap-gutter-xl md:flex">
            {desktopLinks.map((l) => (
              <NavLink key={l.to} to={l.to} end className={({ isActive }) => `border-b-2 py-1 text-label-lg transition-colors ${isActive ? 'border-champagne-gold' : 'border-transparent opacity-75 hover:opacity-100'}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex min-w-10 items-center justify-end gap-gutter-xs">
            {actions ?? (
              <>
                <Link to="/search" aria-label="Search" className={`icon-btn ${t.hover}`}>
                  <Icon name="search" />
                </Link>
                <CartButton tone={tone} />
              </>
            )}
          </div>
        </div>
      </header>
      <Drawer open={menu} onClose={() => setMenu(false)} />
    </>
  );
}
