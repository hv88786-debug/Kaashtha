import { Link } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

interface Props { icon: IconName; title: string; text: string; to: string; action: string; tone?: 'light' | 'dark' }

export function EmptyState({ icon, title, text, to, action, tone = 'light' }: Props) {
  const dark = tone === 'dark';
  return (
    <div className="flex flex-col items-center gap-gutter-md px-page-margin py-16 text-center">
      <span className={`flex h-20 w-20 items-center justify-center rounded-full border border-champagne-gold ${dark ? 'bg-forest-card text-champagne-gold' : 'bg-ivory-tint text-walnut-brown'}`}>
        <Icon name={icon} className="text-[32px]" />
      </span>
      <h2 className="font-headline text-headline-md">{title}</h2>
      <p className="max-w-xs text-body-md opacity-80">{text}</p>
      <Link to={to} className={`btn ${dark ? 'btn-gold' : 'btn-primary'}`}>{action}</Link>
    </div>
  );
}
