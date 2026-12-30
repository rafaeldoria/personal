import Link from "next/link";
import type { Translated } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { ArrowIcon } from "./icons";

type SectionHeadingProps = {
  id: string;
  title: Translated;
  /** `href` has no locale prefix. */
  link?: { label: Translated; href: string };
};

export async function SectionHeading({ id, title, link }: SectionHeadingProps) {
  const { t, href } = await getI18n();

  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h2 id={id} className="text-3xl font-semibold">
        {t(title)}
      </h2>
      {link && (
        <Link
          href={href(link.href)}
          className="group inline-flex items-center gap-2 py-2 text-sm text-muted transition-colors hover:text-ink"
        >
          {t(link.label)}
          <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
