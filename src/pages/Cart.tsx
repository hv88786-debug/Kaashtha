import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { Page } from '../components/Page';
import { PriceSummary } from '../components/PriceSummary';
import { QtyStepper } from '../components/QtyStepper';
import { SmartImage } from '../components/SmartImage';
import { inr } from '../lib/format';
import { COUPON, useStore } from '../store/store';

export default function Cart() {
  const { lines, coupon, setQty, removeFromCart, clearCart, applyCoupon } = useStore();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setError(!applyCoupon(code));
  };

  const clear = lines.length > 0 && (
    <button type="button" onClick={() => window.confirm('Remove all items from your cart?') && clearCart()} aria-label="Clear cart" className="icon-btn text-walnut-brown hover:bg-ivory-card">
      <Icon name="delete" />
    </button>
  );

  return (
    <Page tone="light" title="Your Cart" header={<Header tone="light" title="Your Cart" actions={<>{clear}</>} />} className="mx-auto flex w-full max-w-md flex-col md:max-w-3xl">
      <h1 className="sr-only">Your Cart</h1>
      {lines.length === 0 ? (
        <EmptyState icon="shopping_bag" title="Your cart is empty" text="Handcrafted pieces you add will wait here." to="/shop" action="Explore Collection" />
      ) : (
        <div className="flex flex-col gap-gutter-xl px-page-margin pb-gutter-xl pt-gutter-lg">
          <ul className="flex flex-col gap-gutter-md">
            <AnimatePresence initial={false}>
              {lines.map(({ id, qty, product }) => (
                <m.li key={id} exit={{ opacity: 0, x: 24 }} className="card-ambient flex items-center gap-gutter-md rounded-lg border border-ivory-border bg-ivory-tint p-gutter-md">
                  <Link to={`/product/${id}`} className="h-24 w-20 shrink-0 overflow-hidden rounded-md">
                    <SmartImage name={id} alt={product.name} sizes="80px" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col gap-gutter-xs">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <h2 className="font-title text-title-md text-charcoal">{product.name}</h2>
                      <button type="button" onClick={() => removeFromCart(id)} aria-label={`Remove ${product.name}`} className="-m-1 p-1 text-light-on-surface-variant hover:text-error active:scale-90">
                        <Icon name="close" className="text-title-lg" />
                      </button>
                    </div>
                    <span className="text-label-sm text-light-on-surface-variant">{product.material} · {inr(product.price)} each</span>
                    <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
                      <span className="text-label-lg tabular-nums text-walnut-brown">{inr(product.price * qty)}</span>
                      <QtyStepper value={qty} onChange={(n) => setQty(id, n)} label={product.name} />
                    </div>
                  </div>
                </m.li>
              ))}
            </AnimatePresence>
          </ul>

          <form onSubmit={submit} className="flex flex-col gap-gutter-sm">
            <label htmlFor="coupon" className="text-label-md text-deep-forest-green">Artisan Privilege Code</label>
            <div className="flex gap-gutter-sm">
              <input id="coupon" value={code} onChange={(e) => { setCode(e.target.value); setError(false); }} placeholder={`Enter ${COUPON} for 10% off`} autoCapitalize="characters" className="field min-w-0 flex-1 rounded-full py-gutter-sm" />
              <button type="submit" className="btn border border-ivory-border bg-ivory-card px-gutter-lg py-gutter-sm text-deep-forest-green">Apply</button>
            </div>
            <p aria-live="polite" className={`text-label-sm ${error ? 'text-error' : 'text-deep-forest-green'}`}>
              {error ? 'That code is not valid.' : coupon ? '10% heritage discount applied.' : ''}
            </p>
          </form>

          <PriceSummary />

          <Link to="/checkout" className="btn btn-primary card-ambient w-full">
            Proceed to Checkout <Icon name="arrow_forward" className="text-title-lg" />
          </Link>
        </div>
      )}
      <div className="relative mt-auto h-28 w-full overflow-hidden">
        <img src="/images/coasters-band-960.webp" alt="" loading="lazy" className="h-full w-full object-cover opacity-85" />
        <div className="absolute inset-0 bg-gradient-to-b from-light-surface via-transparent to-transparent" />
      </div>
    </Page>
  );
}
