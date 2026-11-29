import Link from "next/link";
import { ArrowRight, Calendar, Check, MessageCircle, RotateCcw, Sparkles } from "lucide-react";
import { formatUSD, getPacote, siteConfig, whatsappLink } from "@/config/site";
import type { Recomendacao } from "@/lib/diagnostico/recomendar";
import { Button, ButtonLink } from "@/components/ui/Button";

export function Resultado({
  recomendacao,
  nome,
  onRefazer,
}: {
  recomendacao: Recomendacao;
  nome: string;
  onRefazer: () => void;
}) {
  const pacote = getPacote(recomendacao.pacote);
  const primeiroNome = nome.trim().split(/\s+/)[0];
  return (
    <div className="mx-auto max-w-3xl animate-[fadeIn_.4s_ease]">
      <p className="eyebrow mb-4 flex items-center gap-2">
        <Sparkles size={15} /> Seu resultado
      </p>
      <h2 className="font-display text-3xl font-bold leading-tight text-white md:text-5xl">
        {primeiroNome}, o pacote indicado para você é o <span className="text-gradient-brand">{pacote.nome}</span>.
      </h2>
      <p className="mt-5 text-lg leading-relaxed text-muted">{recomendacao.motivo}</p>

      <div className="mt-10 rounded-3xl border border-brand/50 bg-navy-800/80 p-7 md:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-2xl font-bold text-white">{pacote.nome}</p>
            <p className="text-muted">{pacote.resumo}</p>
          </div>
          <p className="text-right">
            <span className="block text-xs text-muted">a partir de</span>
            <span className="font-display text-3xl font-bold text-white">{formatUSD(pacote.precoDesde)}</span>
          </p>
        </div>
        <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          {pacote.inclui.map((i) => (
            <li key={i} className="flex gap-2.5 text-ink/90">
              <Check size={17} className="mt-0.5 shrink-0 text-brand" /> {i}
            </li>
          ))}
        </ul>
        {pacote.observacao && <p className="mt-6 text-xs leading-relaxed text-muted">* {pacote.observacao}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={siteConfig.contato.agendaUrl} externo>
            <Calendar size={18} /> Agendar conversa
          </ButtonLink>
          <ButtonLink
            href={whatsappLink(`Olá! Fiz o diagnóstico no site e o pacote indicado foi o ${pacote.nome}. Quero saber mais.`)}
            externo
            variante="secundario"
          >
            <MessageCircle size={18} /> Falar no WhatsApp
          </ButtonLink>
        </div>
      </div>

      {recomendacao.sugerirConcierge && (
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-navy-700 bg-navy-900/70 p-6 sm:flex-row sm:items-center">
          <div className="flex-1">
            <p className="font-semibold text-white">Você também marcou interesse no Concierge de chegada</p>
            <p className="mt-1 text-sm text-muted">
              Moradia, saúde, celular e banco, contratados à parte, a partir de {formatUSD(siteConfig.concierge.precoDesde)} por serviço.
            </p>
          </div>
          <ButtonLink href="/concierge" variante="secundario">
            Ver concierge <ArrowRight size={16} />
          </ButtonLink>
        </div>
      )}

      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-navy-700 bg-navy-800/50 p-6 sm:flex-row sm:items-center">
        <div className="flex-1">
          <p className="font-semibold text-white">Quer explorar outros cenários?</p>
          <p className="mt-1 text-sm text-muted">Refaça o diagnóstico com outras respostas. Seus dados de contato ficam salvos.</p>
        </div>
        <Button type="button" variante="secundario" onClick={onRefazer}>
          <RotateCcw size={16} /> Refazer diagnóstico
        </Button>
      </div>

      <p className="mt-8 text-sm text-muted">
        Recebemos suas respostas e um especialista vai falar com você em breve. Quer comparar todos os pacotes?{" "}
        <Link href="/pacotes" className="text-brand hover:underline">
          Ver pacotes
        </Link>
      </p>
    </div>
  );
}
