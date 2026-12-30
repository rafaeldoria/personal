import { links } from "@/content/site";
import { ui } from "@/content/ui";
import { getI18n } from "@/i18n/server";
import { ButtonLink } from "./button-link";
import { GitHubIcon, LinkedInIcon } from "./icons";

export async function Contact() {
  const { t } = await getI18n();

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto mt-28 w-full max-w-5xl px-5 sm:px-8"
    >
      <div className="flex flex-col gap-8 border-y border-line py-14 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="contact-title" className="text-3xl font-semibold">
            {t(ui.contactTitle)}
          </h2>
          <p className="mt-3 text-muted">
            {t(ui.contactBefore)}{" "}
            <a
              href={`mailto:${links.email}`}
              className="text-ink underline decoration-brand-soft/50 underline-offset-4 hover:decoration-brand-soft"
            >
              {links.email}
            </a>{" "}
            {t(ui.contactAfter)}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <ButtonLink href={links.linkedin} variant="primary">
            <LinkedInIcon />
            LinkedIn
          </ButtonLink>
          <ButtonLink href={links.github}>
            <GitHubIcon />
            GitHub
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
