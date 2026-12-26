import { BottomNav } from '../components/BottomNav';
import { EmptyState } from '../components/EmptyState';
import { CartButton, Header } from '../components/Header';
import { Page } from '../components/Page';
import { ProductCard } from '../components/ProductCard';
import { productById } from '../data/products';
import { useStore } from '../store/store';

export default function Wishlist() {
  const { wishlist, addToCart, lines } = useStore();
  const saved = wishlist.map((id) => productById(id)!);

  return (
    <Page tone="light" title="Wishlist" header={<Header tone="light" title="Wishlist" actions={<CartButton tone="light" />} />} footer={<BottomNav tone="light" active="wishlist" />} className="shell flex flex-col gap-gutter-lg px-page-margin pb-28 pt-gutter-lg md:pb-section">
      <h1 className="sr-only md:not-sr-only md:font-headline md:text-headline-lg md:text-deep-forest-green">Wishlist</h1>
      {saved.length === 0 ? (
        <EmptyState icon="favorite" title="Nothing saved yet" text="Tap the heart on any piece to keep it here." to="/shop" action="Browse Pieces" />
      ) : (
        <>
          <p className="text-body-md text-light-on-surface-variant">{saved.length} saved {saved.length === 1 ? 'piece' : 'pieces'} curated for your home.</p>
          <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-4">
            {saved.map((p, i) => {
              const inCart = lines.some((l) => l.id === p.id);
              return (
                <ProductCard key={p.id} product={p} index={i} footer={
                  <button type="button" onClick={() => addToCart(p.id)} className={`btn w-full px-gutter-sm py-gutter-sm text-label-md ${inCart ? 'btn-walnut' : 'btn-primary'}`}>
                    {inCart ? 'Add one more' : 'Add to Cart'}
                  </button>
                } />
              );
            })}
          </div>
        </>
      )}
    </Page>
  );
}
