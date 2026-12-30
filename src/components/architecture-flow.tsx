import { Fragment } from "react";
import type { Project } from "@/content/projects";
import { getI18n } from "@/i18n/server";
import { ArrowIcon } from "./icons";

export async function ArchitectureFlow({ flow }: { flow: Project["architecture"]["flows"][number] }) {
  const { t } = await getI18n();

  return (
    <ol aria-label={t(flow.label)} className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
      {flow.steps.map((step, index) => (
        <Fragment key={t(step.name)}>
          {index > 0 && (
            <li aria-hidden className="flex items-center justify-center text-brand-soft">
              <ArrowIcon className="size-4 rotate-90 sm:rotate-0" />
            </li>
          )}
          <li className="flex-1 rounded-xl border border-line bg-page/60 px-3 py-2.5">
            <span className="block text-sm font-medium">{t(step.name)}</span>
            <span className="block text-xs text-faint">{t(step.detail)}</span>
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
