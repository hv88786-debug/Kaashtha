import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { BottomNav } from '../components/BottomNav';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { Page } from '../components/Page';
import { SmartImage } from '../components/SmartImage';
import { categories, countIn } from '../data/categories';
import { pieces } from '../lib/format';

export default function Categories() {
  return (
    <Page tone="dark" title="Categories" header={<Header tone="dark" title="Categories" />} footer={<BottomNav tone="dark" active="shop" />} className="shell flex flex-col gap-gutter-md px-page-margin pb-28 pt-gutter-lg md:pb-section">
      <h1 className="sr-only">Categories</h1>
      <p className="text-body-md text-dark-on-surface-variant">Explore six distinct collections of heirloom Indian woodwork.</p>
      <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
        {categories.map((c, i) => (
          <m.div key={c.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Link to={`/shop?category=${c.id}`} className="card-dark-ambient group flex items-center gap-gutter-md rounded-lg border border-forest-elevated bg-forest-card p-gutter-sm transition-all hover:border-champagne-gold active:scale-[0.98]">
              <span className="h-24 w-24 shrink-0 overflow-hidden rounded-md">
                <SmartImage name={c.image} alt="" sizes="96px" className="group-hover:scale-105" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-gutter-xs">
                <span className="truncate font-headline text-title-lg">{c.name}</span>
                <span className="text-body-md text-dark-on-surface-variant">{c.tagline}</span>
                <span className="text-label-sm text-champagne-gold">{pieces(countIn(c.id))}</span>
              </span>
              <Icon name="arrow_forward" className="mr-gutter-sm text-champagne-gold transition-transform group-hover:translate-x-1" />
            </Link>
          </m.div>
        ))}
      </div>
    </Page>
  );
}
