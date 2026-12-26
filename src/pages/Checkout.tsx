import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Page } from '../components/Page';
import { PriceSummary } from '../components/PriceSummary';
import { inr } from '../lib/format';
import { useStore } from '../store/store';

const payments = [
  ['Cash on Delivery', 'Pay when your order arrives'],
  ['UPI (demo)', 'No money is charged in this demo'],
];

const fields: (InputHTMLAttributes<HTMLInputElement> & { name: string; label: string; wide?: boolean })[] = [
  { name: 'name', label: 'Full name', autoComplete: 'name', minLength: 2, wide: true },
  { name: 'phone', label: 'Mobile number', type: 'tel', autoComplete: 'tel-national', inputMode: 'numeric', pattern: '[6-9][0-9]{9}', maxLength: 10, title: 'Enter a 10-digit Indian mobile number', wide: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', wide: true },
  { name: 'address', label: 'Address', autoComplete: 'street-address', minLength: 5, wide: true },
  { name: 'city', label: 'City', autoComplete: 'address-level2' },
  { name: 'pin', label: 'PIN code', autoComplete: 'postal-code', inputMode: 'numeric', pattern: '[1-9][0-9]{5}', maxLength: 6, title: 'Enter a 6-digit PIN code' },
];

export default function Checkout() {
  const { lines, total, placeOrder } = useStore();
  const navigate = useNavigate();
  const [payment, setPayment] = useState(payments[0][0]);
  const [placing, setPlacing] = useState(false);
  const timer = useRef<number>(undefined);
  // Leaving the page cancels a pending order.
  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (!lines.length && !placing) return <Navigate to="/cart" replace />;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get('name')).trim();
    setPlacing(true);
    // Simulated processing: there is no backend or payment gateway in this demo.
    timer.current = window.setTimeout(() => {
      placeOrder(name, payment);
      navigate('/order-success', { replace: true });
    }, 900);
  };

  return (
    <Page tone="light" title="Checkout" header={<Header tone="light" title="Checkout" actions={<></>} />} className="mx-auto w-full max-w-md px-page-margin pb-section pt-gutter-lg md:max-w-3xl">
      <h1 className="sr-only">Checkout</h1>
      <form onSubmit={submit} className="flex flex-col gap-gutter-xl">
        <fieldset disabled={placing} className="grid grid-cols-2 gap-gutter-md">
          <legend className="mb-gutter-md font-headline text-title-lg text-deep-forest-green">Delivery Address</legend>
          {fields.map(({ label, wide, ...input }) => (
            <label key={input.name} className={`flex flex-col gap-gutter-xs text-label-md text-deep-forest-green ${wide ? 'col-span-2' : ''}`}>
              {label}
              <input required {...input} className="field" />
            </label>
          ))}
        </fieldset>

        <fieldset disabled={placing} className="flex flex-col gap-gutter-sm">
          <legend className="mb-gutter-md font-headline text-title-lg text-deep-forest-green">Payment Method</legend>
          {payments.map(([value, hint]) => (
            <label key={value} className={`flex cursor-pointer items-center gap-gutter-md rounded-lg border p-gutter-lg transition-colors ${payment === value ? 'border-deep-forest-green bg-ivory-card' : 'border-ivory-border bg-ivory-tint'}`}>
              <input type="radio" name="payment" checked={payment === value} onChange={() => setPayment(value)} className="text-deep-forest-green focus:ring-champagne-gold" />
              <span className="flex flex-col">
                <span className="text-label-lg text-charcoal">{value}</span>
                <span className="text-label-sm text-light-on-surface-variant">{hint}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <PriceSummary />

        <button type="submit" disabled={placing} aria-busy={placing} className="btn btn-primary card-ambient w-full">
          {placing ? (<><span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> Placing order…</>) : `Place Order · ${inr(total)}`}
        </button>
      </form>
    </Page>
  );
}
