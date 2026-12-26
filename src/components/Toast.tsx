import { AnimatePresence, m } from 'framer-motion';
import { useStore } from '../store/store';

export function Toast() {
  const { toast } = useStore();
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-page-margin md:bottom-8">
      <AnimatePresence mode="wait">
        {toast && (
          <m.p key={toast.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.18 }} className="card-ambient rounded-full border border-champagne-gold/40 bg-deep-forest-green px-gutter-lg py-gutter-sm text-center text-label-md text-warm-ivory">
            {toast.text}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );
}
