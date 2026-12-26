import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { m } from 'framer-motion';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { Page } from '../components/Page';
import { ProductCard } from '../components/ProductCard';
import { QtyStepper } from '../components/QtyStepper';
import { SmartImage } from '../components/SmartImage';
import { WishlistButton } from '../components/WishlistButton';
import { galleryOf, productById, products, type Product } from '../data/products';
import { discountPercent, inr } from '../lib/format';
import { useStore } from '../store/store';
import { load, save } from '../lib/storage';
import NotFound from './NotFound';

const views = ['full view', 'close-up', 'detail'];

function Gallery({ product }: { product: Product }) {
  const images = galleryOf(product.id);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const start = useRef({ x: 0, y: 0 });
  const moved = useRef(false);

  const show = (i: number) => { setIndex((i + images.length) % images.length); setZoom(false); };
  const point = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="card-dark-ambient relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-forest-elevated bg-forest-card">
        <button
          type="button"
          aria-label={zoom ? 'Zoom out' : 'Zoom in'}
          aria-pressed={zoom}
          className={`block h-full w-full ${zoom ? 'cursor-zoom-out touch-none' : 'cursor-zoom-in touch-pan-y'}`}
          onPointerDown={(e) => { start.current = { x: e.clientX, y: e.clientY }; moved.current = false; }}
          onPointerMove={(e) => zoom && point(e)}
          // Swipes are read on pointerup: touch browsers send no click after a drag.
          onPointerUp={(e) => {
            const dx = e.clientX - start.current.x;
            moved.current = Math.abs(dx) > 10 || Math.abs(e.clientY - start.current.y) > 10;
            if (!zoom && Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
          }}
          onClick={(e) => {
            // detail is 0 for keyboard activation, which has no pointer position.
            if (e.detail && moved.current) return;
            if (e.detail) point(e);
            setZoom(!zoom);
          }}
        >
          <span className="block h-full w-full transition-transform duration-image-zoom ease-image-zoom" style={{ transform: zoom ? 'scale(2)' : 'scale(1)', transformOrigin: origin }}>
            <SmartImage name={images[index]} eager sizes="(min-width: 768px) 500px, 100vw" alt={`${product.name}, ${views[index]}`} />
          </span>
        </button>
        <span className="pointer-events-none absolute right-gutter-md top-gutter-md flex h-9 w-9 items-center justify-center rounded-full bg-deep-forest-green/70 text-warm-ivory">
          <Icon name="zoom_in" className="text-title-lg" />
        </span>
        <div className="absolute bottom-gutter-md left-1/2 flex -translate-x-1/2 items-center gap-gutter-xs rounded-full bg-deep-forest-green/80 px-gutter-md py-gutter-xs backdrop-blur-sm">
          {images.map((img, i) => (
            <span key={img} className={`h-1.5 rounded-full transition-all ${i === index ? 'w-4 bg-champagne-gold' : 'w-1.5 bg-soft-sage'}`} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-gutter-sm">
        {images.map((img, i) => (
          <button key={img} type="button" onClick={() => show(i)} aria-label={`Show ${views[i]}`} aria-current={i === index} className={`aspect-square overflow-hidden rounded-md transition-all active:scale-95 ${i === index ? 'border-2 border-champagne-gold' : 'border border-forest-elevated opacity-75 hover:opacity-100'}`}>
            <SmartImage name={img} alt="" sizes="120px" />
          </button>
        ))}
      </div>
    </div>
  );
}

function Details({ product }: { product: Product }) {
  const { addToCart, notify } = useStore();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    const recent = load<string[]>('kaashtha.recent', [], Array.isArray);
    save('kaashtha.recent', [product.id, ...recent.filter((id) => id !== product.id)].slice(0, 4));
  }, [product.id]);

  const add = () => {
    addToCart(product.id, qty);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1500);
  };

  const share = async () => {
    const data = { title: product.name, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); notify('Link copied to clipboard'); }
    } catch (error) {
      if ((error as Error).name !== 'AbortError') notify('Could not share this link');
    }
  };

  const related = products.filter((p) => p.id !== product.id && p.categories.some((c) => product.categories.includes(c))).slice(0, 4);
  const circle = 'icon-btn bg-forest-card/90 text-warm-ivory hover:bg-forest-elevated';

  return (
    <Page
      tone="dark"
      title={product.name}
      header={
        <Header tone="dark" actions={
          <>
            <WishlistButton product={product} className={circle} />
            <button type="button" onClick={share} aria-label="Share product" className={circle}><Icon name="share" /></button>
            <span className="hidden md:block"><Link to="/cart" aria-label="Shopping cart" className={circle}><Icon name="shopping_bag" /></Link></span>
          </>
        } />
      }
      className="shell flex flex-col gap-section px-page-margin pb-32 pt-gutter-md"
      footer={
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-elevated bg-dark-surface-container-low/90 backdrop-blur-md">
          <div className="shell flex gap-gutter-md px-page-margin pt-gutter-md pb-[max(12px,env(safe-area-inset-bottom))]">
            <button type="button" onClick={add} className="btn btn-walnut flex-1 px-gutter-lg">
              {added ? <m.span initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex items-center gap-gutter-xs"><Icon name="check" className="text-title-lg" /> Added</m.span> : 'Add to Cart'}
            </button>
            <button type="button" onClick={() => { addToCart(product.id, qty); navigate('/checkout'); }} className="btn btn-gold flex-1 px-gutter-lg">Buy Now</button>
          </div>
        </div>
      }
    >
      <div className="grid gap-gutter-lg md:grid-cols-2 md:gap-gutter-xl">
        <Gallery product={product} />
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="text-label-sm uppercase tracking-widest text-champagne-gold">{product.origin.split(',')[0]} Collection</span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg">{product.name}</h1>
            <p className="flex items-center gap-gutter-sm">
              <Icon name="star" filled className="text-title-md text-champagne-gold" />
              <span className="text-label-md tabular-nums">{product.rating}</span>
              <span className="text-body-md text-dark-on-surface-variant">({product.reviews.toLocaleString('en-IN')} reviews)</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md tabular-nums">
            <span className="font-headline text-headline-md">{inr(product.price)}</span>
            <s className="text-body-md text-soft-sage">{inr(product.mrp)}</s>
            <span className="rounded-full bg-champagne-gold px-gutter-md py-gutter-xs text-label-sm text-deep-forest-green">{discountPercent(product.price, product.mrp)}% OFF</span>
          </div>

          <p className="max-w-prose text-body-md text-dark-on-surface-variant">{product.description}</p>

          <dl className="card-dark-ambient grid grid-cols-2 gap-gutter-md rounded-lg border border-forest-elevated bg-forest-card p-gutter-md">
            {[['Material', product.material], ['Dimensions', product.dimensions], ['Finish', product.finish], ['Origin', product.origin]].map(([term, value]) => (
              <div key={term} className="flex flex-col gap-gutter-xs">
                <dt className="text-label-sm text-soft-sage">{term}</dt>
                <dd className="text-label-md">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="overflow-hidden rounded-lg border border-forest-elevated bg-forest-card">
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between p-gutter-md text-left text-label-lg hover:bg-forest-elevated/40">
              Care &amp; Insured Delivery
              <Icon name="keyboard_arrow_down" className={`text-champagne-gold transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            <m.div initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} className="overflow-hidden" aria-hidden={!open}>
              <p className="px-gutter-md pb-gutter-md text-body-md text-dark-on-surface-variant">
                Wipe gently with a dry linen cloth. Ships in custom-fitted eco-kraft cushioning with complimentary transit insurance across India.
              </p>
            </m.div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-label-lg">Quantity</span>
            <QtyStepper tone="dark" value={qty} onChange={setQty} label={product.name} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md">You may also like</h2>
          <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-4">
            {related.map((p, i) => <ProductCard key={p.id} product={p} tone="dark" index={i} />)}
          </div>
        </section>
      )}
    </Page>
  );
}

export default function ProductDetail() {
  const product = productById(useParams().id ?? '');
  // Keyed so gallery and quantity reset when moving between related products.
  return product ? <Details key={product.id} product={product} /> : <NotFound />;
}
