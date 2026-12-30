import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { getI18n } from "@/i18n/server";

export async function Footer() {
  const { t } = await getI18n();

  return (
    <footer className="mx-auto flex w-full max-w-5xl flex-wrap justify-between gap-x-8 gap-y-2 px-5 py-8 text-sm text-faint sm:px-8">
      <p>
        {site.name}, {t(site.location)}
      </p>
      <p>
        {t(ui.designInspiredBy)}{" "}
        <a
          href="https://once-ui.com/products/magic-portfolio"
          target="_blank"
          rel="noreferrer"
          className="text-muted underline decoration-line underline-offset-4 hover:text-ink"
        >
          Magic Portfolio
          <span className="sr-only"> {t(ui.opensInNewTab)}</span>
        </a>
      </p>
    </footer>
  );
}
