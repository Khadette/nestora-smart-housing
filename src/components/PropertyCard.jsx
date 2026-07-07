import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function PropertyCard({ property }) {
  const { t } = useLanguage();

  return (
    <div className="card overflow-hidden">
      <div className="relative">
        <img src={property.image} alt={property.name} className="h-44 w-full object-cover" />
        <button
          type="button"
          aria-label="Save"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy"
        >
          ♡
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-semibold">{property.name}</h3>
            <p className="text-xs text-navy/60 dark:text-white/60">{property.location}</p>
          </div>
          <span className="shrink-0 rounded-full bg-gold/15 px-2 py-0.5 text-xs font-semibold text-gold-dark">
            ★ {property.rating}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {property.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-emerald/10 px-2 py-0.5 text-[11px] font-medium text-emerald"
            >
              {t(`home.${tag}`)}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="font-display text-lg font-bold">
            ${property.price.toLocaleString()}
            <span className="text-xs font-normal text-navy/50 dark:text-white/50">
              {' '}
              {t('home.perNight')}
            </span>
          </p>
          <Link to={`/property/${property.id}`} className="btn-primary py-2 text-xs">
            {t('home.bookNow')}
          </Link>
        </div>
      </div>
    </div>
  );
}
