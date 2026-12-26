import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { EmptyState } from '../components/EmptyState';
import { useBack } from '../components/Header';
import { Icon, type IconName } from '../components/Icon';
import { Page } from '../components/Page';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';
import { categories } from '../data/categories';
import { productById, products, type Product } from '../data/products';
import { load } from '../lib/storage';
import { pieces } from '../lib/format';

const trending = ['Showpiece', 'Lantern', 'Wall Art', 'Furniture', 'Teak'];

const popular: [IconName, string, string][] = [
  ['light', 'Lamps', '/shop?category=home-decor&type=Lamps'],
  ['chair', 'Seating', '/shop?category=furniture'],
  ['redeem', 'Gifting', '/shop?category=gifts'],
];

const haystack = new Map(
  products.map((p) => [p.id, [p.name, p.type, p.material, p.description, ...p.categories.map((id) => categories.find((c) => c.id === id)!.name)].join(' ').toLowerCase()]),
);

/** Every typed word must appear; trailing "s" is ignored so "bowls" finds "bowl". */
function search(query: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/s$/, '') : w));
  return products.filter((p) => words.every((w) => haystack.get(p.id)!.includes(w)));
}

export default function Search() {
  const back = useBack();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const setQuery = (q: string) => setParams(q ? { q } : {}, { replace: true });
  const results = query.trim() ? search(query) : [];

  const [recent] = useState(() =>
    load<string[]>('kaashtha.recent', [], Array.isArray).map((id) => productById(id)).filter((p): p is Product => !!p),
  );

  const header = (
    <header className="sticky top-0 z-30 bg-deep-forest-green/85 py-gutter-lg backdrop-blur-md">
      <div className="mx-auto w-full max-w-md px-page-margin md:max-w-2xl">
        <form role="search" onSubmit={(e) => { e.preventDefault(); (document.activeElement as HTMLElement)?.blur(); }} className="card-dark-ambient flex items-center gap-gutter-sm rounded-full border border-forest-elevated bg-forest-card/90 px-gutter-lg py-gutter-sm transition-colors focus-within:border-champagne-gold">
          <button type="button" onClick={back} aria-label="Go back" className="flex hover:text-champagne-gold">
            <Icon name="arrow_back" className="text-title-lg" />
          </button>
          <input type="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search handicrafts" placeholder="Search handicrafts..." enterKeyHint="search" className="min-w-0 flex-1 border-none bg-transparent p-0 text-body-lg text-warm-ivory placeholder:text-soft-sage focus:ring-0" />
          <Link to="/shop" aria-label="Filter all products" className="flex text-champagne-gold hover:text-gold-light">
            <Icon name="tune" className="text-title-lg" />
          </Link>
        </form>
      </div>
    </header>
  );

  const grid = (items: Product[]) => (
    <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-4">
      {items.map((p, i) => <ProductCard key={p.id} product={p} tone="dark" index={i} />)}
    </div>
  );
  const heading = 'font-headline text-title-lg';

  return (
    <Page tone="dark" title="Search" header={header} footer={<BottomNav tone="dark" active="search" />} className="shell flex flex-col gap-section px-page-margin pb-28 md:pb-section">
      <h1 className="sr-only">Search</h1>
      {query.trim() ? (
        <section className="flex flex-col gap-gutter-md">
          <p aria-live="polite" className="text-label-md text-champagne-gold">{pieces(results.length)} for “{query.trim()}”</p>
          {results.length ? grid(results) : <EmptyState tone="dark" icon="search_off" title="No matches" text="Try a wood type, like teak, or a piece, like lantern." to="/shop" action="Browse All Pieces" />}
        </section>
      ) : (
        <>
          <section className="card-dark-ambient grid grid-cols-2 items-center overflow-hidden rounded-xl border border-forest-elevated bg-forest-card">
            <div className="flex flex-col items-start gap-gutter-sm p-gutter-lg">
              <h2 className="font-headline text-headline-md">Bring Nature Home</h2>
              <Link to="/shop" className="btn btn-gold gap-gutter-xs px-gutter-md py-gutter-xs text-label-md">Explore Now <Icon name="arrow_forward" className="text-body-md" /></Link>
            </div>
            <div className="aspect-square w-full overflow-hidden md:aspect-[2/1]">
              <SmartImage name="lantern" alt="Glowing hand-carved wooden lantern" eager />
            </div>
          </section>

          <section className="flex flex-col gap-gutter-md">
            <h2 className={heading}>Trending Searches</h2>
            <div className="flex flex-wrap gap-gutter-sm">
              {trending.map((t) => (
                <button key={t} type="button" onClick={() => setQuery(t)} className="rounded-full border border-forest-elevated bg-forest-card px-gutter-lg py-gutter-sm text-label-md transition-all hover:border-champagne-gold active:scale-95">{t}</button>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-gutter-md">
            <h2 className={heading}>Popular Categories</h2>
            <div className="grid grid-cols-3 gap-gutter-sm">
              {popular.map(([icon, label, to]) => (
                <Link key={label} to={to} className="card-dark-ambient flex flex-col items-center gap-gutter-xs rounded-lg border border-forest-elevated bg-forest-card p-gutter-md text-center transition-all hover:border-champagne-gold active:scale-95">
                  <Icon name={icon} className="text-champagne-gold" />
                  <span className="text-label-md">{label}</span>
                </Link>
              ))}
            </div>
          </section>

          {recent.length > 0 && (
            <section className="flex flex-col gap-gutter-md">
              <div className="flex items-baseline justify-between">
                <h2 className={heading}>Recently Viewed</h2>
                <Link to="/shop" className="text-label-md text-champagne-gold hover:underline">View All</Link>
              </div>
              {grid(recent)}
            </section>
          )}
        </>
      )}
    </Page>
  );
}
