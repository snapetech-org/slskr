import React, { useCallback, useSyncExternalStore } from 'react';
import localeUrl0 from './locales/ui-labels.es.json?url';
import localeUrl1 from './locales/ui-labels.zh-Hans.json?url';
import localeUrl2 from './locales/ui-labels.hi.json?url';
import localeUrl3 from './locales/ui-labels.de.json?url';
import localeUrl4 from './locales/ui-labels.ja.json?url';
import localeUrl5 from './locales/ui-labels.fr.json?url';
import localeUrl6 from './locales/ui-labels.pt-BR.json?url';
import localeUrl7 from './locales/ui-labels.ar.json?url';
import localeUrl8 from './locales/ui-labels.ko.json?url';
import localeUrl9 from './locales/ui-labels.zh-Hant.json?url';
import localeUrl10 from './locales/ui-labels.vi.json?url';
import localeUrl11 from './locales/ui-labels.id.json?url';
import localeUrl12 from './locales/ui-labels.it.json?url';
import localeUrl13 from './locales/ui-labels.nl.json?url';
import localeUrl14 from './locales/ui-labels.pl.json?url';
import localeUrl15 from './locales/ui-labels.pt-PT.json?url';
import localeUrl16 from './locales/ui-labels.ru.json?url';
import localeUrl17 from './locales/ui-labels.uk.json?url';
import localeUrl18 from './locales/ui-labels.tr.json?url';
import localeUrl19 from './locales/ui-labels.cs.json?url';
import localeUrl20 from './locales/ui-labels.hu.json?url';
import localeUrl21 from './locales/ui-labels.sv.json?url';
import localeUrl22 from './locales/ui-labels.da.json?url';
import localeUrl23 from './locales/ui-labels.nb.json?url';
import localeUrl24 from './locales/ui-labels.bg.json?url';
import localeUrl25 from './locales/ui-labels.fa.json?url';
import localeUrl26 from './locales/ui-labels.he.json?url';
import localeUrl27 from './locales/ui-labels.th.json?url';
import localeUrl28 from './locales/ui-labels.ms.json?url';
import localeUrl29 from './locales/ui-labels.bn.json?url';
import localeUrl30 from './locales/ui-labels.az.json?url';
import localeUrl31 from './locales/ui-labels.kk.json?url';
import localeUrl32 from './locales/ui-labels.uz.json?url';
import { urlBase } from '../config';

export const INTERFACE_LANGUAGE_OPTIONS = [
  { key: 'en', text: 'English', value: 'en' },
  { key: 'es', text: 'Español — Spanish', value: 'es' },
  { key: 'zh-Hans', text: '简体中文 — Simplified Chinese', value: 'zh-Hans' },
  { key: 'hi', text: 'हिन्दी — Hindi', value: 'hi' },
  { key: 'de', text: 'Deutsch — German', value: 'de' },
  { key: 'ja', text: '日本語 — Japanese', value: 'ja' },
  { key: 'fr', text: 'Français — French', value: 'fr' },
  { key: 'pt-BR', text: 'Português (Brasil) — Brazilian Portuguese', value: 'pt-BR' },
  { key: 'ar', text: 'العربية — Arabic', value: 'ar' },
  { key: 'ko', text: '한국어 — Korean', value: 'ko' },
  { key: 'zh-Hant', text: '繁體中文 — Traditional Chinese', value: 'zh-Hant' },
  { key: 'vi', text: 'Tiếng Việt — Vietnamese', value: 'vi' },
  { key: 'id', text: 'Bahasa Indonesia — Indonesian', value: 'id' },
  { key: 'it', text: 'Italiano — Italian', value: 'it' },
  { key: 'nl', text: 'Nederlands — Dutch', value: 'nl' },
  { key: 'pl', text: 'Polski — Polish', value: 'pl' },
  { key: 'pt-PT', text: 'Português (Portugal) — European Portuguese', value: 'pt-PT' },
  { key: 'ru', text: 'Русский — Russian', value: 'ru' },
  { key: 'uk', text: 'Українська — Ukrainian', value: 'uk' },
  { key: 'tr', text: 'Türkçe — Turkish', value: 'tr' },
  { key: 'cs', text: 'Čeština — Czech', value: 'cs' },
  { key: 'hu', text: 'Magyar — Hungarian', value: 'hu' },
  { key: 'sv', text: 'Svenska — Swedish', value: 'sv' },
  { key: 'da', text: 'Dansk — Danish', value: 'da' },
  { key: 'nb', text: 'Norsk bokmål — Norwegian Bokmål', value: 'nb' },
  { key: 'bg', text: 'Български — Bulgarian', value: 'bg' },
  { key: 'fa', text: 'فارسی — Persian', value: 'fa' },
  { key: 'he', text: 'עברית — Hebrew', value: 'he' },
  { key: 'th', text: 'ไทย — Thai', value: 'th' },
  { key: 'ms', text: 'Bahasa Melayu — Malay', value: 'ms' },
  { key: 'bn', text: 'বাংলা — Bengali', value: 'bn' },
  { key: 'az', text: 'Azərbaycanca — Azerbaijani', value: 'az' },
  { key: 'kk', text: 'Қазақша — Kazakh', value: 'kk' },
  { key: 'uz', text: 'Oʻzbekcha — Uzbek', value: 'uz' },
];

