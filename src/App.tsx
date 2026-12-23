import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Globe,
  Info,
  Moon,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import {
  DEFAULT_CONFIG,
  fetchLiveSiteConfig,
  isPlaceholderApkUrl,
  isValidHttpUrl,
  type NearfaConfig,
} from './config/appConfig';
import {
  TELEGRAM_CHANNEL_URL,
  TRANSLATIONS,
  type Language,
  type ThemeMode,
} from './i18n/translations';
import { ResilientImage } from './components/ResilientImage';
import { TelegramMark } from './components/FeatureArtwork';
import { ScreenshotsShowcase } from './components/ScreenshotsShowcase';
import { IosInstallModal } from './components/IosInstallModal';
import { DeveloperAdminModal } from './components/DeveloperAdminModal';

const HERO_SCREEN_IMAGE =
  '/assets/aistudio/Screenshot_2026-12-24-00-10-48-21_fdec9c7bed9646191da8d3462a941d61_781590a8.jpg';
const PATH_SCREEN_IMAGE =
  '/assets/aistudio/Screenshot_2026-12-24-00-09-40-50_fdec9c7bed9646191da8d3462a941d61_f13f9ebc.jpg';
const STORIES_SCREEN_IMAGE =
  '/assets/aistudio/Screenshot_2026-12-24-00-09-58-27_fdec9c7bed9646191da8d3462a941d61_8bc6a46b.jpg';
const PODCAST_SCREEN_IMAGE =
  '/assets/aistudio/Screenshot_2026-12-24-00-10-04-35_fdec9c7bed9646191da8d3462a941d61_f6750b63.jpg';
const PROGRESS_SCREEN_IMAGE =
  '/assets/aistudio/Screenshot_2026-12-24-00-10-12-03_fdec9c7bed9646191da8d3462a941d61_e046013b.jpg';
const MASCOT_BADGE_IMAGE =
  '/assets/aistudio/Screenshot_2026-12-24-00-11-18-24_fdec9c7bed9646191da8d3462a941d61_10cf1456.jpg';

const LANG_STORAGE_KEY = 'nearfa_ui_lang_v1';
const THEME_STORAGE_KEY = 'nearfa_ui_theme_v1';

