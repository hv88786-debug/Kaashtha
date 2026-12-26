import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { productById, type Product } from '../data/products';
import { load, save } from '../lib/storage';

export const MAX_QTY = 10;
export const COUPON = 'KAASHTHA10';

export interface CartLine { id: string; qty: number }
export interface Order {
  ref: string;
  total: number;
  items: number;
  eta: string;
  payment: string;
  name: string;
}

interface Store {
  lines: (CartLine & { product: Product })[];
  count: number;
  subtotal: number;
  discount: number;
  total: number;
  coupon: boolean;
  wishlist: string[];
  order: Order | null;
  toast: { id: number; text: string } | null;
  addToCart: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  toggleWishlist: (id: string) => void;
  placeOrder: (name: string, payment: string) => void;
  notify: (text: string) => void;
}

const StoreContext = createContext<Store | null>(null);

const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.round(n)));
const isCart = (v: unknown) => Array.isArray(v) && v.every((l) => productById(l?.id) && Number.isFinite(l?.qty));
const isIds = (v: unknown) => Array.isArray(v) && v.every((id) => typeof id === 'string' && productById(id));
const isOrder = (v: unknown) => typeof v === 'object' && v !== null && 'ref' in v && 'total' in v;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => load('kaashtha.cart', [], isCart));
  const [wishlist, setWishlist] = useState<string[]>(() => load('kaashtha.wishlist', [], isIds));
  const [coupon, setCoupon] = useState<boolean>(() => load('kaashtha.coupon', false, (v) => typeof v === 'boolean'));
  const [order, setOrder] = useState<Order | null>(() => load('kaashtha.order', null, isOrder));
  const [toast, setToast] = useState<Store['toast']>(null);
  const timer = useRef<number>(undefined);

  useEffect(() => save('kaashtha.cart', cart), [cart]);
  useEffect(() => save('kaashtha.wishlist', wishlist), [wishlist]);
  useEffect(() => save('kaashtha.coupon', coupon), [coupon]);
  useEffect(() => save('kaashtha.order', order), [order]);

  // Keep several open tabs in step.
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === 'kaashtha.cart') setCart(load('kaashtha.cart', [], isCart));
      if (e.key === 'kaashtha.wishlist') setWishlist(load('kaashtha.wishlist', [], isIds));
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const notify = useCallback((text: string) => {
    window.clearTimeout(timer.current);
    setToast({ id: Date.now(), text });
    timer.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const addToCart = useCallback((id: string, qty = 1) => {
    const product = productById(id);
    if (!product) return;
    setCart((c) =>
      c.some((l) => l.id === id)
        ? c.map((l) => (l.id === id ? { ...l, qty: clamp(l.qty + qty) } : l))
        : [...c, { id, qty: clamp(qty) }],
    );
    notify(`Added ${product.name} to cart`);
  }, [notify]);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((c) => c.map((l) => (l.id === id ? { ...l, qty: clamp(qty) } : l)));
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((c) => c.filter((l) => l.id !== id));
    notify('Removed from cart');
  }, [notify]);

  const clearCart = useCallback(() => {
    setCart([]);
    setCoupon(false);
    notify('Cart cleared');
  }, [notify]);

  const applyCoupon = useCallback((code: string) => {
    const ok = code.trim().toUpperCase() === COUPON;
    if (ok) setCoupon(true);
    return ok;
  }, []);

  const toggleWishlist = useCallback((id: string) => {
    const saved = wishlist.includes(id);
    setWishlist(saved ? wishlist.filter((x) => x !== id) : [...wishlist, id]);
    notify(saved ? 'Removed from Wishlist' : 'Saved to Wishlist');
  }, [wishlist, notify]);

  const lines = useMemo(() => cart.map((l) => ({ ...l, product: productById(l.id)! })), [cart]);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0);
  const discount = coupon ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const placeOrder = useCallback((name: string, payment: string) => {
    const eta = new Date();
    eta.setDate(eta.getDate() + 5);
    setOrder({
      ref: `KS-${Math.floor(10000 + Math.random() * 90000)}`,
      total,
      items: count,
      eta: eta.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      payment,
      name,
    });
    setCart([]);
    setCoupon(false);
  }, [total, count]);

  const value: Store = {
    lines, count, subtotal, discount, total, coupon, wishlist, order, toast,
    addToCart, setQty, removeFromCart, clearCart, applyCoupon, toggleWishlist, placeOrder, notify,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside StoreProvider');
  return store;
}
