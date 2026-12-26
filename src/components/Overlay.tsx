import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, m, type TargetAndTransition } from 'framer-motion';

interface Props {
  open: boolean;
  onClose: () => void;
  label: string;
  className: string;
  from: TargetAndTransition;
  children: ReactNode;
}

/** Accessible modal panel: backdrop, Escape to close, focus trap and scroll lock. */
export function Overlay({ open, onClose, label, className, from, children }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const focusable = () => [...(panel.current?.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input') ?? [])];
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close.current();
      if (e.key !== 'Tab') return;
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    focusable()[0]?.focus();
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      previous?.focus();
    };
  }, [open]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <m.div key="backdrop" className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      )}
      {open && (
        <m.div key="panel" ref={panel} role="dialog" aria-modal="true" aria-label={label} className={className} initial={from} animate={{ x: 0, y: 0 }} exit={from} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
          {children}
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