const RTL_LANGUAGES = new Set(['ar', 'fa', 'he']);

/** Writing direction for an interface or regional-format locale. */
export const interfaceLanguageDirection = (language) =>
  RTL_LANGUAGES.has(String(language).split('-')[0]) ? 'rtl' : 'ltr';

const STORAGE_KEY = 'slskr.interface-language';
const supportedLanguages = new Set(INTERFACE_LANGUAGE_OPTIONS.map((option) => option.value));
const localeAssetUrls = {
  es: localeUrl0,
  'zh-Hans': localeUrl1,
  hi: localeUrl2,
  de: localeUrl3,
  ja: localeUrl4,
  fr: localeUrl5,
  'pt-BR': localeUrl6,
  ar: localeUrl7,
  ko: localeUrl8,
  'zh-Hant': localeUrl9,
  vi: localeUrl10,
  id: localeUrl11,
  it: localeUrl12,
  nl: localeUrl13,
  pl: localeUrl14,
  'pt-PT': localeUrl15,
  ru: localeUrl16,
  uk: localeUrl17,
  tr: localeUrl18,
  cs: localeUrl19,
  hu: localeUrl20,
  sv: localeUrl21,
  da: localeUrl22,
  nb: localeUrl23,
  bg: localeUrl24,
  fa: localeUrl25,
  he: localeUrl26,
  th: localeUrl27,
  ms: localeUrl28,
  bn: localeUrl29,
  az: localeUrl30,
  kk: localeUrl31,
  uz: localeUrl32,
};
const listeners = new Set();
const localeCatalogs = new Map();
const pendingCatalogs = new Map();
let catalogRevision = 0;
let activeLanguage;
let languageRequest = 0;

const notify = () => listeners.forEach((listener) => listener());
const translationFor = (source, language) => localeCatalogs.get(language)?.[source];

const replaceInterfaceValues = (translation, parameters = {}) => {
  if (typeof translation !== 'string') return translation;
  return translation.replace(/\{([a-zA-Z][a-zA-Z0-9_]*)\}/g, (placeholder, name) => {
    const value = parameters?.[name];
    return typeof value === 'string' || typeof value === 'number'
      ? String(value)
      : placeholder;
  });
};

const formatInterfaceTextForLanguage = (source, parameters = {}, language = activeLanguage) => {
  if (typeof source !== 'string') return source;
  const localized = translationFor(source, language);
  const category = typeof parameters?.count === 'number'
    ? new Intl.PluralRules(language).select(parameters.count)
    : 'other';
  const translated = typeof localized === 'string' ? localized : localized?.[category] || localized?.other || source;
  return replaceInterfaceValues(translated, parameters);
};

