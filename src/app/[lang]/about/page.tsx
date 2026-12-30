import { LearningCard } from "@/components/learning-card";
import { PageIntro } from "@/components/page-intro";
import { SectionHeading } from "@/components/section-heading";
import { TagList } from "@/components/tag-list";
import { certifications, education, languages } from "@/content/education";
import { experience } from "@/content/experience";
import { about } from "@/content/site";
import { ui } from "@/content/ui";
import { getI18n, getPageMetadata } from "@/i18n/server";

export const generateMetadata = () =>
  getPageMetadata({ path: "/about", title: ui.aboutTitle, description: ui.aboutDescription });

export default async function AboutPage() {
  const { t, formatPeriod } = await getI18n();

  return (
    <>
      <PageIntro title={t(ui.aboutTitle)}>
        {about.summary.map((paragraph) => (
          <p key={paragraph.en}>{t(paragraph)}</p>
        ))}
      </PageIntro>

      <section aria-labelledby="experience" className="pb-20">
        <SectionHeading id="experience" title={ui.experienceTitle} />
        <ol>
          {experience.map(({ slug, company, summary, roles, technologies }) => (
            <li key={slug} id={slug} className="grid gap-6 border-t border-line py-10 md:grid-cols-[1fr_2.2fr] md:gap-12">
              <div>
                <h3 className="text-2xl font-semibold">{company}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(summary)}</p>
              </div>
              <div className="space-y-8">
                {roles.map((role) => (
                  <div key={role.title.en}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h4 className="font-medium text-brand-soft">{t(role.title)}</h4>
                      <p className="text-sm text-faint">
                        {formatPeriod(role.start, role.end)}
                      </p>
                    </div>
                    <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted marker:text-brand-soft/60">
                      {role.highlights.map((highlight) => (
                        <li key={highlight.en}>{t(highlight)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <TagList label={`${t(ui.technologiesAt)} ${company}`} items={technologies.map(t)} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="learning" className="pb-20">
        <SectionHeading id="learning" title={ui.learningTitle} />
        <LearningCard />
      </section>

      <div className="grid gap-16 md:grid-cols-[2fr_1fr] md:gap-12">
        <section aria-labelledby="education">
          <SectionHeading id="education" title={ui.educationTitle} />
          <ul className="border-t border-line">
            {[...education, ...certifications].map(({ title, institution, period }) => (
              <li
                key={t(title)}
                className="flex flex-col gap-1 border-b border-line py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div>
                  <h3 className="text-lg font-semibold">{t(title)}</h3>
                  <p className="text-sm text-muted">{institution}</p>
                </div>
                <p className="shrink-0 text-sm text-faint">{t(period)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="languages">
          <SectionHeading id="languages" title={ui.languagesTitle} />
          <ul className="border-t border-line">
            {languages.map(({ name, level }) => (
              <li key={name.en} className="border-b border-line py-5">
                <h3 className="text-lg font-semibold">{t(name)}</h3>
                <p className="text-sm text-muted">{t(level)}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
