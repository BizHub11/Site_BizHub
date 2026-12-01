import type { ReactNode } from "react";

export function TextoLegal({
  titulo,
  atualizadoEm,
  children,
}: {
  titulo: string;
  atualizadoEm: string;
  children: ReactNode;
}) {
  return (
    <section className="px-5 pb-24 pt-36 sm:px-8 md:pt-44">
      <article className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-white">{titulo}</h1>
        <p className="mt-3 text-sm text-muted">Última atualização: {atualizadoEm}</p>
        <div className="mt-8 space-y-5 leading-relaxed text-muted [&_a]:text-brand [&_a:hover]:underline [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-ink [&_ul]:space-y-2">
          {children}
        </div>
      </article>
    </section>
  );
}
