import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { m } from 'framer-motion';
import { Page } from '../components/Page';

const leaves: [number, number, number, number, number, string][] = [
  [60, 20, 4, 6, 0, '#C6A46A'], [43, 25, 4, 5.5, -24, '#E6C185'], [77, 25, 4, 5.5, 24, '#E6C185'],
  [30, 51, 4, 5.5, -48, '#C6A46A'], [90, 47, 4, 5.5, 48, '#C6A46A'], [44, 40, 3.5, 5, -35, '#A4AA91'],
  [76, 39, 3.5, 5, 35, '#A4AA91'], [52, 31, 3, 4.5, -12, '#C6A46A'], [68, 31, 3, 4.5, 12, '#C6A46A'],
];

const rise = (delay: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay } });

export default function Splash() {
  const navigate = useNavigate();
  const enter = () => navigate('/', { replace: true });

  useEffect(() => {
    const timer = window.setTimeout(() => navigate('/', { replace: true }), 3200);
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <Page tone="dark" title="Welcome" className="mx-auto flex w-full max-w-md flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between px-page-margin pt-section text-label-sm uppercase tracking-widest opacity-80">
        <span className="text-soft-sage">Est. Heritage</span>
        <span className="text-champagne-gold">India</span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-page-margin py-gutter-xl text-center">
        <m.div {...rise(0)} className="mb-gutter-xl h-32 w-32">
          <svg viewBox="0 0 120 120" fill="none" className="animate-emblem h-full w-full" role="img" aria-label="KAASHTHA Tree of Life emblem">
            <circle cx="60" cy="60" r="54" stroke="#C6A46A" strokeOpacity="0.28" />
            <circle cx="60" cy="60" r="46" stroke="#C6A46A" strokeOpacity="0.16" strokeWidth="0.75" strokeDasharray="3 3" />
            <path d="M60 96V56M60 96C54 96 47 98 40 100M60 96C66 96 73 98 80 100M57 86C53 82 48 81 44 82M63 86C67 82 72 81 76 82" stroke="#C6A46A" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M60 66C52 58 42 54 32 52M60 62C68 54 78 50 88 48M60 56C54 44 48 34 44 26M60 56C66 44 72 34 76 26M60 56V22" stroke="#C6A46A" strokeWidth="1.8" strokeLinecap="round" />
            {leaves.map(([cx, cy, rx, ry, angle, fill]) => (
              <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} transform={`rotate(${angle} ${cx} ${cy})`} />
            ))}
            <circle cx="36" cy="37" r="2.2" fill="#E6C185" />
            <circle cx="84" cy="36" r="2.2" fill="#E6C185" />
          </svg>
        </m.div>
        <m.div {...rise(0.12)}>
          <h1 className="mb-gutter-xs font-display text-display-lg-mobile uppercase tracking-wide text-champagne-gold">Kaashtha</h1>
          <p className="mb-gutter-xl font-headline text-title-lg italic">Handcrafted with Soul.</p>
        </m.div>
        <m.div {...rise(0.24)} className="flex flex-col items-center">
          <div className="mb-gutter-xl h-px w-12 bg-champagne-gold opacity-40" />
          <p className="mb-gutter-lg text-body-md text-soft-sage">Timeless Wooden Handicrafts</p>
          <div className="mb-gutter-md h-0.5 w-40 overflow-hidden rounded-full bg-forest-elevated">
            <div className="animate-loader h-full w-1/2 rounded-full bg-champagne-gold" />
          </div>
          <button type="button" onClick={enter} className="rounded-full border border-champagne-gold/50 px-gutter-lg py-gutter-sm text-label-sm uppercase tracking-wider text-champagne-gold transition-all hover:bg-champagne-gold hover:text-deep-forest-green active:scale-95">
            Enter Studio
          </button>
        </m.div>
      </div>

      <div className="relative h-44 w-full overflow-hidden bg-dark-surface-container-low">
        <img src="/images/panel-band-960.webp" alt="" className="h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-forest-green via-deep-forest-green/40 to-deep-forest-green" />
      </div>
    </Page>
  );
}
