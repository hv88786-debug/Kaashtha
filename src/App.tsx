import { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { Toast } from './components/Toast';
import { Emblem } from './components/Logo';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Cart = lazy(() => import('./pages/Cart'));
const Categories = lazy(() => import('./pages/Categories'));
const Checkout = lazy(() => import('./pages/Checkout'));
const NotFound = lazy(() => import('./pages/NotFound'));
const OrderSuccess = lazy(() => import('./pages/OrderSuccess'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Search = lazy(() => import('./pages/Search'));
const Shop = lazy(() => import('./pages/Shop'));
const Splash = lazy(() => import('./pages/Splash'));
const Wishlist = lazy(() => import('./pages/Wishlist'));

/** New pages start at the top; browser back/forward restores the previous position. */
function useScrollMemory() {
  const { key, pathname } = useLocation();
  const type = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const lastPath = useRef(pathname);

  useLayoutEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    let frame = 0;
    if (type === 'POP') {
      const target = positions.current.get(key) ?? 0;
      let tries = 0;
      const restore = () => {
        window.scrollTo({ top: target, behavior: 'instant' });
        // Lazy pages may not be tall enough yet, so retry briefly.
        if (Math.abs(window.scrollY - target) > 2 && tries++ < 30) frame = requestAnimationFrame(restore);
      };
      restore();
    } else if (!samePage) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    const remember = () => positions.current.set(key, window.scrollY);
    window.addEventListener('scroll', remember, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', remember);
    };
  }, [key, pathname, type]);
}

function Loading() {
  return (
    <div role="status" aria-label="Loading" className="flex min-h-dvh items-center justify-center">
      <Emblem className="animate-emblem h-12 w-12" stroke="#C6A46A" dots="#C6A46A" />
    </div>
  );
}

/** First visit of a browser session opens on the splash screen. */
let showSplash = (() => {
  try {
    const first = !sessionStorage.getItem('kaashtha.welcomed');
    sessionStorage.setItem('kaashtha.welcomed', '1');
    return first && window.location.pathname === '/';
  } catch {
    return false;
  }
})();

export default function App() {
  const location = useLocation();
  useScrollMemory();

  const redirect = showSplash && location.pathname === '/';
  if (location.pathname === '/welcome') showSplash = false;

  return (
    <>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={redirect ? <Navigate to="/welcome" replace /> : <Home />} />
          <Route path="/welcome" element={<Splash />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/search" element={<Search />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Toast />
    </>
  );
}
