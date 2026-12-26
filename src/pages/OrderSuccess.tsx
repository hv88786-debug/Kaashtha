import { Link, Navigate } from 'react-router-dom';
import { m } from 'framer-motion';
import { Icon } from '../components/Icon';
import { Page } from '../components/Page';
import { inr, pieces } from '../lib/format';
import { useStore } from '../store/store';

export default function OrderSuccess() {
  const { order } = useStore();
  if (!order) return <Navigate to="/" replace />;

  const rows = [
    ['Order Reference', `#${order.ref}`],
    ['Items', pieces(order.items)],
    ['Payment', order.payment],
    ['Estimated Delivery', order.eta],
  ];

  return (
    <Page tone="dark" title="Order Confirmed" className="mx-auto flex w-full max-w-md flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between px-page-margin pt-gutter-lg">
        <Link to="/" aria-label="Close confirmation" className="icon-btn hover:bg-forest-card"><Icon name="close" /></Link>
        <span className="text-label-sm uppercase tracking-widest text-champagne-gold">Order Confirmed</span>
        <span className="w-10" />
      </div>

      <div className="flex flex-col items-center gap-gutter-lg px-page-margin py-gutter-xl text-center">
        <m.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16 }} className="card-dark-ambient flex h-20 w-20 items-center justify-center rounded-full border-2 border-champagne-gold bg-forest-card">
          <Icon name="check" className="text-display-lg-mobile text-champagne-gold" />
        </m.div>
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-display text-display-lg-mobile">Thank You!</h1>
          <p className="mx-auto max-w-xs text-body-md text-dark-on-surface-variant">{order.name ? `${order.name}, your` : 'Your'} handcrafted treasures are being prepared with care.</p>
        </div>
        <dl className="card-dark-ambient flex w-full flex-col gap-gutter-sm rounded-xl border border-forest-elevated bg-forest-card p-gutter-lg text-left tabular-nums">
          {rows.map(([term, value]) => (
            <div key={term} className="flex items-center justify-between gap-gutter-md">
              <dt className="text-label-sm text-soft-sage">{term}</dt>
              <dd className="text-right text-label-md">{value}</dd>
            </div>
          ))}
          <div className="my-gutter-xs h-px bg-forest-elevated" />
          <div className="flex items-center justify-between">
            <dt className="text-label-md">Order Total</dt>
            <dd className="text-label-lg">{inr(order.total)}</dd>
          </div>
        </dl>
        <Link to="/" className="btn btn-gold card-dark-ambient">Continue Shopping <Icon name="arrow_forward" className="text-title-lg" /></Link>
        <p className="text-label-sm text-soft-sage">Demo store: no real order or payment has been made.</p>
      </div>

      <div className="relative h-56 w-full overflow-hidden">
        <img src="/images/elephant-960.webp" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-forest-green via-deep-forest-green/30 to-transparent" />
      </div>
    </Page>
  );
}
