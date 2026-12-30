import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { ui } from "@/content/ui";
import { defaultLocale, type Locale, localeInfo, localePath, locales, type Text, translate, type Translated } from "./config";

/** Locale of the current page, for Server Components. */
export async function getI18n() {
  const value = await lang();
  const locale = locales.find((item) => item === value);
  if (!locale) notFound();

  return {
    locale,
    t: (text: Text) => translate(text, locale),
    /** Path of the site in the current language. */
    href: (path: string) => localePath(path, locale),
    /** Takes "YYYY-MM" dates. Without an end, the period is still open. */
    formatPeriod: (start: string, end?: string) =>
      `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : translate(ui.present, locale)}`,
  };
}

function formatMonth(month: string, locale: Locale) {
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString(localeInfo[locale].tag, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

type PageMetadata = { path: string; title?: Translated; description?: Translated };

/** Metadata of a page, with its canonical link and the links to the other languages. */
export async function getPageMetadata({ path, title, description }: PageMetadata): Promise<Metadata> {
  const { t, href } = await getI18n();

  return {
    ...(title && { title: t(title) }),
    ...(description && { description: t(description) }),
    alternates: { canonical: href(path), languages: getAlternates(path) },
  };
}

function getAlternates(path: string) {
  return {
    ...Object.fromEntries(locales.map((locale) => [localeInfo[locale].tag, localePath(path, locale)])),
    "x-default": localePath(path, defaultLocale),
  };
}
