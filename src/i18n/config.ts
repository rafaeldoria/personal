/** The default locale has no prefix in the URL: /about is English, /pt/about is Portuguese. */
export const locales = ["en", "pt"] as const;
export const defaultLocale = "en";
export const localeCookie = "lang";

export type Locale = (typeof locales)[number];

/** Text that needs a version in every language. */
export type Translated = Record<Locale, string>;

/** Names such as "PHP" are the same in every language and can be a plain string. */
export type Text = string | Translated;

export const localeInfo: Record<Locale, { tag: string; openGraph: string; short: string; name: string }> = {
  en: { tag: "en", openGraph: "en_US", short: "EN", name: "English" },
  pt: { tag: "pt-BR", openGraph: "pt_BR", short: "PT", name: "Português" },
};

export function translate(text: Text, locale: Locale) {
  return typeof text === "string" ? text : text[locale];
}

/** Adds the locale prefix to a path of the site: "/about" becomes "/pt/about". */
export function localePath(path: string, locale: Locale) {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Removes the locale prefix. The server sees "/en/about" where the browser shows "/about". */
export function stripLocale(pathname: string) {
  const [, first, ...rest] = pathname.split("/");
  return locales.some((locale) => locale === first) ? `/${rest.join("/")}` : pathname;
}
