import { latestLearning } from "@/content/education";
import { ui } from "@/content/ui";
import { getI18n } from "@/i18n/server";
import { ButtonLink } from "./button-link";

export async function LearningCard() {
  const { t } = await getI18n();
  const { title, institution, date, description, certificateUrl } = latestLearning;

  return (
    <article className="relative overflow-hidden rounded-3xl border border-line bg-linear-to-br from-brand/25 via-panel to-accent/10 p-6 sm:p-10">
      <p className="text-sm text-brand-soft">
        {institution}, {t(date)}
      </p>
      <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">{title}</h3>
      <p className={`mt-4 max-w-2xl leading-relaxed ${description ? "text-muted" : "text-faint italic"}`}>
        {t(description ?? ui.learningPlaceholder)}
      </p>
      {certificateUrl && (
        <div className="mt-6">
          <ButtonLink href={certificateUrl}>{t(ui.viewCertificate)}</ButtonLink>
        </div>
      )}
    </article>
  );
}
