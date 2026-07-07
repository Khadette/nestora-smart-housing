import { useLanguage } from '../context/LanguageContext';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-7xl px-6 pt-8">
      <div
        className="relative overflow-hidden rounded-2xl bg-navy px-8 py-16 text-white sm:px-14 sm:py-24"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(21,35,66,0.92), rgba(21,35,66,0.55)), url('https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <h1 className="max-w-xl font-display text-4xl font-bold leading-tight sm:text-5xl">
          {t('hero.title1')}
          <br />
          {t('hero.title2')}
        </h1>
        <p className="mt-4 max-w-md text-white/80">{t('hero.subtitle')}</p>

        <div className="mt-10 flex flex-col gap-3 rounded-2xl bg-white/95 p-3 text-navy shadow-xl sm:flex-row sm:items-center dark:bg-card-dark dark:text-white">
          <Field icon="📍" label={t('hero.location')} placeholder={t('hero.locationPlaceholder')} />
          <div className="hidden h-8 w-px bg-navy/10 sm:block dark:bg-white/10" />
          <Field icon="📅" label={t('hero.dates')} placeholder={t('hero.dates')} />
          <div className="hidden h-8 w-px bg-navy/10 sm:block dark:bg-white/10" />
          <Field icon="👤" label={t('hero.guests')} placeholder={t('hero.guestsPlaceholder')} />
          <button type="button" className="btn-primary w-full justify-center sm:w-auto">
            {t('hero.search')}
          </button>
        </div>
      </div>
    </section>
  );
}

function Field({ icon, label, placeholder }) {
  return (
    <label className="flex flex-1 flex-col px-3 py-1 text-left">
      <span className="text-xs font-semibold text-navy/50 dark:text-white/50">{label}</span>
      <span className="flex items-center gap-1.5 text-sm">
        <span aria-hidden>{icon}</span>
        <input
          type="text"
          placeholder={placeholder}
          className="w-full bg-transparent text-sm outline-none placeholder:text-navy/40 dark:placeholder:text-white/40"
        />
      </span>
    </label>
  );
}
