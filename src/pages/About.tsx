import { Link } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { Header } from '../components/Header';
import { Icon, type IconName } from '../components/Icon';
import { Page } from '../components/Page';
import { SmartImage } from '../components/SmartImage';

const values: [IconName, string, string][] = [
  ['volunteer_activism', 'Handmade with Love', 'text-champagne-gold'],
  ['forest', 'Sustainable Timber', 'text-soft-sage'],
  ['groups', 'Supports Artisans', 'text-champagne-gold'],
];

const process: [IconName, string, string][] = [
  ['eco', 'Ethically Seasoned Wood', 'Every block of Indian teak, rosewood, and walnut is responsibly sourced and naturally air-seasoned.'],
  ['carpenter', 'Chisel & Beeswax Finish', 'Hand-carved over 40 hours and nourished with pure beeswax—never synthetic lacquers.'],
];

export default function About() {
  return (
    <Page tone="dark" title="About Us" header={<Header tone="dark" title="About Us" />} footer={<BottomNav tone="dark" active="about" />} className="mx-auto flex w-full max-w-md flex-col gap-section px-page-margin pb-28 pt-gutter-xl md:max-w-4xl md:pb-section">
      <div className="flex flex-col items-center gap-gutter-md text-center">
        <span className="text-label-sm uppercase tracking-widest text-champagne-gold">Handcrafted with Soul.</span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg">Our Craft, Our Pride</h1>
        <p className="max-w-prose text-body-md text-dark-on-surface-variant">At Kaashtha, we bring timeless Indian wooden craftsmanship into contemporary homes—honouring slow, meditative carving over mass production.</p>
      </div>

      <figure className="card-dark-ambient group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-forest-elevated">
        <SmartImage name="artisan" sizes="(min-width: 768px) 850px, 100vw" alt="Artisan carving floral patterns into teakwood" className="group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-forest-green via-deep-forest-green/40 to-transparent" />
        <figcaption className="absolute inset-x-gutter-lg bottom-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-lg">Master Carver Rameshwar</span>
          <span className="text-label-md text-gold-light">Third-generation woodcarver, Saharanpur</span>
        </figcaption>
      </figure>

      <ul className="grid grid-cols-3 gap-gutter-sm">
        {values.map(([icon, label, color]) => (
          <li key={label} className="card-dark-ambient flex flex-col items-center gap-gutter-xs rounded-lg border border-forest-elevated bg-forest-card p-gutter-md text-center">
            <Icon name={icon} className={color} />
            <span className="text-label-md">{label}</span>
          </li>
        ))}
      </ul>

      <section className="card-dark-ambient flex flex-col gap-gutter-md rounded-xl border border-forest-elevated bg-forest-card p-gutter-xl">
        <h2 className="font-headline text-headline-md text-champagne-gold">From Fallen Timber to Heirloom</h2>
        {process.map(([icon, title, text]) => (
          <div key={title} className="flex items-start gap-gutter-md">
            <Icon name={icon} className="text-champagne-gold" />
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md">{title}</h3>
              <p className="text-body-md text-dark-on-surface-variant">{text}</p>
            </div>
          </div>
        ))}
      </section>
      <Link to="/shop" className="btn btn-gold self-center">Shop the Collection <Icon name="arrow_forward" className="text-title-lg" /></Link>
    </Page>
  );
}
