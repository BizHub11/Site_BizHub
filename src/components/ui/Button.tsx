import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variante = "primario" | "secundario" | "fantasma";

const estilos: Record<Variante, string> = {
  primario:
    "bg-brand text-white shadow-[0_8px_30px_-8px_rgb(240_122_18/0.6)] hover:bg-brand-light hover:shadow-[0_10px_36px_-6px_rgb(240_122_18/0.7)]",
  secundario: "border border-navy-600 text-ink hover:border-brand hover:text-white bg-navy-800/40",
  fantasma: "text-ink hover:text-brand",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60";

export function ButtonLink({
  href,
  variante = "primario",
  className = "",
  children,
  externo,
}: {
  href: string;
  variante?: Variante;
  className?: string;
  children: ReactNode;
  externo?: boolean;
}) {
  const cls = `${base} ${estilos[variante]} ${className}`;
  if (externo)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Button({
  variante = "primario",
  className = "",
  ...props
}: ComponentProps<"button"> & { variante?: Variante }) {
  return <button className={`${base} ${estilos[variante]} ${className}`} {...props} />;
}
