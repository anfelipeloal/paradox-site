import { type ReactNode, useId } from "react";

export function InfoSection({ title, children }: { title: string; children: ReactNode }) {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId} className="mt-6">
      <h2 id={titleId} className="mb-3 font-mono text-sm font-bold">
        {title}
      </h2>
      {children}
    </section>
  );
}
