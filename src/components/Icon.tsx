import { paths } from './iconPaths';

export type IconName = Exclude<keyof typeof paths, `${string}_fill`>;

export function Icon({ name, filled, className = '' }: { name: IconName; filled?: boolean; className?: string }) {
  const key = (filled && `${name}_fill` in paths ? `${name}_fill` : name) as keyof typeof paths;
  return (
    <svg className={`icon ${className}`} viewBox="0 -960 960 960" aria-hidden="true">
      <path d={paths[key]} />
    </svg>
  );
}
