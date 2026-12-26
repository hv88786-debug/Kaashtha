import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { Overlay } from '../components/Overlay';
import { Page } from '../components/Page';
import { ProductCard } from '../components/ProductCard';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { pieces } from '../lib/format';

const sorts = { featured: 'Featured', asc: 'Price: Low to High', desc: 'Price: High to Low', rating: 'Top Rated' };
type Sort = keyof typeof sorts;

const priceBands: Record<string, { label: string; test: (price: number) => boolean }> = {
  under1000: { label: 'Under ₹1,000', test: (p) => p < 1000 },
  mid: { label: '₹1,000 – ₹2,000', test: (p) => p >= 1000 && p <= 2000 },
  over2000: { label: 'Above ₹2,000', test: (p) => p > 2000 },
};

const materials = [...new Set(products.map((p) => p.material))];

const chip = (on: boolean) =>
  `shrink-0 rounded-full border px-gutter-lg py-gutter-sm text-label-md transition-all active:scale-95 ${on ? 'border-light-primary bg-light-primary text-light-on-primary' : 'border-ivory-border bg-ivory-tint text-light-on-surface hover:bg-ivory-card'}`;

export default function Shop() {
  // Filters live in the URL so back, refresh and shared links keep them.
  const [params, setParams] = useSearchParams();
  const [sheet, setSheet] = useState(false);

  const category = categories.find((c) => c.id === params.get('category'));
  const type = params.get('type');
  const material = params.get('material');
  const price = params.get('price') ?? '';
  const sort = (params.get('sort') ?? '') in sorts ? (params.get('sort') as Sort) : 'featured';

  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const inCategory = useMemo(() => products.filter((p) => !category || p.categories.includes(category.id)), [category]);
  const types = useMemo(() => [...new Set(inCategory.map((p) => p.type))], [inCategory]);

  const visible = inCategory.filter(
    (p) => (!type || p.type === type) && (!material || p.material === material) && (!priceBands[price] || priceBands[price].test(p.price)),
  );
  if (sort === 'asc') visible.sort((a, b) => a.price - b.price);
  if (sort === 'desc') visible.sort((a, b) => b.price - a.price);
  if (sort === 'rating') visible.sort((a, b) => b.rating - a.rating);

  const filterCount = [material, priceBands[price]].filter(Boolean).length;
  const title = category?.name ?? 'All Pieces';

  return (
    <Page tone="light" title={title} header={<Header tone="light" title={title} />} footer={<BottomNav tone="light" active="shop" />} className="shell flex flex-col gap-gutter-lg px-page-margin pb-28 pt-gutter-md md:pb-section">
      <h1 className="sr-only md:not-sr-only md:font-headline md:text-headline-lg md:text-deep-forest-green">{title}</h1>
      <div className="flex flex-col gap-gutter-sm">
        <div className="no-scrollbar -mx-page-margin flex gap-gutter-sm overflow-x-auto px-page-margin py-gutter-xs">
          {[null, ...types].map((t) => (
            <button key={t ?? 'all'} type="button" aria-pressed={type === t} onClick={() => set('type', t)} className={chip(type === t)}>
              {t ?? 'All'}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between gap-gutter-sm">
          <p aria-live="polite" className="text-label-md text-light-on-surface-variant">{pieces(visible.length)}</p>
          <button type="button" onClick={() => setSheet(true)} className="inline-flex items-center gap-gutter-xs rounded-full border border-ivory-border bg-ivory-tint px-gutter-md py-gutter-sm text-label-md text-deep-forest-green transition-all hover:bg-ivory-card active:scale-95">
            <Icon name="tune" className="text-body-lg" />
            Sort: {sorts[sort]}{filterCount > 0 && ` · ${filterCount} filter${filterCount > 1 ? 's' : ''}`}
          </button>
        </div>
      </div>

      {visible.length ? (
        <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-3 lg:grid-cols-4">
          {visible.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      ) : (
        <EmptyState icon="search_off" title="Nothing matches" text="Try removing a filter to see more pieces." to="/shop" action="Clear filters" />
      )}

      <Overlay open={sheet} onClose={() => setSheet(false)} label="Sort and filter" from={{ y: '100%' }} className="card-ambient fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85dvh] max-w-md flex-col gap-gutter-lg overflow-y-auto rounded-t-xl border-t border-ivory-border bg-ivory-tint p-gutter-xl text-charcoal md:max-w-xl">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-deep-forest-green">Sort &amp; Filter</h2>
          <button type="button" onClick={() => setSheet(false)} aria-label="Close" className="icon-btn text-deep-forest-green hover:bg-ivory-card">
            <Icon name="close" />
          </button>
        </div>
        {[
          { title: 'Sort by', key: 'sort', current: sort, options: Object.entries(sorts) },
          { title: 'Price', key: 'price', current: price, options: Object.entries(priceBands).map(([k, v]) => [k, v.label]) },
          { title: 'Wood', key: 'material', current: material ?? '', options: materials.map((x) => [x, x]) },
        ].map((group) => (
          <fieldset key={group.key}>
            <legend className="mb-gutter-sm text-label-lg text-deep-forest-green">{group.title}</legend>
            <div className="flex flex-wrap gap-gutter-sm">
              {group.options.map(([value, label]) => {
                const on = group.current === value;
                return (
                  <button key={value} type="button" aria-pressed={on} onClick={() => set(group.key, on && group.key !== 'sort' ? null : value)} className={chip(on)}>
                    {label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
        <div className="flex gap-gutter-md">
          <button type="button" className="btn flex-1 border border-ivory-border text-deep-forest-green" onClick={() => setParams(category ? { category: category.id } : {}, { replace: true })}>Reset</button>
          <button type="button" className="btn btn-primary flex-1" onClick={() => setSheet(false)}>Show {pieces(visible.length)}</button>
        </div>
      </Overlay>
    </Page>
  );
}
