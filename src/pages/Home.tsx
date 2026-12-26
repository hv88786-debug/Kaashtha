import { Link } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { Header } from '../components/Header';
import { Icon, type IconName } from '../components/Icon';
import { Page } from '../components/Page';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';
import { products, type Product } from '../data/products';

const pillars: [IconName, string, string][] = [
  ['handyman', 'Handmade', 'text-walnut-brown'],
  ['eco', 'Eco-Friendly', 'text-deep-forest-green'],
  ['verified', 'Heirloom Quality', 'text-champagne-gold'],
];

const featured = [
  { id: 'home-decor', name: 'Home Décor', image: 'walnut-bowl' },
  { id: 'showpieces', name: 'Showpieces', image: 'elephant' },
  { id: 'wall-art', name: 'Wall Art', image: 'tree-art' },
  { id: 'furniture', name: 'Furniture', image: 'living' },
];

const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);
const arrivals = products.filter((p) => p.isNew).slice(0, 4);

function Shelf({ title, note, items }: { title: string; note: string; items: Product[] }) {
  return (
    <section className="flex flex-col gap-gutter-md">
      <div className="flex items-baseline justify-between gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-deep-forest-green">{title}</h2>
        <Link to="/shop" className="shrink-0 text-label-md text-walnut-brown hover:underline">{note}</Link>
      </div>
      <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-4">
        {items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Page tone="light" title="Handcrafted with Soul" header={<Header tone="light" brand />} footer={<BottomNav tone="light" active="home" />} className="shell flex flex-col gap-section px-page-margin pb-28 pt-gutter-lg md:pb-section">
      <section className="card-ambient grid items-center overflow-hidden rounded-xl border border-ivory-border bg-ivory-tint md:grid-cols-2">
        <div className="flex flex-col items-start gap-gutter-md p-gutter-xl">
          <span className="rounded-full border border-ivory-border bg-ivory-card px-gutter-md py-gutter-xs text-label-sm uppercase tracking-wide text-walnut-brown">Artisan Editions</span>
          <h1 className="font-display text-display-lg-mobile text-deep-forest-green md:text-display-lg">Tradition in<br />Every Detail.</h1>
          <p className="text-body-md text-light-on-surface-variant">Handcrafted wooden treasures for a home that tells a story.</p>
          <Link to="/shop" className="btn btn-primary">
            Explore Collection <Icon name="arrow_forward" className="text-title-lg" />
          </Link>
        </div>
        <div className="group aspect-[4/3] w-full overflow-hidden">
          <SmartImage name="hero" eager sizes="(min-width: 768px) 50vw, 100vw" alt="Wooden vases and a glowing lantern on a walnut table" className="group-hover:scale-105" />
        </div>
      </section>

      <ul className="grid grid-cols-3 gap-gutter-sm">
        {pillars.map(([icon, label, color]) => (
          <li key={label} className="card-ambient flex flex-col items-center gap-gutter-xs rounded-lg border border-ivory-border bg-ivory-tint p-gutter-md text-center">
            <Icon name={icon} className={color} />
            <span className="text-label-md text-deep-forest-green">{label}</span>
          </li>
        ))}
      </ul>

      <section className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between">
          <h2 className="font-headline text-headline-md text-deep-forest-green">Featured Categories</h2>
          <Link to="/categories" className="inline-flex shrink-0 items-center gap-gutter-xs text-label-md text-walnut-brown hover:underline">
            View All <Icon name="arrow_forward" className="text-body-md" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-4">
          {featured.map((c) => (
            <Link key={c.id} to={`/shop?category=${c.id}`} className="card-ambient card-lift group relative aspect-[4/3] overflow-hidden rounded-lg bg-forest-card">
              <SmartImage name={c.image} alt="" className="group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-deep-forest-green via-deep-forest-green/40 to-transparent" />
              <span className="absolute bottom-gutter-md left-gutter-md font-headline text-title-md text-warm-ivory">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <Shelf title="Bestselling Pieces" note="Curated Icons" items={bestsellers} />
      <Shelf title="New Arrivals" note="Fresh from Studio" items={arrivals} />

      <section className="card-ambient grid items-center overflow-hidden rounded-xl bg-deep-forest-green text-warm-ivory md:grid-cols-2">
        <div className="group aspect-[4/3] w-full overflow-hidden">
          <SmartImage name="artisan" sizes="(min-width: 768px) 50vw, 100vw" alt="Woodcarver shaping a teak panel with a chisel" className="group-hover:scale-105" />
        </div>
        <div className="flex flex-col items-start gap-gutter-md p-gutter-xl">
          <span className="text-label-sm uppercase tracking-widest text-champagne-gold">Artisan Stories</span>
          <h2 className="font-headline text-headline-lg-mobile">Carved by Hand, Passed Through Generations.</h2>
          <p className="text-body-md text-dark-on-surface-variant">Meet the master woodcarvers of Saharanpur and Jodhpur who spend weeks shaping each sustainably sourced teak and rosewood piece.</p>
          <Link to="/about" className="btn btn-gold py-gutter-sm">
            Read Their Story <Icon name="arrow_forward" className="text-title-lg" />
          </Link>
        </div>
      </section>
    </Page>
  );
}
