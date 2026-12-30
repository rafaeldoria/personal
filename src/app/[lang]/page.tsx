import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/rafael-doria.jpg";
import { ArchitectureFlow } from "@/components/architecture-flow";
import { ButtonLink } from "@/components/button-link";
import { ArrowIcon } from "@/components/icons";
import { LearningCard } from "@/components/learning-card";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { home, site } from "@/content/site";
import { ui } from "@/content/ui";
import { getI18n, getPageMetadata } from "@/i18n/server";

export const generateMetadata = () => getPageMetadata({ path: "/" });

export default async function HomePage() {
  const { t, href, formatPeriod } = await getI18n();

  return (
    <>
      <section className="grid items-center gap-12 pt-14 pb-24 sm:pt-20 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <div className="enter">
          <p className="text-brand-soft">
            {t(site.title)}, {t(site.specialty)}
          </p>
          <h1 className="mt-4 text-[2.5rem] leading-[1.08] font-semibold sm:text-6xl">
            {t(home.headline)}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t(home.intro)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/projects" variant="primary">
              {t(ui.seeProjects)}
            </ButtonLink>
            <ButtonLink href="/about">{t(ui.seeAbout)}</ButtonLink>
          </div>
        </div>

        <figure className="enter relative w-full max-w-80 overflow-hidden rounded-3xl border border-line md:max-w-none md:justify-self-end [--enter-delay:120ms]">
          <Image
            src={portrait}
            alt={`${t(ui.portraitOf)} ${site.name}`}
            preload
            sizes="(max-width: 768px) 320px, 384px"
            className="aspect-4/5 w-full object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-0 border-t border-line bg-page/70 px-5 py-4 backdrop-blur-md">
            <span className="block font-display text-lg font-semibold">{site.name}</span>
            <span className="block text-sm text-muted">{t(site.location)}</span>
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="focus" className="py-12">
        <SectionHeading id="focus" title={ui.focusTitle} link={{ label: ui.allSkills, href: "/skills" }} />
        <dl className="border-t border-line">
          {home.focus.map(({ title, text }) => (
            <div key={title.en} className="grid gap-2 border-b border-line py-6 md:grid-cols-[1fr_2fr] md:gap-8">
              <dt className="font-display text-xl font-semibold">{t(title)}</dt>
              <dd className="leading-relaxed text-muted">{t(text)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="career" className="py-12">
        <SectionHeading id="career" title={ui.careerTitle} link={{ label: ui.fullExperience, href: "/about#experience" }} />
        <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {experience.map(({ company, roles }) => (
            <li key={company} className="border-l border-brand-soft/40 pl-4">
              <h3 className="text-lg font-semibold">{company}</h3>
              <p className="text-sm text-muted">
                {roles
                  .map((role) => t(role.title))
                  .reverse()
                  .join(t(ui.roleSeparator))}
              </p>
              <p className="mt-1 text-sm text-faint">
                {formatPeriod(roles[roles.length - 1].start, roles[0].end)}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="projects" className="py-12">
        <SectionHeading id="projects" title={ui.projectsTitle} link={{ label: ui.projectDetails, href: "/projects" }} />
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              href={href(`/projects#${project.slug}`)}
              className={`group flex flex-col rounded-3xl border border-line bg-panel p-6 transition-colors hover:border-brand-soft/50 sm:p-8 ${
                index === 0 ? "bg-linear-to-br from-brand/20 to-panel md:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold">{project.name}</h3>
                  <p className="mt-1 text-sm text-brand-soft">{t(project.tagline)}</p>
                </div>
                <ArrowIcon className="mt-2 size-5 shrink-0 text-muted transition-transform group-hover:translate-x-1" />
              </div>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{t(project.description)}</p>
              {index === 0 && (
                <div className="mt-8">
                  <ArchitectureFlow flow={project.architecture.flows[0]} />
                </div>
              )}
              {index > 0 && (
                <p className="mt-auto pt-6 text-sm text-faint">{project.stack.slice(0, 5).join(", ")}</p>
              )}
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="learning" className="pt-12">
        <SectionHeading id="learning" title={ui.learningTitle} />
        <LearningCard />
      </section>
    </>
  );
}
