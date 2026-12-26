import { Icon } from './Icon';
import { MAX_QTY } from '../store/store';

export function QtyStepper({ value, onChange, label, tone = 'light' }: { value: number; onChange: (n: number) => void; label: string; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  const button = `flex h-8 w-8 items-center justify-center rounded-full transition-transform active:scale-90 disabled:opacity-35 ${dark ? 'hover:bg-forest-elevated' : 'hover:bg-ivory-card'}`;
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className={`inline-flex items-center gap-gutter-xs rounded-full border px-gutter-xs py-0.5 ${dark ? 'border-forest-elevated bg-forest-card text-warm-ivory' : 'border-ivory-border bg-light-surface text-deep-forest-green'}`}>
      <button type="button" className={button} disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label="Decrease quantity">
        <Icon name="remove" className="text-title-md" />
      </button>
      <output className="w-6 text-center text-label-lg tabular-nums">{value}</output>
      <button type="button" className={button} disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)} aria-label="Increase quantity">
        <Icon name="add" className="text-title-md" />
      </button>
    </div>
  );
}
