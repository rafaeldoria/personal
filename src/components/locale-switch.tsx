"use client";

import { usePathname } from "next/navigation";
import { ui } from "@/content/ui";
import { type Locale, localeCookie, localeInfo, localePath, locales, stripLocale, translate } from "@/i18n/config";

/** Read by the redirects in next.config.ts. */
function savePreference(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LocaleSwitch({ locale }: { locale: Locale }) {
  const path = stripLocale(usePathname());

  return (
    <nav
      aria-label={translate(ui.language, locale)}
      className="z-20 mt-4 mr-2 self-end rounded-xl border border-line bg-page/80 p-1 backdrop-blur-lg md:fixed md:top-6 md:right-6 md:mt-0 md:mr-0"
    >
      <ul className="flex gap-1">
        {locales.map((option) => (
          <li key={option}>
            {/* A full page load, so a redirect cached for the previous language is not reused. */}
            <a
              href={localePath(path, option)}
              hrefLang={localeInfo[option].tag}
              lang={localeInfo[option].tag}
              aria-current={option === locale ? "true" : undefined}
              onClick={() => savePreference(option)}
              className={`flex min-h-8 min-w-10 items-center justify-center rounded-lg px-2 text-xs font-medium transition-colors ${
                option === locale ? "bg-white/12 text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {localeInfo[option].short}
              <span className="sr-only">, {localeInfo[option].name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
