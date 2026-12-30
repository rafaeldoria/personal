import { PageIntro } from "@/components/page-intro";
import { type SkillContext, skillContexts, skillGroups } from "@/content/skills";
import { ui } from "@/content/ui";
import { getI18n, getPageMetadata } from "@/i18n/server";

export const generateMetadata = () =>
  getPageMetadata({ path: "/skills", title: ui.skillsTitle, description: ui.skillsDescription });

/** Shape and color both change, so the markers do not depend on color alone. */
const markers: Record<SkillContext, string> = {
  professional: "rounded-full bg-brand-soft",
  personal: "rotate-45 bg-accent",
  learning: "rounded-full border-2 border-emerald-300",
};

function Marker({ context }: { context: SkillContext }) {
  return <span aria-hidden className={`inline-block size-2 shrink-0 ${markers[context]}`} />;
}

export default async function SkillsPage() {
  const { t } = await getI18n();

  return (
    <>
      <PageIntro title={t(ui.skillsTitle)}>
        <p>{t(ui.skillsIntro)}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm">
          {Object.entries(skillContexts).map(([context, label]) => (
            <li key={context} className="flex items-center gap-2">
              <Marker context={context as SkillContext} />
              {t(label)}
            </li>
          ))}
        </ul>
      </PageIntro>

      <div className="border-t border-line">
        {skillGroups.map(({ title, description, skills }) => (
          <section key={title.en} className="grid gap-4 border-b border-line py-8 md:grid-cols-[1fr_2.2fr] md:gap-12">
            <div>
              <h2 className="text-xl font-semibold">{t(title)}</h2>
              {description && <p className="mt-2 text-sm leading-relaxed text-muted">{t(description)}</p>}
            </div>
            <ul className="flex flex-wrap gap-2">
              {skills.map(({ name, contexts = [] }) => (
                <li
                  key={t(name)}
                  className="flex items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2 text-sm"
                >
                  {t(name)}
                  {contexts.map((context) => (
                    <Marker key={context} context={context} />
                  ))}
                  {contexts.length > 0 && (
                    <span className="sr-only">
                      ({contexts.map((context) => t(skillContexts[context])).join(", ")})
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
