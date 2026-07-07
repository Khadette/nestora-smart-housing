import { useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { properties } from '../data/properties';

const features = [
  { icon: '🏠', labelKey: 'property.smartHome' },
  { icon: '🌊', labelKey: 'property.oceanView' },
  { icon: '🏊', labelKey: 'property.pool' },
];

const amenities = [
  { icon: '📶', labelKey: 'property.wifi' },
  { icon: '❄️', labelKey: 'property.ac' },
  { icon: '🚗', labelKey: 'property.parking' },
];

export default function PropertyDetails() {
  const { t } = useLanguage();
  const { id } = useParams();
  const property = properties.find((p) => String(p.id) === id) || properties[0];

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <img
          src={property.image}
          alt={property.name}
          className="h-72 w-full rounded-2xl object-cover lg:col-span-2"
        />
        <div className="card p-5">
          <h3 className="mb-3 text-sm font-semibold text-navy/60 dark:text-white/60">
            {t('property.pricing')}
          </h3>
          <p className="font-display text-3xl font-bold text-emerald">
            ${property.price}
            <span className="text-sm font-normal text-navy/50 dark:text-white/50">{t('property.perNight')}</span>
          </p>

          <h3 className="mb-2 mt-6 text-sm font-semibold text-navy/60 dark:text-white/60">
            {t('property.availability')}
          </h3>
          <MiniCalendar />

          <button type="button" className="btn-primary mt-6 w-full justify-center">
            {t('property.bookStay')}
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h1 className="font-display text-2xl font-bold">{property.name}</h1>
          <p className="text-sm text-navy/50 dark:text-white/50">{t('property.location')} — {property.location}</p>
          <p className="mt-4 text-sm leading-relaxed text-navy/70 dark:text-white/70">
            {t('property.description')}
          </p>

          <h3 className="mb-3 mt-8 text-sm font-semibold text-navy/60 dark:text-white/60">
            {t('property.keyFeatures')}
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {features.map((f) => (
              <div key={f.labelKey} className="flex flex-col items-center gap-2 rounded-xl bg-emerald/5 p-4 text-center text-xs font-medium">
                <span className="text-xl">{f.icon}</span>
                {t(f.labelKey)}
              </div>
            ))}
          </div>

          <h3 className="mb-3 mt-8 text-sm font-semibold text-navy/60 dark:text-white/60">
            {t('property.amenities')}
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {amenities.map((a) => (
              <div key={a.labelKey} className="flex flex-col items-center gap-2 rounded-xl bg-navy/5 p-4 text-center text-xs font-medium dark:bg-white/5">
                <span className="text-xl">{a.icon}</span>
                {t(a.labelKey)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function MiniCalendar() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <div className="grid grid-cols-7 gap-1 text-center text-xs">
      {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
        <span key={d} className="font-semibold text-navy/40 dark:text-white/40">
          {d}
        </span>
      ))}
      {days.map((day) => (
        <span
          key={day}
          className={`rounded py-1 ${
            day === 11 ? 'bg-emerald text-white' : 'text-navy/70 dark:text-white/70'
          }`}
        >
          {day}
        </span>
      ))}
    </div>
  );
}