interface NoticeState {
  message: string;
  tone: 'info' | 'success';
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'ar';
  }
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    return stored === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [config, setConfig] = useState<NearfaConfig>(DEFAULT_CONFIG);
  const [lang, setLang] = useState<Language>(() => getInitialLanguage());
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());

  const [iosModalOpen, setIosModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [notice, setNotice] = useState<NoticeState | null>(null);
  const secretTapCountRef = useRef(0);
  const secretTapTimerRef = useRef<number | null>(null);

  const t = TRANSLATIONS[lang];

  // Fetch live release configuration from Firestore on load
  useEffect(() => {
    let active = true;
    fetchLiveSiteConfig()
      .then(({ config: liveConfig, fromCloud }) => {
        if (active && fromCloud) {
          setConfig(liveConfig);
        }
      })
      .catch(() => {
        // Keep bundled DEFAULT_CONFIG fallback if cloud doc is unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  // Hidden developer trigger via URL (#dev or ?admin=1) or Ctrl/Cmd+Shift+D
  useEffect(() => {
    const checkHiddenRoute = () => {
      const params = new URLSearchParams(window.location.search);
      if (window.location.hash === '#dev' || params.get('admin') === '1') {
        setAdminModalOpen(true);
      }
    };
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'd') {
        event.preventDefault();
        setAdminModalOpen(true);
      }
    };
    checkHiddenRoute();
    window.addEventListener('hashchange', checkHiddenRoute);
    window.addEventListener('keydown', handleShortcut);
    return () => {
      window.removeEventListener('hashchange', checkHiddenRoute);
      window.removeEventListener('keydown', handleShortcut);
    };
  }, []);

  // Sync HTML lang and dir (Arabic RTL / English LTR)
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  // Sync HTML .dark class and theme-color meta
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.content = theme === 'dark' ? '#1E1916' : '#FAF6F0';
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl && isValidHttpUrl(config.canonicalUrl)) {
      canonicalEl.href = config.canonicalUrl;
    }
    const ogUrlEl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrlEl && isValidHttpUrl(config.canonicalUrl)) {
      ogUrlEl.content = config.canonicalUrl;
    }
  }, [config.canonicalUrl]);

  useEffect(() => {
    if (!notice) {
      return;
    }
    const timer = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleConfigPublished = (next: NearfaConfig) => {
    setConfig(next);
    setNotice({
      tone: 'success',
      message: `${t.notices.updatedPrefix} ${next.version} ${t.notices.updatedSuffix}`,
    });
  };

  const handleSecretCopyrightTap = () => {
    secretTapCountRef.current += 1;
    if (secretTapTimerRef.current !== null) {
      window.clearTimeout(secretTapTimerRef.current);
    }
    if (secretTapCountRef.current >= 5) {
      secretTapCountRef.current = 0;
      setAdminModalOpen(true);
      return;
    }
    secretTapTimerRef.current = window.setTimeout(() => {
      secretTapCountRef.current = 0;
    }, 1800);
  };

  const handleAndroidDownload = () => {
    const url = config.androidApkUrl.trim();
    if (!isValidHttpUrl(url) || isPlaceholderApkUrl(url)) {
      setNotice({
        tone: 'info',
        message: t.notices.placeholderApk,
      });
      return;
    }
    const link = document.createElement('a');
    link.href = url;
    link.rel = 'noopener noreferrer';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setNotice({
      tone: 'success',
      message: `${t.notices.downloadStarted} (${config.version}).`,
    });
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#FAF6F0] dark:bg-[#1E1916] text-[#342519] dark:text-[#E8DFD5] flex flex-col transition-colors duration-200"
    >
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF6F0]/92 dark:bg-[#1E1916]/92 backdrop-blur-md border-b border-[#DDD1C0]/75 dark:border-[#3D322B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
          <a
            href="#top"
            className="font-display text-base sm:text-lg font-bold tracking-tight text-[#4A3525] dark:text-[#F3ECE3] whitespace-nowrap shrink-0"
          >
            {t.brand}
          </a>

          <nav
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5C4033] dark:text-[#C9BBB0]"
          >
            <a
              href="#features"
              className="hover:text-[#4A3525] dark:hover:text-[#FAF6F0] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.features}
            </a>
            <a
              href="#screenshots"
              className="hover:text-[#4A3525] dark:hover:text-[#FAF6F0] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.screenshots}
            </a>
            <a
              href="#install"
              className="hover:text-[#4A3525] dark:hover:text-[#FAF6F0] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.install}
            </a>
            <a
              href="#about"
              className="hover:text-[#4A3525] dark:hover:text-[#FAF6F0] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.about}
            </a>
          </nav>

          {/* Utility toggles + Telegram + Primary CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.nav.telegramAria}
              title={t.nav.telegramAria}
              className="min-h-[40px] min-w-[40px] sm:px-3 rounded-xl bg-[#EDE4D7]/80 hover:bg-[#E3D7C6] dark:bg-[#2B231E] dark:hover:bg-[#382E27] text-[#4A3525] dark:text-[#E8DFD5] inline-flex items-center justify-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <TelegramMark className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{t.nav.telegram}</span>
            </a>

            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
              aria-label={t.nav.switchLangAria}
              title={t.nav.switchLangAria}
              className="min-h-[40px] px-2.5 sm:px-3 rounded-xl bg-[#EDE4D7]/80 hover:bg-[#E3D7C6] dark:bg-[#2B231E] dark:hover:bg-[#382E27] text-[#4A3525] dark:text-[#E8DFD5] inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.nav.switchLang}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label={theme === 'light' ? t.nav.toDarkAria : t.nav.toLightAria}
              title={theme === 'light' ? t.nav.toDarkAria : t.nav.toLightAria}
              className="min-h-[40px] min-w-[40px] rounded-xl bg-[#EDE4D7]/80 hover:bg-[#E3D7C6] dark:bg-[#2B231E] dark:hover:bg-[#382E27] text-[#4A3525] dark:text-[#E8DFD5] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#download"
              className="hidden sm:inline-flex min-h-[40px] px-4 py-2 rounded-xl bg-[#4A3525] hover:bg-[#5C4033] dark:bg-[#E8DFD5] dark:hover:bg-[#FAF6F0] text-[#FAF6F0] dark:text-[#1E1916] text-xs font-semibold items-center justify-center transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col justify-center gap-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#755846] dark:text-[#C5B29E] tabular-nums">
                <span>
                  {t.hero.badgeLeft} {config.version}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.badgeRight}</span>
              </div>

              <div className="flex flex-col gap-3">
                <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.6rem)] font-bold leading-[1.18] tracking-tight text-[#4A3525] dark:text-[#F5EFE6] [text-wrap:balance]">
                  {t.hero.title}
                </h1>
                <p className="font-display text-[clamp(1.2rem,2.1vw,1.65rem)] font-semibold leading-snug text-[#5C4033] dark:text-[#DFD1C2] [text-wrap:balance]">
                  {t.hero.subtitle}
                </p>
              </div>

              <p className="text-[15px] sm:text-base leading-[1.8] text-[#5C4033] dark:text-[#C9BBB0] max-w-[54ch]">
                {t.hero.description}
              </p>

              {/* Primary Download Buttons (Set 1 of 2) */}
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleAndroidDownload}
                  className="min-h-[52px] px-7 py-3.5 rounded-2xl bg-[#4A3525] hover:bg-[#5C4033] dark:bg-[#E8DFD5] dark:hover:bg-[#FAF6F0] active:scale-[0.99] text-[#FAF6F0] dark:text-[#1E1916] text-[15px] font-medium inline-flex items-center justify-center gap-2.5 shadow-warm-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span>{t.hero.androidBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIosModalOpen(true)}
                  className="min-h-[52px] px-7 py-3.5 rounded-2xl bg-[#EDE4D7] hover:bg-[#E3D7C6] dark:bg-[#2B231E] dark:hover:bg-[#382E27] active:scale-[0.99] text-[#4A3525] dark:text-[#E8DFD5] border border-transparent dark:border-[#3D322B] text-[15px] font-medium inline-flex items-center justify-center gap-2.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Smartphone className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span>{t.hero.iosBtn}</span>
                </button>
              </div>

              <p className="text-xs text-[#755846] dark:text-[#B9AA9B] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{t.hero.meta1}</span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.meta2}</span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.meta3}</span>
              </p>
            </div>

            {/* Hero Real App Phone Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[300px] sm:max-w-[320px] rounded-[2.4rem] bg-[#4A3525] dark:bg-[#14100E] p-[10px] shadow-warm-lg ring-1 ring-[#342519]/15 dark:ring-[#E8DFD5]/15">
                <div className="rounded-[1.85rem] overflow-hidden bg-[#FAF6F0] flex flex-col">
                  <div className="h-5 w-full bg-[#FAF6F0] flex items-center justify-center shrink-0">
                    <span className="h-1.5 w-16 rounded-full bg-[#4A3525]/18" aria-hidden="true" />
                  </div>
                  <ResilientImage
                    src={HERO_SCREEN_IMAGE}
                    alt={t.hero.heroAlt}
                    wrapperClassName="w-full aspect-[9/17] bg-[#FAF6F0]"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="h-4 w-full bg-[#FAF6F0] flex items-center justify-center shrink-0">
                    <span className="h-1 w-16 rounded-full bg-[#4A3525]/22" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Section with subtle warm golden-brown glowing border shimmer & real app UI screens */}
        <section
          id="features"
          className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 scroll-mt-20"
        >
          <div className="flex flex-col gap-3 max-w-2xl mb-10 sm:mb-12">
            <span className="text-xs font-medium text-[#755846] dark:text-[#C5B29E]">
              {t.features.kicker}
            </span>
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.35rem)] font-bold leading-snug text-[#4A3525] dark:text-[#F3ECE3] [text-wrap:balance]">
              {t.features.heading}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#5C4033] dark:text-[#C9BBB0]">
              {t.features.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* 01. Structured Paths — Real App Dashboard Card */}
            <div className="md:col-span-7 warm-glow-shell flex">
              <article className="w-full rounded-[23px] bg-[#EDE4D7] dark:bg-[#27201C] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-xs text-[#755846] dark:text-[#C5B29E] tabular-nums">
                    {t.features.items[0].num}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#4A3525] dark:text-[#F3ECE3]">
                    {t.features.items[0].title}
                  </h3>
                  <p className="text-[15px] leading-[1.75] text-[#5C4033] dark:text-[#C9BBB0] max-w-[52ch]">
                    {t.features.items[0].desc}
                  </p>
                </div>
                <ResilientImage
                  src={PATH_SCREEN_IMAGE}
                  alt={t.features.items[0].title}
                  loading="lazy"
                  wrapperClassName="w-full rounded-2xl bg-[#FAF6F0] p-2 border border-[#DDD1C0]/80 dark:border-[#3D322B] aspect-[4/3] flex items-center justify-center"
                  className="w-full h-full object-contain rounded-xl"
                />
              </article>
            </div>

            {/* 02. Interactive Stories — Real App Stories Screen */}
            <div className="md:col-span-5 warm-glow-shell flex">
              <article className="w-full rounded-[23px] bg-[#EDE4D7] dark:bg-[#27201C] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-xs text-[#755846] dark:text-[#C5B29E] tabular-nums">
                    {t.features.items[1].num}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#4A3525] dark:text-[#F3ECE3]">
                    {t.features.items[1].title}
                  </h3>
                  <p className="text-[15px] leading-[1.75] text-[#5C4033] dark:text-[#C9BBB0]">
                    {t.features.items[1].desc}
                  </p>
                </div>
                <ResilientImage
                  src={STORIES_SCREEN_IMAGE}
                  alt={t.features.storiesAlt}
                  loading="lazy"
                  wrapperClassName="w-full rounded-2xl bg-[#FAF6F0] p-2 border border-[#DDD1C0]/80 dark:border-[#3D322B] aspect-[4/3] flex items-center justify-center"
                  className="w-full h-full object-contain rounded-xl"
                />
              </article>
            </div>

            {/* 03. Podcasts — Real App Podcast Screen */}
            <div className="md:col-span-5 warm-glow-shell flex">
              <article className="w-full rounded-[23px] bg-[#EDE4D7] dark:bg-[#27201C] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-xs text-[#755846] dark:text-[#C5B29E] tabular-nums">
                    {t.features.items[2].num}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#4A3525] dark:text-[#F3ECE3]">
                    {t.features.items[2].title}
                  </h3>
                  <p className="text-[15px] leading-[1.75] text-[#5C4033] dark:text-[#C9BBB0]">
                    {t.features.items[2].desc}
                  </p>
                </div>
                <ResilientImage
                  src={PODCAST_SCREEN_IMAGE}
                  alt={t.features.podcastAlt}
                  loading="lazy"
                  wrapperClassName="w-full rounded-2xl bg-[#FAF6F0] p-2 border border-[#DDD1C0]/80 dark:border-[#3D322B] aspect-[4/3] flex items-center justify-center"
                  className="w-full h-full object-contain rounded-xl"
                />
              </article>
            </div>

            {/* 04. Progress & Visual Learning — Real App Cartoons & Drills Screen */}
            <div className="md:col-span-7 warm-glow-shell flex">
              <article className="w-full rounded-[23px] bg-[#EDE4D7] dark:bg-[#27201C] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-xs text-[#755846] dark:text-[#C5B29E] tabular-nums">
                    {t.features.items[3].num}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#4A3525] dark:text-[#F3ECE3]">
                    {t.features.items[3].title}
                  </h3>
                  <p className="text-[15px] leading-[1.75] text-[#5C4033] dark:text-[#C9BBB0] max-w-[52ch]">
                    {t.features.items[3].desc}
                  </p>
                </div>
                <ResilientImage
                  src={PROGRESS_SCREEN_IMAGE}
                  alt={t.features.items[3].title}
                  loading="lazy"
                  wrapperClassName="w-full rounded-2xl bg-[#FAF6F0] p-2 border border-[#DDD1C0]/80 dark:border-[#3D322B] aspect-[4/3] flex items-center justify-center"
                  className="w-full h-full object-contain rounded-xl"
                />
              </article>
            </div>
          </div>
        </section>

        {/* App Screenshots Showcase */}
        <ScreenshotsShowcase
          lang={lang}
          kicker={t.screenshots.kicker}
          heading={t.screenshots.heading}
          subheading={t.screenshots.subheading}
          hint={t.screenshots.hint}
          closePreviewLabel={t.screenshots.closePreview}
        />

        {/* How to Install Section */}
        <section
          id="install"
          className="bg-[#F5EFE6] dark:bg-[#241D19] border-y border-[#DDD1C0]/80 dark:border-[#3D322B] scroll-mt-16 transition-colors duration-200"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
            <div className="flex flex-col gap-2.5 max-w-2xl mb-10 sm:mb-12">
              <span className="text-xs font-medium text-[#755846] dark:text-[#C5B29E]">
                {t.install.kicker}
              </span>
              <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-bold leading-snug text-[#4A3525] dark:text-[#F3ECE3]">
                {t.install.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
              {/* Android */}
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#755846] dark:text-[#B9AA9B]">
                    {t.install.androidLabel}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#4A3525] dark:text-[#F3ECE3]">
                    {t.install.androidTitle}
                  </h3>
                </div>

                <ol className="flex flex-col divide-y divide-[#DDD1C0] dark:divide-[#3D322B]">
                  {t.install.androidSteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3.5 py-3.5 first:pt-0">
                      <span className="font-mono text-xs text-[#755846] dark:text-[#B9AA9B] tabular-nums pt-1 shrink-0">
                        0{index + 1}
                      </span>
                      <p className="text-[15px] leading-relaxed text-[#5C4033] dark:text-[#C9BBB0]">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleAndroidDownload}
                    className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#4A3525] hover:bg-[#5C4033] dark:bg-[#E8DFD5] dark:hover:bg-[#FAF6F0] text-[#FAF6F0] dark:text-[#1E1916] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {t.install.androidBtn} {config.version}
                    </span>
                  </button>
                </div>
              </div>

              {/* iOS */}
              <div className="flex flex-col gap-5 md:border-s md:border-[#DDD1C0] dark:md:border-[#3D322B] md:ps-12">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#755846] dark:text-[#B9AA9B]">
                    {t.install.iosLabel}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#4A3525] dark:text-[#F3ECE3]">
                    {t.install.iosTitle}
                  </h3>
                </div>

                <ol className="flex flex-col divide-y divide-[#DDD1C0] dark:divide-[#3D322B]">
                  {t.install.iosSteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3.5 py-3.5 first:pt-0">
                      <span className="font-mono text-xs text-[#755846] dark:text-[#B9AA9B] tabular-nums pt-1 shrink-0">
                        0{index + 1}
                      </span>
                      <p className="text-[15px] leading-relaxed text-[#5C4033] dark:text-[#C9BBB0]">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setIosModalOpen(true)}
                    className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#EDE4D7] hover:bg-[#E3D7C6] dark:bg-[#2E2520] dark:hover:bg-[#3A2F28] text-[#4A3525] dark:text-[#E8DFD5] border border-transparent dark:border-[#3D322B] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.install.iosBtn}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#DDD1C0] dark:border-[#3D322B] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5C4033] dark:text-[#C9BBB0]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 tabular-nums">
                <span className="font-medium text-[#4A3525] dark:text-[#F3ECE3]">
                  {t.install.latestRelease} {config.version}
                </span>
                <span aria-hidden="true">·</span>
                <span>{config.releaseDate}</span>
              </div>
              {config.releaseNoteAr && (
                <p className="text-[#755846] dark:text-[#B9AA9B] max-w-[55ch]">
                  {config.releaseNoteAr}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Bottom Call-to-Action Card (Set 2 of 2 exact download buttons right above Footer) */}
        <section
          id="download"
          className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 scroll-mt-16"
        >
          <div
            id="about"
            className="rounded-3xl bg-[#4A3525] dark:bg-[#2A211C] text-[#FAF6F0] dark:text-[#F3ECE3] p-8 sm:p-12 lg:p-14 shadow-warm-lg border border-transparent dark:border-[#4A3C33] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 scroll-mt-24"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <ResilientImage
                src={MASCOT_BADGE_IMAGE}
                alt={t.cta.emblemAlt}
                loading="lazy"
                wrapperClassName="w-24 h-16 sm:w-28 sm:h-20 rounded-2xl shrink-0 bg-[#FAF6F0] p-1.5 ring-1 ring-[#FAF6F0]/20 flex items-center justify-center"
                className="w-full h-full object-contain rounded-xl"
              />
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-[#FAF6F0] [text-wrap:balance]">
                  {t.cta.heading}
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#EDE4D7] dark:text-[#C9BBB0] max-w-[48ch]">
                  {t.cta.subheading}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:flex items-center gap-3 w-full lg:w-auto shrink-0">
              <button
                type="button"
                onClick={handleAndroidDownload}
                className="min-h-[50px] px-6 py-3 rounded-2xl bg-[#FAF6F0] hover:bg-[#EDE4D7] text-[#4A3525] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.cta.androidBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => setIosModalOpen(true)}
                className="min-h-[50px] px-6 py-3 rounded-2xl bg-[#5C4033] hover:bg-[#6A4B3C] dark:bg-[#382D26] dark:hover:bg-[#463830] text-[#FAF6F0] border border-[#FAF6F0]/20 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.cta.iosBtn}</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer (Developer Panel hidden from public UI) */}
      <footer className="border-t border-[#DDD1C0]/80 dark:border-[#3D322B] bg-[#FAF6F0] dark:bg-[#1E1916] transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#755846] dark:text-[#B9AA9B]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-display font-bold text-[#4A3525] dark:text-[#F3ECE3]">
              {t.brand}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-xs">{t.footer.tagline}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <a
              href="#features"
              className="hover:text-[#4A3525] dark:hover:text-[#FAF6F0] transition-colors whitespace-nowrap shrink-0"
            >
              {t.footer.features}
            </a>
            <a
              href="#screenshots"
              className="hover:text-[#4A3525] dark:hover:text-[#FAF6F0] transition-colors whitespace-nowrap shrink-0"
            >
              {t.footer.screenshots}
            </a>
            <a
              href="#install"
              className="hover:text-[#4A3525] dark:hover:text-[#FAF6F0] transition-colors whitespace-nowrap shrink-0"
            >
              {t.footer.install}
            </a>
            <a
              href={TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#4A3525] dark:text-[#E8DFD5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              <TelegramMark className="h-3.5 w-3.5 shrink-0" />
              <span>{t.footer.telegram}</span>
            </a>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span
              onClick={handleSecretCopyrightTap}
              className="tabular-nums select-none"
            >
              © 2026 nearfa
            </span>
          </div>
        </div>
      </footer>

      {/* Non-blocking Toast Feedback */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2.5rem)] max-w-md rounded-2xl bg-[#342519] dark:bg-[#E8DFD5] text-[#FAF6F0] dark:text-[#1E1916] px-4 py-3.5 shadow-warm-lg flex items-start gap-3"
        >
          {notice.tone === 'success' ? (
            <CheckCircle2
              className="h-5 w-5 text-[#EDE4D7] dark:text-[#4A3525] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          ) : (
            <Info
              className="h-5 w-5 text-[#EDE4D7] dark:text-[#4A3525] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          )}
          <p className="text-xs sm:text-sm leading-relaxed flex-1">{notice.message}</p>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label={t.notices.closeToast}
            className="text-[#EDE4D7] dark:text-[#4A3525] hover:opacity-80 p-0.5 shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* iOS PWA Instructions Modal */}
      <IosInstallModal
        isOpen={iosModalOpen}
        onClose={() => setIosModalOpen(false)}
        iosPwaUrl={config.iosPwaUrl}
        version={config.version}
        lang={lang}
      />

      {/* Hidden Developer Admin Modal (Restricted to 3 authorized Google emails) */}
      <DeveloperAdminModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        config={config}
        lang={lang}
        onConfigPublished={handleConfigPublished}
      />
    </div>
  );
}
