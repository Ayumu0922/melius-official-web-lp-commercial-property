import { useEffect, useState } from 'react';
import {
  EditorialLink,
  FooterLink,
  HeaderButton,
  ImageTile,
  NavLink,
  OutlineLink,
  PageShell,
  Wordmark,
} from './components/ui';

type Locale = 'en' | 'ja';
type ThemeMode = 'light' | 'dark';
type Localized = Record<Locale, string>;

const localeStorageKey = 'melius-official-web-lp-commercial-property-locale';
const themeStorageKey = 'melius-official-web-lp-commercial-property-theme';

const pexels = (id: number, width: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}&q=84`;

function getPreviewParam(keys: string[]) {
  if (typeof window === 'undefined') {
    return null;
  }

  const params = new URLSearchParams(window.location.search);

  for (const key of keys) {
    const value = params.get(key);

    if (value) {
      return value;
    }
  }

  return null;
}

const getInitialLocale = (): Locale => {
  const requested = getPreviewParam(['locale', 'lang', 'language', 'melius_locale']);

  if (requested === 'ja' || requested === 'en') {
    return requested;
  }

  const stored = window.localStorage.getItem(localeStorageKey);
  return stored === 'ja' ? 'ja' : 'en';
};

const getInitialTheme = (): ThemeMode => {
  const requested = getPreviewParam(['theme', 'themeMode', 'colorScheme', 'melius_theme']);

  if (requested === 'light' || requested === 'dark') {
    return requested;
  }

  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
};

const text = (value: Localized, locale: Locale) => value[locale];

const copy = {
  en: {
    brand: 'Atria North',
    nav: {
      spaces: 'Spaces for Lease',
      about: 'About',
      accessibility: 'Accessibility',
      services: 'Services',
      resources: 'Resources',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
    },
    controls: {
      language: 'JP',
      languageAria: 'Switch language to Japanese',
      themeDark: 'Dark',
      themeLight: 'Light',
      themeAria: 'Switch color theme',
    },
    hero: {
      title: 'Atria North, the strategic address',
      visit: 'Plan a Visit',
      office: 'Office Spaces',
      retail: 'Retail Spaces',
      storage: 'Storage Spaces',
    },
    summary: {
      title: 'In short',
      cta: 'Learn More',
      areaLabel: 'Area of the campus',
      areaValue: '± 865,000 sq. ft. across five towers',
      locationLabel: 'Strategic location in the metropolitan core',
      locationValue: 'At the meeting point of transit, retail, and growing residential districts.',
      servicesLabel: 'Premium daily services',
      servicesValue: 'Dining, health, retail, storage, and public-facing amenities on site.',
    },
    sustainability: {
      firstTitle: 'A certified sustainable workplace',
      firstLead: 'The campus is designed around efficient operations, durable materials, and healthier daily routines.',
      firstBold: 'This approach supports performance across several key areas:',
      firstItems: [
        'Energy efficiency and reduced operating waste',
        'Responsible water and resource management',
        'Comfortable indoor air quality and daylight',
        'Materials selected for long-term resilience',
      ],
      firstEnd: 'The result is a professional environment that feels calm, responsible, and ready for the next generation of tenants.',
      secondTitle: 'A managed property with clear standards',
      secondLead: 'Operational quality matters as much as location. Atria North is structured to keep tenant experience visible and dependable.',
      secondBold: 'The management program emphasizes:',
      secondItems: [
        'Preventive maintenance and fast response routines',
        'Safe common areas and intuitive circulation',
        'Transparent tenant support and service coordination',
        'Continuous improvement across building performance',
      ],
      secondEnd: 'For teams, clinics, studios, and retailers, the campus offers a reliable base with room to grow.',
    },
    footer: {
      address: 'Atria North, Metro District, QC H7N 5C9',
      spaces: 'Spaces for Lease',
      property: 'Atria North',
      resources: 'Resources',
      media: 'Media Gallery',
      faq: 'FAQ',
      journal: 'Journal',
      copyright: '© 2026 Atria North. Sample template.',
    },
  },
  ja: {
    brand: 'Atria North',
    nav: {
      spaces: '賃貸スペース',
      about: '概要',
      accessibility: 'アクセス',
      services: 'サービス',
      resources: '資料',
      contact: '相談',
      menu: 'メニュー',
      close: '閉じる',
    },
    controls: {
      language: 'EN',
      languageAria: '英語に切り替える',
      themeDark: '暗色',
      themeLight: '明色',
      themeAria: 'テーマを切り替える',
    },
    hero: {
      title: 'Atria North、ビジネスのための戦略拠点',
      visit: '見学を予約',
      office: 'オフィス',
      retail: '店舗区画',
      storage: '倉庫区画',
    },
    summary: {
      title: '概要',
      cta: '詳しく見る',
      areaLabel: 'キャンパス面積',
      areaValue: '5棟で約865,000平方フィート',
      locationLabel: '都市圏中心部の戦略的ロケーション',
      locationValue: '交通、商業、住宅開発が交差するエリアに位置します。',
      servicesLabel: '日常を支えるプレミアムサービス',
      servicesValue: '飲食、ヘルスケア、店舗、倉庫、公共向けアメニティを敷地内に集約。',
    },
    sustainability: {
      firstTitle: '持続可能性を備えたワークプレイス',
      firstLead: '効率的な運用、長く使える素材、健康的な日常動線を前提に設計されたキャンパスです。',
      firstBold: 'この方針は、複数の重要領域でパフォーマンスを支えます。',
      firstItems: [
        'エネルギー効率と運用廃棄物の削減',
        '水資源と自然資源の責任ある管理',
        '快適な室内空気環境と自然光',
        '長期利用に耐える素材選定',
      ],
      firstEnd: '落ち着き、責任感、次世代のテナントに対応できる品質を備えた環境です。',
      secondTitle: '明確な基準で管理される物件',
      secondLead: '立地だけでなく、日々の運用品質も重要です。Atria Northは、テナント体験を安定して支えるために設計されています。',
      secondBold: '管理プログラムで重視していること。',
      secondItems: [
        '予防保全と迅速な対応体制',
        '安全な共用部と分かりやすい回遊動線',
        '透明性のあるテナントサポート',
        '建物性能の継続的な改善',
      ],
      secondEnd: 'チーム、クリニック、スタジオ、店舗にとって、成長余地のある信頼性の高い拠点です。',
    },
    footer: {
      address: 'Atria North, Metro District, QC H7N 5C9',
      spaces: '賃貸スペース',
      property: 'Atria North',
      resources: '資料',
      media: 'メディアギャラリー',
      faq: 'FAQ',
      journal: 'ジャーナル',
      copyright: '© 2026 Atria North. Sample template.',
    },
  },
};

const ctaItems = [
  { key: 'visit', href: '#contact' },
  { key: 'office', href: '#spaces' },
  { key: 'retail', href: '#spaces' },
  { key: 'storage', href: '#spaces' },
] as const;

const galleryImages = [
  { image: pexels(35627327, 900), alt: { en: 'Aerial office campus and parking court', ja: '空撮のオフィスキャンパスと駐車区画' } },
  { image: pexels(325185, 900), alt: { en: 'Urban district and commercial buildings', ja: '都市街区と商業ビル' } },
  { image: pexels(373912, 900), alt: { en: 'Modern office building exterior', ja: 'モダンなオフィスビル外観' } },
  { image: pexels(380768, 900), alt: { en: 'Office lobby and shared lounge', ja: 'オフィスロビーと共用ラウンジ' } },
  { image: pexels(1098982, 900), alt: { en: 'Clean corridor and tenant access', ja: '清潔な廊下とテナント動線' } },
  { image: pexels(3184465, 900), alt: { en: 'Meeting space for growing teams', ja: '成長チーム向けのミーティングスペース' } },
  { image: pexels(260931, 900), alt: { en: 'Retail frontage and public space', ja: '店舗区画とパブリックスペース' } },
  { image: pexels(3312334, 900), alt: { en: 'Quiet lounge and arrival area', ja: '落ち着いたラウンジと到着エリア' } },
] satisfies Array<{ image: string; alt: Localized }>;

const footerColumns = [
  {
    heading: 'spaces',
    links: ['Office Spaces', 'Retail Spaces', 'Storage Spaces'],
  },
  {
    heading: 'property',
    links: ['About', 'Services', 'Accessibility', 'Contact'],
  },
  {
    heading: 'resources',
    links: ['media', 'faq', 'journal'],
  },
] as const;

function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem(localeStorageKey, locale);
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themePreference = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem(themeStorageKey, theme);
  }, [theme]);

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 84);
    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  const c = copy[locale];
  const leftNav = [
    { label: c.nav.spaces, href: '#spaces' },
    { label: c.nav.about, href: '#summary' },
    { label: c.nav.accessibility, href: '#gallery' },
  ];
  const rightNav = [
    { label: c.nav.services, href: '#standards' },
    { label: c.nav.resources, href: '#resources' },
    { label: c.nav.contact, href: '#contact' },
  ];

  return (
    <PageShell data-melius-ui-id="page-shell">
      <header
        data-melius-ui-id="site-header"
        data-scrolled={scrolled}
        className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-black/18 text-white transition duration-300 data-[scrolled=true]:border-black/10 data-[scrolled=true]:bg-[#f8f7f4]/96 data-[scrolled=true]:text-[#111111] data-[scrolled=true]:shadow-[0_8px_30px_rgba(0,0,0,0.08)] data-[scrolled=true]:backdrop-blur-xl dark:data-[scrolled=true]:border-white/[0.10] dark:data-[scrolled=true]:bg-[#111111]/94 dark:data-[scrolled=true]:text-[#f6f4ef]"
      >
        <div className="hidden h-20 grid-cols-[1fr_auto_1fr] items-center px-20 lg:grid">
          <nav data-melius-ui-id="header-left-nav" className="flex items-center gap-11">
            {leftNav.map((item) => (
              <NavLink key={item.label} href={item.href} label={item.label} />
            ))}
          </nav>
          <a href="#hero" data-melius-ui-id="header-wordmark" className="block transition hover:opacity-70">
            <Wordmark label={c.brand} />
          </a>
          <nav data-melius-ui-id="header-right-nav" className="flex items-center justify-end gap-9">
            {rightNav.map((item) => (
              <NavLink key={item.label} href={item.href} label={item.label} />
            ))}
            <button
              type="button"
              data-melius-ui-id="language-toggle"
              aria-label={c.controls.languageAria}
              onClick={() => setLocale(locale === 'en' ? 'ja' : 'en')}
              className="text-[16px] font-semibold leading-none transition hover:opacity-55"
            >
              {c.controls.language}
            </button>
            <button
              type="button"
              data-melius-ui-id="theme-toggle"
              aria-label={c.controls.themeAria}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="text-[13px] font-bold uppercase leading-none transition hover:opacity-55"
            >
              {theme === 'dark' ? c.controls.themeLight : c.controls.themeDark}
            </button>
          </nav>
        </div>

        <div className="flex h-[76px] items-center justify-between px-5 lg:hidden">
          <a href="#hero" data-melius-ui-id="mobile-header-wordmark" className="block transition hover:opacity-70">
            <Wordmark label={c.brand} />
          </a>
          <button
            type="button"
            data-melius-ui-id="mobile-menu-toggle"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-[30px] leading-none transition hover:opacity-65"
          >
            {menuOpen ? '×' : '☰'}
          </button>
        </div>
        {menuOpen ? (
          <div
            data-melius-ui-id="mobile-menu-panel"
            className="grid gap-1 border-t border-current/10 bg-[#f8f7f4] px-5 py-4 text-[#111111] shadow-[0_18px_45px_rgba(0,0,0,0.12)] dark:bg-[#111111] dark:text-[#f6f4ef] lg:hidden"
          >
            {[...leftNav, ...rightNav].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-11 py-3 text-[17px] font-semibold leading-none transition hover:opacity-60"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 flex gap-2">
              <HeaderButton
                type="button"
                data-melius-ui-id="mobile-language-toggle"
                aria-label={c.controls.languageAria}
                onClick={() => setLocale(locale === 'en' ? 'ja' : 'en')}
              >
                {c.controls.language}
              </HeaderButton>
              <HeaderButton
                type="button"
                data-melius-ui-id="mobile-theme-toggle"
                aria-label={c.controls.themeAria}
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                {theme === 'dark' ? c.controls.themeLight : c.controls.themeDark}
              </HeaderButton>
            </div>
          </div>
        ) : null}
      </header>

      <section id="hero" data-melius-ui-id="hero-section" className="relative min-h-[100svh] overflow-hidden bg-[#10100f] text-white">
        <img
          data-melius-ui-id="hero-image"
          data-melius-ui-role="image"
          src={pexels(35627327, 2400)}
          alt="Aerial view of a commercial property district"
          loading="eager"
          decoding="async"
          className="animate-soft-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/42" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0)_100%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.50)_100%)]" />

        <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 pb-36 pt-28 text-center sm:pb-28">
          <h1
            data-melius-ui-id="hero-title"
            className="animate-fade-up mx-auto max-w-[1030px] font-serif text-[50px] font-semibold leading-[0.98] text-white sm:text-[82px] md:text-[104px]"
          >
            {c.hero.title}
          </h1>
          <div
            data-melius-ui-id="hero-cta-grid"
            className="absolute bottom-14 left-1/2 grid -translate-x-1/2 grid-cols-2 gap-2 sm:flex sm:gap-3"
          >
            {ctaItems.map((item) => (
              <OutlineLink key={item.key} href={item.href} data-melius-ui-id={`hero-cta-${item.key}`}>
                {c.hero[item.key]}
              </OutlineLink>
            ))}
          </div>
        </div>
      </section>

      <section id="summary" data-melius-ui-id="summary-section" className="bg-[#11100f] px-5 py-24 text-white dark:bg-[#0e0e0e] sm:px-8 md:py-36">
        <div className="mx-auto grid max-w-[900px] gap-14 lg:max-w-[1040px] lg:grid-cols-[0.42fr_0.58fr]">
          <div>
            <h2 data-melius-ui-id="summary-title" className="font-serif text-[56px] font-medium leading-none sm:text-[76px]">
              {c.summary.title}
            </h2>
            <div className="mt-12">
              <EditorialLink href="#standards" data-melius-ui-id="summary-learn-more">
                {c.summary.cta}
              </EditorialLink>
            </div>
          </div>

          <div className="divide-y divide-white/22">
            {[
              { icon: '▱', label: c.summary.areaLabel, value: c.summary.areaValue },
              { icon: '◇', label: c.summary.locationLabel, value: c.summary.locationValue },
              { icon: '☆', label: c.summary.servicesLabel, value: c.summary.servicesValue },
            ].map((item, index) => (
              <div key={item.label} data-melius-ui-id={`summary-stat-${index + 1}`} className="grid gap-5 py-9 first:pt-0 sm:grid-cols-[48px_1fr]">
                <div className="text-[28px] leading-none text-white">{item.icon}</div>
                <div>
                  <h3 data-melius-ui-id={`summary-stat-${index + 1}-label`} className="text-[22px] font-extrabold leading-tight text-white/62">
                    {item.label}
                  </h3>
                  <p data-melius-ui-id={`summary-stat-${index + 1}-value`} className="mt-6 max-w-[560px] text-[18px] font-semibold leading-8 text-white">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" data-melius-ui-id="gallery-section" className="bg-[#11100f] px-2 pb-3 text-white dark:bg-[#0e0e0e]">
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {galleryImages.map((item, index) => (
            <figure
              key={item.image}
              data-melius-ui-id={`gallery-image-${index + 1}`}
              data-melius-ui-role="image"
              className="hover-gallery-drift aspect-[1.05] overflow-hidden bg-[#d9d9d9] lg:aspect-[1.02]"
            >
              <ImageTile src={item.image} alt={text(item.alt, locale)} />
            </figure>
          ))}
        </div>
      </section>

      <section
        id="standards"
        data-melius-ui-id="certification-section"
        className="bg-white px-5 py-24 text-[#111111] dark:bg-[#181818] dark:text-[#f6f4ef] sm:px-8 md:py-32"
      >
        <div className="mx-auto grid max-w-[1196px] gap-20">
          <article data-melius-ui-id="sustainability-block" className="grid gap-14 lg:grid-cols-[0.45fr_0.55fr] lg:gap-24">
            <div>
              <h2 data-melius-ui-id="sustainability-title" className="max-w-[480px] text-[42px] font-normal leading-tight sm:text-[52px]">
                <span className="font-extrabold">{c.sustainability.firstTitle.split(' ')[0]}</span>{' '}
                {c.sustainability.firstTitle.split(' ').slice(1).join(' ')}
              </h2>
              <div className="relative mt-12 max-w-[430px]">
                <figure className="aspect-[1.18] overflow-hidden bg-[#ededed]">
                  <ImageTile
                    data-melius-ui-id="sustainability-image"
                    data-melius-ui-role="image"
                    src={pexels(323705, 1100)}
                    alt="Certified commercial building exterior"
                  />
                </figure>
                <div
                  data-melius-ui-id="sustainability-badge"
                  className="absolute -bottom-8 -right-7 grid h-44 w-44 place-items-center rounded-full border-[10px] border-[#9c9c9c] bg-white/88 text-center text-[13px] font-black uppercase leading-tight text-[#8d8d8d] dark:bg-[#181818]/90"
                >
                  Green Building<br />Silver
                </div>
              </div>
            </div>
            <div className="text-[18px] leading-8">
              <p data-melius-ui-id="sustainability-lead">{c.sustainability.firstLead}</p>
              <p data-melius-ui-id="sustainability-list-label" className="mt-8 text-[22px] font-extrabold leading-tight">
                {c.sustainability.firstBold}
              </p>
              <ul className="mt-7 grid gap-5">
                {c.sustainability.firstItems.map((item, index) => (
                  <li key={item} data-melius-ui-id={`sustainability-item-${index + 1}`} className="flex gap-4">
                    <span aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p data-melius-ui-id="sustainability-end" className="mt-9">{c.sustainability.firstEnd}</p>
            </div>
          </article>

          <div aria-hidden="true" className="h-px bg-black/12 dark:bg-white/[0.14]" />

          <article data-melius-ui-id="standards-block" className="grid gap-14 lg:grid-cols-[0.45fr_0.55fr] lg:gap-24">
            <div>
              <h2 data-melius-ui-id="standards-title" className="max-w-[520px] text-[42px] font-normal leading-tight sm:text-[52px]">
                <span className="font-extrabold">{c.sustainability.secondTitle.split(' ')[0]}</span>{' '}
                {c.sustainability.secondTitle.split(' ').slice(1).join(' ')}
              </h2>
              <div className="relative mt-12 max-w-[430px]">
                <figure className="aspect-[1.18] overflow-hidden bg-[#ededed]">
                  <ImageTile
                    data-melius-ui-id="standards-image"
                    data-melius-ui-role="image"
                    src={pexels(380768, 1100)}
                    alt="Managed office lobby with seating"
                  />
                </figure>
                <div
                  data-melius-ui-id="standards-badge"
                  className="absolute -bottom-8 -right-7 grid h-44 w-44 place-items-center rounded-full border-[10px] border-[#9c9c9c] bg-white/88 text-center text-[13px] font-black uppercase leading-tight text-[#8d8d8d] dark:bg-[#181818]/90"
                >
                  Managed<br />Property
                </div>
              </div>
            </div>
            <div className="text-[18px] leading-8">
              <p data-melius-ui-id="standards-lead">{c.sustainability.secondLead}</p>
              <p data-melius-ui-id="standards-list-label" className="mt-8 text-[22px] font-extrabold leading-tight">
                {c.sustainability.secondBold}
              </p>
              <ul className="mt-7 grid gap-5">
                {c.sustainability.secondItems.map((item, index) => (
                  <li key={item} data-melius-ui-id={`standards-item-${index + 1}`} className="flex gap-4">
                    <span aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p data-melius-ui-id="standards-end" className="mt-9">{c.sustainability.secondEnd}</p>
            </div>
          </article>
        </div>
      </section>

      <footer
        id="contact"
        data-melius-ui-id="footer-section"
        className="bg-[#f2f0eb] px-5 py-20 text-[#111111] dark:bg-[#0f0f0f] dark:text-[#f6f4ef] sm:px-8"
      >
        <div className="mx-auto max-w-[1196px]">
          <div className="grid gap-14 md:grid-cols-[1.2fr_2fr_0.6fr]">
            <div>
              <Wordmark label={c.brand} data-melius-ui-id="footer-wordmark" />
              <p data-melius-ui-id="footer-address" className="mt-12 max-w-[230px] text-[15px] leading-6">
                {c.footer.address}
              </p>
            </div>
            <div id="resources" className="grid gap-10 sm:grid-cols-3">
              {footerColumns.map((column) => (
                <div key={column.heading} data-melius-ui-id={`footer-${column.heading}-links`}>
                  <h3 className="mb-7 text-[13px] font-extrabold uppercase text-current/42">
                    {c.footer[column.heading]}
                  </h3>
                  {column.links.map((link) => (
                    <FooterLink key={link} href="#hero">
                      {link in c.footer ? c.footer[link as keyof typeof c.footer] : link}
                    </FooterLink>
                  ))}
                </div>
              ))}
            </div>
            <div data-melius-ui-id="footer-badges" className="flex items-start gap-3 md:justify-end">
              <div className="grid h-20 w-20 place-items-center rounded-full border-[7px] border-[#aaa] text-center text-[9px] font-black uppercase leading-tight text-[#999]">
                Silver
              </div>
              <div className="grid h-20 w-20 place-items-center rounded-full border-[7px] border-[#aaa] text-center text-[9px] font-black uppercase leading-tight text-[#999]">
                Managed
              </div>
            </div>
          </div>
          <div className="mt-20 border-t border-black/15 pt-9 text-[13px] font-medium dark:border-white/[0.14]">
            <p data-melius-ui-id="footer-copyright">{c.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </PageShell>
  );
}

export default App;
