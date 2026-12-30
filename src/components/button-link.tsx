import Link from "next/link";
import type { ReactNode } from "react";
import { ui } from "@/content/ui";
import { getI18n } from "@/i18n/server";

const variants = {
  primary: "border-brand bg-brand text-white shadow-plastic hover:brightness-115",
  secondary: "border-line bg-panel text-ink hover:border-brand-soft/50",
};

type ButtonLinkProps = {
  /** External URL, or a path of the site without the locale prefix. */
  href: string;
  variant?: keyof typeof variants;
  children: ReactNode;
};

export async function ButtonLink({ href, variant = "secondary", children }: ButtonLinkProps) {
  const i18n = await getI18n();
  const className = `inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition ${variants[variant]}`;

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
        <span className="sr-only">{i18n.t(ui.opensInNewTab)}</span>
      </a>
    );
  }

  return (
    <Link href={i18n.href(href)} className={className}>
      {children}
    </Link>
  );
}
