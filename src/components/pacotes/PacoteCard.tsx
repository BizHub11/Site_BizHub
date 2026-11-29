import { Check } from "lucide-react";
import { formatUSD, type Pacote } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";

export function PacoteCard({ pacote, detalhado = false }: { pacote: Pacote; detalhado?: boolean }) {
  const itens = detalhado ? pacote.inclui : pacote.inclui.slice(0, 4);
  return (
    <article
      className={`relative flex flex-col rounded-2xl p-7 ${
        pacote.destaque
          ? "bg-gradient-to-b from-brand to-brand-dark text-white shadow-[0_20px_60px_-20px_rgb(240_122_18/0.6)]"
          : "border border-navy-700 bg-navy-800/60"
      }`}
    >
      {pacote.destaque && (
        <span className="absolute -top-3 left-7 rounded-full bg-white px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-brand-dark">
          Mais completo
        </span>
      )}
      <h3 className="font-display text-2xl font-bold text-white">{pacote.nome}</h3>
      <p className={`mt-1 text-sm ${pacote.destaque ? "text-white/85" : "text-muted"}`}>{pacote.resumo}</p>
      <p className="mt-6">
        <span className={`text-xs ${pacote.destaque ? "text-white/80" : "text-muted"}`}>a partir de</span>
        <span className="block font-display text-4xl font-bold tracking-tight text-white">
          {formatUSD(pacote.precoDesde)}
        </span>
      </p>
      <p className={`mt-1 text-xs ${pacote.destaque ? "text-white/80" : "text-muted"}`}>Prazo médio: {pacote.prazo}</p>
      <p className={`mt-5 text-sm leading-relaxed ${pacote.destaque ? "text-white/90" : "text-ink/85"}`}>
        {pacote.paraQuem}
      </p>
      <ul className="mt-6 flex-1 space-y-3 text-sm">
        {itens.map((i) => (
          <li key={i} className="flex gap-2.5">
            <Check size={17} className={`mt-0.5 shrink-0 ${pacote.destaque ? "text-white" : "text-brand"}`} />
            <span className={pacote.destaque ? "text-white" : "text-ink/90"}>{i}</span>
          </li>
        ))}
      </ul>
      {pacote.observacao && (
        <p className={`mt-6 border-t pt-4 text-xs leading-relaxed ${pacote.destaque ? "border-white/25 text-white/85" : "border-navy-700 text-muted"}`}>
          * {pacote.observacao}
        </p>
      )}
      <ButtonLink
        href={`/contato?pacote=${pacote.id}`}
        variante={pacote.destaque ? "secundario" : "secundario"}
        className={`mt-8 w-full ${pacote.destaque ? "!border-white/40 !bg-white !text-brand-dark hover:!bg-white/90" : ""}`}
      >
        Quero o {pacote.nome}
      </ButtonLink>
    </article>
  );
}
