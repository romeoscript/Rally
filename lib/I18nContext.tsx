'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  ReactNode,
} from 'react';
// Removed: useRouter, usePathname, useSearchParams
import { contestTranslations } from './contest-translations';
import { contestSubmissionTranslations } from './contest-submission-translations';

type Language = 'en' | 'fr';

interface I18nContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: typeof contestTranslations.en;
  tSubmission: typeof contestSubmissionTranslations.en;
  isLoading: boolean;
  error: string | null;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

// ---------------- helpers ----------------

const STORAGE_KEYS = ['language', 'contest-language'] as const;

const norm = (l: string | null | undefined): Language => {
  const v = (l || 'en').toLowerCase();
  if (v.startsWith('fr')) return 'fr';
  if (v === 'us' || v === 'en-us' || v.startsWith('en')) return 'en';
  return 'en';
};

const safeMerge = (a: any, b: any) => {
  if (!a && !b) return {};
  if (!a) return { ...b };
  if (!b) return { ...a };
  return { ...a, ...b };
};

const createSafeTranslations = (base: any, override: any) => {
  const merged = safeMerge(base, override);
  return {
    ...merged,
    meta: safeMerge(base?.meta, override?.meta),
    hero: safeMerge(base?.hero, override?.hero),
    how: safeMerge(base?.how, override?.how),
    rules: safeMerge(base?.rules, override?.rules),
    timeline: safeMerge(base?.timeline, override?.timeline),
    prizes: safeMerge(base?.prizes, override?.prizes),
    faq: safeMerge(base?.faq, override?.faq),
    share: safeMerge(base?.share, override?.share),
  };
};

const FALLBACK_T: typeof contestTranslations.en = {
  meta: { title: 'Contest', description: 'Storytelling Contest' },
  hero: {
    title: 'Contest',
    badge: 'Contest',
    subtitle1: 'Share your story',
    subtitle2: 'Win amazing prizes',
    subtitle3: 'Join the community',
    ctaSignIn: 'Sign In',
    ctaRules: 'Rules',
    imageAlt: 'Contest',
    statusTimeLeft: 'Days Left',
    highlights: {
      cashPrizes: '$1000 Prize Pool',
      wordCount: '500-2000 words',
      worldwide: 'Worldwide',
    },
    socialProof: {
      participants: '100+ participants',
      followTwitter: 'Follow @rallybt',
      joinTelegram: 'Join Telegram',
    },
  },
  how: { title: 'How It Works', subtitle: 'Simple process', steps: [], links: {} as any } as any,
  rules: { title: 'Contest Rules', bullets: [], ageGeo: '' } as any,
  timeline: { title: 'Timeline', rows: [] } as any,
  prizes: { title: 'Prizes', tiers: [], criteriaTitle: 'Judging Criteria', criteria: [] } as any,
  faq: { title: 'Frequently Asked Questions', items: [] } as any,
  share: { title: 'Share the Contest', subtitle: 'Spread the word' } as any,
  ctaSignIn: 'Sign In',
} as any;

const FALLBACK_SUBMISSION: typeof contestSubmissionTranslations.en =
  (contestSubmissionTranslations?.en as any) || ({} as any);

// Read initial language from URL or storage or browser
const detectInitialLanguage = (): Language => {
  try {
    const urlLang =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search).get('lang')
        : null;

    if (urlLang) return norm(urlLang);

    if (typeof window !== 'undefined') {
      for (const key of STORAGE_KEYS) {
        const v = window.localStorage.getItem(key);
        if (v) return norm(v);
      }
    }

    const nav = (typeof navigator !== 'undefined' && navigator.language) || 'en';
    return norm(nav);
  } catch {
    return 'en';
  }
};

