# Nestora — Smart House Booking & Property Management

A React + Vite + Tailwind clone of the Nestora reference design: Home page,
Tenant/Landlord/Admin dashboards, Property Details, global dark mode, and a
full English / French / Kinyarwanda language switcher.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

To build for production:

```bash
npm run build
```

## Project structure

Everything is split into small, single-purpose files so you can edit one
piece without touching the rest:

```
src/
  context/
    LanguageContext.jsx   -> global language state + t() translate function
    ThemeContext.jsx      -> global dark/light mode state
  translations/
    en.js                 -> English text (source of truth for keys)
    fr.js                 -> French text (same keys as en.js)
    rw.js                 -> Kinyarwanda text (same keys as en.js)
  data/
    properties.js         -> mock property listings used by Home & Property pages
  components/
    Navbar.jsx             -> top nav bar, shown on every page
    LanguageSwitcher.jsx   -> the 🌐 dropdown (English / Français / Kinyarwanda)
    ThemeToggle.jsx         -> 🌙/☀️ dark mode button
    HeroSection.jsx         -> homepage search hero
    PropertyCard.jsx        -> single property card
    FeaturedProperties.jsx  -> grid of PropertyCards
    Footer.jsx               -> global footer
    Sidebar.jsx               -> shared sidebar for the 3 dashboards
    StatCard.jsx               -> small stat tile used in dashboards
  pages/
    Home.jsx
    TenantDashboard.jsx
    LandlordDashboard.jsx
    AdminDashboard.jsx
    PropertyDetails.jsx
  App.jsx     -> routes + wraps every page in Navbar/Footer + the two providers
  main.jsx    -> React entry point
  index.css   -> Tailwind + shared component classes (.btn-primary, .card, etc.)
```

## How the language switcher works (i18n)

- `LanguageContext.jsx` holds the current language (`en`, `fr`, or `rw`) and a
  `t(key)` function.
- Every piece of visible text in every component calls `t('some.key')`
  instead of hardcoding a string, e.g. `t('nav.discover')`.
- `translations/en.js`, `fr.js`, and `rw.js` each export an object with the
  **same key structure**, just different text.
- Clicking a language in the 🌐 dropdown (top-right, in `Navbar.jsx`, on every
  page) calls `setLanguage('fr')`. Because `t()` reads from React context,
  every component re-renders instantly with the new language — no reload,
  no page-by-page setup needed. The choice is also saved to `localStorage`,
  so it's remembered next visit.
- The **layout never changes** — only the string values swap, exactly as
  requested.

### Adding a 4th language later
1. Create `src/translations/xx.js` with the exact same keys as `en.js`.
2. Import it in `LanguageContext.jsx` and add it to the `dictionaries` map
   and the `LANGUAGES` list.
That's it — no component changes needed.

### Adding new translatable text
1. Add the key to `en.js` (and mirror it in `fr.js` / `rw.js`).
2. Use `t('yourSection.yourKey')` in the component.

## Dark mode

`ThemeContext.jsx` toggles the `dark` class on `<html>`, and Tailwind's
`darkMode: 'class'` setting (see `tailwind.config.js`) makes every `dark:`
utility class respond to it instantly, across the whole app. The choice is
saved to `localStorage` too.

## Design tokens

Colors, fonts, and radii live in `tailwind.config.js` (navy / emerald / gold
/ surface / card) and are reused everywhere via Tailwind classes, matching
the Nestora "UI Components" reference panel (Playfair Display headings,
Inter body text).
