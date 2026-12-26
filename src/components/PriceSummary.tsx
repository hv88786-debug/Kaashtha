import { inr } from '../lib/format';
import { useStore } from '../store/store';

export function PriceSummary() {
  const { subtotal, discount, total } = useStore();
  const row = 'flex items-center justify-between text-body-md text-light-on-surface-variant';
  return (
    <section className="card-ambient flex flex-col gap-gutter-sm rounded-lg border border-ivory-border bg-ivory-tint p-gutter-lg tabular-nums">
      <h2 className="mb-gutter-xs font-headline text-title-lg text-deep-forest-green">Price Details</h2>
      <p className={row}><span>Subtotal</span><span className="text-charcoal">{inr(subtotal)}</span></p>
      <p className={row}><span>Insured Shipping</span><span className="text-deep-forest-green">Free</span></p>
      {discount > 0 && <p className={`${row} !text-walnut-brown`}><span>Privilege Discount</span><span>-{inr(discount)}</span></p>}
      <div className="my-gutter-xs h-px bg-ivory-border" />
      <p className="flex items-center justify-between text-title-md text-deep-forest-green"><span>Total</span><span>{inr(total)}</span></p>
    </section>
  );
}
