import type { ReactNode } from "react";

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="enter max-w-3xl pt-16 pb-16 sm:pt-24">
      <h1 className="text-4xl font-semibold sm:text-6xl">{title}</h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">{children}</div>
    </header>
  );
}