const formatInterfaceText = (source, parameters = {}) =>
  formatInterfaceTextForLanguage(source, parameters, activeLanguage);

export const interfaceText = (source, parameters = {}) =>
  formatInterfaceText(source, parameters);

const pluralCategory = (count, language) => new Intl.PluralRules(language).select(Number(count));

export const interfacePluralSource = (singularSource, pluralSource, count) => {
  return interfacePluralSourceForLanguage(singularSource, pluralSource, count, activeLanguage);
};

const interfacePluralSourceForLanguage = (singularSource, pluralSource, count, language) => {
  const localizedPlural = translationFor(pluralSource, language);
  if (localizedPlural && typeof localizedPlural === 'object') {
    return pluralSource;
  }
  return Number(count) === 1 ? singularSource : pluralSource;
};

export const interfaceTextPlural = (singularSource, pluralSource, count, parameters = {}) => {
  return interfaceTextPluralForLanguage(singularSource, pluralSource, count, parameters, activeLanguage);
};

const interfaceTextPluralForLanguage = (singularSource, pluralSource, count, parameters, language) => {
  const localizedPlural = translationFor(pluralSource, language);
  if (localizedPlural && typeof localizedPlural === 'object') {
    const category = pluralCategory(count, language);
    const translated = localizedPlural[category] || localizedPlural.other || pluralSource;
    return replaceInterfaceValues(translated, { count, ...parameters });
  }

  const source = Number(count) === 1 ? singularSource : pluralSource;
  return formatInterfaceTextForLanguage(source, { count, ...parameters }, language);
};

export const interfaceTextAttributes = (source, parameters = {}) => {
  const translated = translationFor(source, activeLanguage);
  const hasTranslation = Boolean(translated && translated !== source);
  const text = formatInterfaceText(source, parameters);
  const unresolved = typeof text === 'string' && /\{[a-zA-Z][a-zA-Z0-9_]*\}/.test(text);
  const props = {
    dir: hasTranslation ? interfaceLanguageDirection(activeLanguage) : 'ltr',
    lang: hasTranslation ? activeLanguage : 'en',
  };
  if (!unresolved) {
    props['aria-label'] = text;
    props.title = text;
  }
  return props;
};

export const interfaceTextProps = (source, parameters = {}) => {
  const props = interfaceTextAttributes(source, parameters);
  if (parameters && Object.keys(parameters).length > 0) props.parameters = parameters;
  return props;
};

export const getInterfaceLanguageIndex = (language) => {
  const index = INTERFACE_LANGUAGE_OPTIONS.slice(1).findIndex((option) => option.value === language);
  return index < 0 ? undefined : index;
};

const browserLanguage = () => {
  if (typeof navigator === 'undefined') return 'en';
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const candidate of candidates) {
    const normalized = candidate.toLowerCase();
    const subtags = normalized.split(/[-_]/);
    const base = subtags[0];
    if (base === 'zh') {
      const script = /^[a-z]{4}$/.test(subtags[1] || '') ? subtags[1] : '';
      if (script === 'hans') return 'zh-Hans';
      if (script === 'hant') return 'zh-Hant';
      const region = script ? subtags[2] : subtags[1];
      return /^(?:tw|hk|mo)$/.test(region || '') ? 'zh-Hant' : 'zh-Hans';
    }
    if (base === 'pt') return /^pt[-_]pt\b/.test(normalized) ? 'pt-PT' : 'pt-BR';
    if (base === 'no' || base === 'nn') return 'nb';
    if (base === 'iw') return 'he';
    if (supportedLanguages.has(base)) return base;
  }
  return 'en';
};

const readLanguage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return supportedLanguages.has(stored) ? stored : browserLanguage();
  } catch {
    return browserLanguage();
  }
};

