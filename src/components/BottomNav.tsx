import { Link } from 'react-router-dom';
import { Icon, type IconName } from './Icon';
import type { Tone } from './Header';

type Tab = 'home' | 'shop' | 'search' | 'wishlist' | 'about';

const tabs: Record<Tab, { to: string; label: string; icon: IconName }> = {
  home: { to: '/', label: 'Home', icon: 'home' },
  shop: { to: '/categories', label: 'Shop', icon: 'storefront' },
  search: { to: '/search', label: 'Search', icon: 'search' },
  wishlist: { to: '/wishlist', label: 'Wishlist', icon: 'favorite' },
  about: { to: '/about', label: 'About', icon: 'info' },
};

export function BottomNav({ tone, active }: { tone: Tone; active: Tab }) {
  const order: Tab[] = ['home', active === 'search' ? 'search' : 'shop', 'wishlist', 'about'];
  const dark = tone === 'dark';
  return (
    <nav aria-label="Primary" className={`fixed inset-x-0 bottom-0 z-40 mx-auto flex max-w-md items-center justify-around border-t px-gutter-lg pt-gutter-sm pb-[max(8px,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden ${dark ? 'border-forest-elevated bg-dark-surface-container-low/90' : 'border-ivory-border bg-ivory-tint/90'}`}>
      {order.map((id) => {
        const on = id === active;
        const color = on ? (dark ? 'text-champagne-gold' : 'text-deep-forest-green') : dark ? 'text-soft-sage' : 'text-light-on-surface-variant';
        return (
          <Link key={id} to={tabs[id].to} aria-current={on ? 'page' : undefined} className={`flex min-w-16 flex-col items-center gap-gutter-xs transition-transform duration-state-change active:scale-95 ${color}`}>
            <Icon name={tabs[id].icon} filled={on} />
            <span className="text-label-sm">{tabs[id].label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
