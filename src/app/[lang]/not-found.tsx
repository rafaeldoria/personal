import { ButtonLink } from "@/components/button-link";
import { PageIntro } from "@/components/page-intro";
import { ui } from "@/content/ui";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { t } = await getI18n();

  return (
    <PageIntro title={t(ui.notFoundTitle)}>
      <p>{t(ui.notFoundText)}</p>
      <ButtonLink href="/">{t(ui.backToHome)}</ButtonLink>
    </PageIntro>
  );
}