// ---------------- provider ----------------

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(detectInitialLanguage);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Hydrate from storage once on mount and subscribe to cross-tab/global changes
  useEffect(() => {
    try {
      // final check in case global switcher wrote after SSR
      for (const key of STORAGE_KEYS) {
        const v =
          typeof window !== 'undefined'
            ? (window.localStorage.getItem(key) as string | null)
            : null;
        if (v) {
          setLanguage(norm(v));
          break;
        }
      }

      // listen to storage changes from other contexts
      const onStorage = (e: StorageEvent) => {
        if (!e.key) return;
        if (STORAGE_KEYS.includes(e.key as any) && e.newValue) {
          setLanguage(norm(e.newValue));
        }
      };
      window.addEventListener('storage', onStorage);

      setError(null);
      setIsLoading(false);
      return () => window.removeEventListener('storage', onStorage);
    } catch (err) {
      setError('Failed to load language preference');
      setIsLoading(false);
    }
  }, []);

  const handleLanguageChange = (newLang: Language) => {
    try {
      setLanguage(newLang);
      if (typeof window !== 'undefined') {
        // write to BOTH keys so global and contest stay in sync
        for (const key of STORAGE_KEYS) {
          window.localStorage.setItem(key, newLang);
        }
      }
      setError(null);

      // Removed URL param update and router push
      // If you want a hard refresh, uncomment the line below
      // window.location.reload();

    } catch {
      setError('Failed to save language preference');
    }
  };

  const { mergedT, mergedSubmission } = useMemo(() => {
    const cur = contestTranslations?.[language];
    const base = contestTranslations?.en;
    const t =
      base ? (createSafeTranslations(base, cur) as typeof contestTranslations.en) : FALLBACK_T;

    const sub =
      contestSubmissionTranslations?.[language] ||
      contestSubmissionTranslations?.en ||
      FALLBACK_SUBMISSION;

    if (process.env.NODE_ENV !== 'production' && language === 'fr' && !contestTranslations?.fr) {
      // eslint-disable-next-line no-console
      console.warn(
        '[contest i18n] Missing fr translations. Available keys:',
        Object.keys(contestTranslations || {})
      );
    }

    return { mergedT: t, mergedSubmission: sub };
  }, [language]);

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage: handleLanguageChange,
        t: mergedT,
        tSubmission: mergedSubmission,
        isLoading,
        error,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
};

// ---------------- hooks ----------------

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
};

export const useTranslation = () => {
  const { t, tSubmission, isLoading, error } = useI18n();

  const safeT = (key: keyof typeof t | string) => {
    if (isLoading || error) return '';
    // @ts-expect-error index access
    return t?.[key] ?? '';
  };

  const safeTSubmission = (key: keyof typeof tSubmission | string) => {
    if (isLoading || error) return '';
    // @ts-expect-error index access
    return tSubmission?.[key] ?? '';
  };

  return { t: safeT, tSubmission: safeTSubmission, isLoading, error };
};

// ---------------- UI ----------------

interface LanguageSwitcherProps {
  className?: string;
  showFlags?: boolean;
  autoRedirect?: boolean; // kept for loading UX only
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className = '',
  showFlags = true,
  autoRedirect = true,
}) => {
  const { language, setLanguage, error, isLoading } = useI18n();
  const [isChanging, setIsChanging] = useState(false);

  const handleLanguageChange = async (newLang: Language) => {
    if (autoRedirect) {
      setIsChanging(true);
      setTimeout(() => {
        setLanguage(newLang);
      }, 150);
    } else {
      setLanguage(newLang);
    }
  };

  if (isLoading || isChanging) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <div className="animate-pulse bg-gray-700 h-8 w-16 rounded" />
        <div className="animate-pulse bg-gray-700 h-8 w-16 rounded" />
      </div>
    );
  }

  if (error) {
    return <div className={`text-red-400 text-sm ${className}`}>Language error</div>;
  }

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <button
        onClick={() => handleLanguageChange('en')}
        disabled={isChanging}
        className={`px-3 py-2 rounded-lg transition-all duration-300 text-sm font-medium disabled:opacity-50 ${
          language === 'en'
            ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg'
            : 'text-gray-400 hover:text-white hover:bg-white/10'
        }`}
      >
        {showFlags && '🇺🇸'} EN
      </button>
      <button
        onClick={() => handleLanguageChange('fr')}
        disabled={isChanging}
        className={`px-3 py-2 rounded-lg transition-all duration-300 text-sm font-medium disabled:opacity-50 ${
          language === 'fr'
            ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg'
            : 'text-gray-400 hover:text-white hover:bg-white/10'
        }`}
      >
        {showFlags && '🇫🇷'} FR
      </button>
    </div>
  );
};
