import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  titulo,
  subtitulo,
  children,
  className = "",
  centralizado = false,
}: {
  id?: string;
  eyebrow?: string;
  titulo?: ReactNode;
  subtitulo?: ReactNode;
  children?: ReactNode;
  className?: string;
  centralizado?: boolean;
}) {
  return (
    <section id={id} className={`px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {(eyebrow || titulo) && (
          <header className={`mb-12 max-w-3xl ${centralizado ? "mx-auto text-center" : ""}`}>
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            {titulo && (
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-[2.6rem]">
                {titulo}
              </h2>
            )}
            {subtitulo && <p className="mt-4 text-lg leading-relaxed text-muted">{subtitulo}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, titulo, subtitulo }: { eyebrow: string; titulo: ReactNode; subtitulo?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-navy-700/60 px-5 pb-16 pt-36 sm:px-8 md:pb-20 md:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl">
          {titulo}
        </h1>
        {subtitulo && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{subtitulo}</p>}
      </div>
    </section>
  );
}