const applyDocumentLanguage = () => {
  if (typeof document === 'undefined') return;
  // Most screens remain English. Translated navigation, preference, and
  // transfer labels carry their own language and direction metadata.
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
};

const resolveLocaleUrl = (assetUrl) => {
  if (assetUrl.startsWith('/')) return assetUrl;
  if (typeof window === 'undefined') return assetUrl;
  const basePath = String(urlBase || '') + '/';
  return new URL(assetUrl, window.location.origin + basePath).toString();
};

const loadCatalog = (language) => {
  if (localeCatalogs.has(language)) return Promise.resolve(localeCatalogs.get(language));
  if (pendingCatalogs.has(language)) return pendingCatalogs.get(language);
  const assetUrl = localeAssetUrls[language];
  if (!assetUrl) return Promise.resolve(null);

  const request = (async () => {
    try {
      const response = await fetch(resolveLocaleUrl(assetUrl), { credentials: 'same-origin' });
      if (!response.ok) throw new Error('Locale catalog request failed: ' + response.status);
      const catalog = await response.json();
      if (!catalog || typeof catalog !== 'object' || Array.isArray(catalog)) {
        throw new Error('Locale catalog response must be an object');
      }
      localeCatalogs.set(language, catalog);
      return catalog;
    } finally {
      pendingCatalogs.delete(language);
    }
  })();
  pendingCatalogs.set(language, request);
  return request;
};

const loadSelectedCatalog = (language) => {
  const request = ++languageRequest;
  if (language === 'en') return Promise.resolve();
  return loadCatalog(language).then(
    () => {
      if (request === languageRequest && activeLanguage === language) {
        catalogRevision += 1;
        notify();
      }
    },
    () => {
      if (request === languageRequest && activeLanguage === language) {
        catalogRevision += 1;
        notify();
      }
    },
  );
};

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const snapshot = () => String(activeLanguage) + ':' + catalogRevision;

activeLanguage = readLanguage();

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    activeLanguage = readLanguage();
    applyDocumentLanguage();
    notify();
    void loadSelectedCatalog(activeLanguage);
  });
}

export const applyInitialInterfaceLanguage = () => {
  activeLanguage = readLanguage();
  applyDocumentLanguage();
  notify();
  return loadSelectedCatalog(activeLanguage);
};

export const setInterfaceLanguage = (language) => {
  if (!supportedLanguages.has(language)) return Promise.resolve();
  activeLanguage = language;
  try { localStorage.setItem(STORAGE_KEY, language); } catch { /* Keep this tab usable without browser storage. */ }
  applyDocumentLanguage();
  notify();
  return loadSelectedCatalog(language);
};

export const resetInterfaceLanguage = () => {
  let removed = true;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    removed = false;
  }
  activeLanguage = browserLanguage();
  applyDocumentLanguage();
  notify();
  void loadSelectedCatalog(activeLanguage);
  return removed;
};

export const useInterfaceLanguage = () => {
  const state = useSyncExternalStore(subscribe, snapshot, () => 'en:0');
  const [language, revision] = state.split(':');
  const t = useCallback(
    (source, parameters = {}) => formatInterfaceTextForLanguage(source, parameters, language),
    [language, revision],
  );
  const tp = useCallback(
    (singularSource, pluralSource, count, parameters = {}) =>
      interfaceTextPluralForLanguage(singularSource, pluralSource, count, parameters, language),
    [language, revision],
  );
  const pluralSource = useCallback(
    (singularSource, pluralText, count) =>
      interfacePluralSourceForLanguage(singularSource, pluralText, count, language),
    [language, revision],
  );
  const languageFor = useCallback(
    (source) => {
      const translated = translationFor(source, language);
      return translated && translated !== source ? language : 'en';
    },
    [language, revision],
  );
  const directionFor = useCallback((source) => interfaceLanguageDirection(languageFor(source)), [languageFor]);
  return { language, setLanguage: setInterfaceLanguage, t, tp, pluralSource, languageFor, directionFor };
};
