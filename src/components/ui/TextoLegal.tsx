import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";

export function TextoLegal({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="px-5 pb-24 pt-36 sm:px-8 md:pt-44">
      <article className="mx-auto max-w-3xl">
        <div className="mb-10 flex gap-3 rounded-xl border border-brand/40 bg-brand/10 p-4 text-sm text-ink">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-brand" />
          Texto provisório, sujeito a revisão jurídica antes da publicação.
        </div>
        <h1 className="font-display text-4xl font-bold text-white">{titulo}</h1>
        <div className="mt-8 space-y-5 leading-relaxed text-muted [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_li]:ml-5 [&_li]:list-disc">
          {children}
        </div>
      </article>
    </section>
  );
}
