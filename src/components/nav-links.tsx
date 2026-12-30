"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/content/site";
import { ui } from "@/content/ui";
import { type Locale, localePath, stripLocale, translate } from "@/i18n/config";

const linkClass =
  "flex min-h-10 items-center rounded-xl px-1.5 text-[0.8125rem] transition-colors min-[360px]:px-2.5 sm:px-4 sm:text-sm";

export function NavLinks({ locale }: { locale: Locale }) {
  const pathname = stripLocale(usePathname());

  return (
    <ul className="flex sm:gap-1">
      {navigation.map(({ label, href }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <li key={href}>
            <Link
              href={localePath(href, locale)}
              aria-current={active ? "page" : undefined}
              className={`${linkClass} ${active ? "bg-white/12 text-ink" : "text-muted hover:text-ink"}`}
            >
              {translate(label, locale)}
            </Link>
          </li>
        );
      })}
      <li>
        <a href="#contact" className={`${linkClass} text-muted hover:text-ink`}>
          {translate(ui.contactNav, locale)}
        </a>
      </li>
    </ul>
  );
}
