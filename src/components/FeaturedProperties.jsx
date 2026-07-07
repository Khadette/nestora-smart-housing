import { useLanguage } from '../context/LanguageContext';
import PropertyCard from './PropertyCard';
import { properties } from '../data/properties';

export default function FeaturedProperties() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-7xl px-6 py-14">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">{t('home.featuredProperties')}</h2>
        <button type="button" className="text-sm font-semibold text-emerald hover:underline">
          {t('home.seeAll')}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
