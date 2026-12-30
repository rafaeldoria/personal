import { ArchitectureFlow } from "@/components/architecture-flow";
import { ButtonLink } from "@/components/button-link";
import { PageIntro } from "@/components/page-intro";
import { TagList } from "@/components/tag-list";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { getI18n, getPageMetadata } from "@/i18n/server";

export const generateMetadata = () =>
  getPageMetadata({ path: "/projects", title: ui.projectsTitle, description: ui.projectsDescription });

export default async function ProjectsPage() {
  const { t } = await getI18n();

  return (
    <>
      <PageIntro title={t(ui.projectsTitle)}>
        <p>{t(ui.projectsIntro)}</p>
      </PageIntro>

      <div className="space-y-6">
        {projects.map((project) => (
          <article
            key={project.slug}
            id={project.slug}
            aria-labelledby={`${project.slug}-title`}
            className="grid gap-10 rounded-3xl border border-line bg-panel p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14"
          >
            <div>
              <h2 id={`${project.slug}-title`} className="text-3xl font-semibold">
                {project.name}
              </h2>
              <p className="mt-2 text-sm text-brand-soft">{t(project.tagline)}</p>
              <p className="mt-5 leading-relaxed text-muted">{t(project.description)}</p>
              <div className="mt-6">
                <TagList label={`Stack: ${project.name}`} items={project.stack} />
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {project.links.map(({ label, href }, index) => (
                  <ButtonLink key={href} href={href} variant={index === 0 ? "primary" : "secondary"}>
                    {t(label)}
                    <span className="sr-only">{t(ui.linkFor)} {project.name}</span>
                  </ButtonLink>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <section>
                <h3 className="text-lg font-semibold">{t(ui.architecture)}</h3>
                <p className="mt-2 mb-5 leading-relaxed text-muted">{t(project.architecture.summary)}</p>
                <div className="space-y-5">
                  {project.architecture.flows.map((flow) => (
                    <div key={flow.label.en}>
                      {project.architecture.flows.length > 1 && (
                        <p className="mb-2 text-sm text-faint">{t(flow.label)}</p>
                      )}
                      <ArchitectureFlow flow={flow} />
                    </div>
                  ))}
                </div>
              </section>
              <section>
                <h3 className="text-lg font-semibold">{t(ui.mainFeatures)}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-brand-soft/60">
                  {project.features.map((feature) => (
                    <li key={feature.en}>{t(feature)}</li>
                  ))}
                </ul>
              </section>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
