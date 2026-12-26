import { useEffect, type ReactNode } from 'react';
import { m } from 'framer-motion';
import type { Tone } from './Header';

interface Props {
  tone: Tone;
  title: string;
  header?: ReactNode;
  /** Fixed elements stay outside the animated <main> so transforms never displace them. */
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Page({ tone, title, header, footer, className = '', children }: Props) {
  useEffect(() => {
    document.body.dataset.theme = tone;
    document.title = `${title} · KAASHTHA`;
  }, [tone, title]);

  return (
    <div className={`flex min-h-dvh flex-col ${tone === 'dark' ? 'texture-forest-grain' : 'texture-paper'}`}>
      {header}
      <m.main initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className={`flex-1 ${className}`}>
        {children}
      </m.main>
      {footer}
    </div>
  );
}
