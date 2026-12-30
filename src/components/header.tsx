import { ui } from "@/content/ui";
import { getI18n } from "@/i18n/server";
import { NavLinks } from "./nav-links";

export async function Header() {
  const { locale, t } = await getI18n();

  return (
    <header className="sticky top-0 z-10 flex justify-center px-2 pt-4 sm:pt-6">
      <nav
        aria-label={t(ui.mainNavigation)}
        className="rounded-2xl border border-line bg-page/80 p-1 shadow-xl shadow-black/40 backdrop-blur-lg"
      >
        <NavLinks locale={locale} />
      </nav>
    </header>
  );
}
