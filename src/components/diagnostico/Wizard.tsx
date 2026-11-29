"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { perguntas, primeiraPendente } from "@/lib/diagnostico/perguntas";
import type { Recomendacao, Respostas } from "@/lib/diagnostico/recomendar";
import { validar } from "@/lib/leads/validar";
import { whatsappLink } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Campo, ConsentCheckbox, ErroEnvio } from "@/components/forms/Campos";
import { useLeadSubmit } from "@/components/forms/useLeadSubmit";
import { Resultado } from "./Resultado";

const TOTAL = perguntas.length + 1; // 7 perguntas + contato
type Parcial = Partial<Omit<Respostas, "servicos">> & { servicos: string[] };
export type Contato = { nome: string; empresa: string; email: string; whatsapp: string; consentimento: boolean };

const CONTATO_VAZIO: Contato = { nome: "", empresa: "", email: "", whatsapp: "", consentimento: false };



/** Envolve o Wizard: cada nova rodada remonta tudo do zero, mantendo só os dados de contato. */
export function Diagnostico() {
  const params = useSearchParams();
  const estagioUrl = perguntas[0].opcoes.some((o) => o.valor === params.get("estagio"))
    ? (params.get("estagio") as Respostas["estagio"])
    : undefined;
  const [rodada, setRodada] = useState(0);
  const [contatoSalvo, setContatoSalvo] = useState<Contato>(CONTATO_VAZIO);

  // Um link para /diagnostico (menu, rodapé, CTAs) estando já nesta página não remonta nada.
  // Captura esses cliques e recomeça o diagnóstico.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const url = new URL((link as HTMLAnchorElement).href, window.location.href);
      if (url.origin === window.location.origin && url.pathname === "/diagnostico") {
        setRodada((r) => r + 1);
        window.scrollTo({ top: 0 });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <Wizard
      key={rodada}
      estagioInicial={rodada === 0 ? estagioUrl : undefined}
      contatoInicial={contatoSalvo}
      onRefazer={(c) => {
        setContatoSalvo(c);
        setRodada((r) => r + 1);
        window.scrollTo({ top: 0 });
      }}
    />
  );
}

function Wizard({
  estagioInicial,
  contatoInicial,
  onRefazer,
}: {
  estagioInicial?: Respostas["estagio"];
  contatoInicial: Contato;
  onRefazer: (contato: Contato) => void;
}) {

  const [passo, setPasso] = useState(estagioInicial ? 1 : 0);
  const [respostas, setRespostas] = useState<Parcial>({ estagio: estagioInicial, servicos: [] });
  const [contato, setContato] = useState<Contato>(contatoInicial);
  const [errosLocais, setErrosLocais] = useState<Record<string, string>>({});
  const [resultado, setResultado] = useState<Recomendacao | null>(null);
  const { enviar, status, erros: errosServidor } = useLeadSubmit();

  useEffect(() => {
    if (resultado) window.scrollTo({ top: 0 });
  }, [resultado]);

  if (resultado) return <Resultado recomendacao={resultado} nome={contato.nome} onRefazer={() => onRefazer(contato)} />;

  const pergunta = perguntas[passo];
  const erros = { ...errosServidor, ...errosLocais };

  function escolher(valor: string) {
    if (!pergunta) return;
    if (pergunta.tipo === "multipla") {
      setRespostas((r) => ({
        ...r,
        servicos: r.servicos.includes(valor) ? r.servicos.filter((s) => s !== valor) : [...r.servicos, valor],
      }));
      return;
    }
    setRespostas((r) => ({ ...r, [pergunta.id]: valor }));
    // Avança só a partir do passo em que o clique aconteceu (evita pular perguntas com clique duplo).
    const atual = passo;
    setTimeout(() => setPasso((p) => (p === atual ? Math.min(p + 1, TOTAL - 1) : p)), 180);
  }

  const respondida = pergunta
    ? pergunta.tipo === "multipla"
      ? respostas.servicos.length > 0
      : Boolean(respostas[pergunta.id as keyof Parcial])
    : true;

  async function concluir(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const pendente = primeiraPendente(respostas);
    if (pendente !== null) {
      setPasso(pendente);
      return;
    }
    const site = (e.currentTarget.elements.namedItem("site") as HTMLInputElement | null)?.value;
    const locais: Record<string, string> = {};
    const n = validar.nome(contato.nome);
    const m = validar.email(contato.email);
    const w = validar.whatsapp(contato.whatsapp);
    if (n) locais.nome = n;
    if (m) locais.email = m;
    if (w) locais.whatsapp = w;
    if (!contato.consentimento) locais.consentimento = "É preciso aceitar a política de privacidade";
    setErrosLocais(locais);
    if (Object.keys(locais).length) return;

    const resp = await enviar({ tipo: "diagnostico", ...contato, respostas, ...(site ? { site } : {}) });
    if (resp?.recomendacao) {
      setResultado(resp.recomendacao);
    }
  }

  const atualizar = (campo: keyof Contato) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setContato((c) => ({ ...c, [campo]: e.target.value }));
    setErrosLocais((x) => ({ ...x, [campo]: "" }));
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          <span>
            Pergunta {passo + 1} de {TOTAL}
          </span>
          <span>{Math.round(((passo + 1) / TOTAL) * 100)}%</span>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-navy-700">
          <div
            className="h-1.5 rounded-full bg-gradient-to-r from-brand-light to-brand transition-all duration-500"
            style={{ width: `${((passo + 1) / TOTAL) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-3xl border border-navy-700 bg-navy-800/70 p-6 shadow-2xl shadow-black/30 md:p-10">
        {pergunta ? (
          <div key={pergunta.id} className="animate-[fadeIn_.3s_ease]">
            <h2 className="font-display text-2xl font-bold leading-snug text-white md:text-3xl">{pergunta.titulo}</h2>
            {pergunta.ajuda && <p className="mt-2 text-muted">{pergunta.ajuda}</p>}
            <div className={`mt-8 grid gap-3 ${pergunta.opcoes.length > 4 ? "sm:grid-cols-2" : ""}`}>
              {pergunta.opcoes.map((o) => {
                const marcado =
                  pergunta.tipo === "multipla"
                    ? respostas.servicos.includes(o.valor)
                    : respostas[pergunta.id as keyof Parcial] === o.valor;
                return (
                  <button
                    key={o.valor}
                    type="button"
                    onClick={() => escolher(o.valor)}
                    aria-pressed={marcado}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-4 text-left text-[0.95rem] transition-all ${
                      marcado
                        ? "border-brand bg-brand/15 text-white"
                        : "border-navy-700 bg-navy-900/60 text-ink hover:border-navy-600 hover:bg-navy-900"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                        pergunta.tipo === "multipla" ? "rounded-md" : "rounded-full"
                      } ${marcado ? "border-brand bg-brand" : "border-navy-600"}`}
                    >
                      {marcado && <Check size={13} className="text-white" strokeWidth={3} />}
                    </span>
                    {o.rotulo}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <form id="form-contato" onSubmit={concluir} noValidate className="animate-[fadeIn_.3s_ease] space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-white md:text-3xl">Para onde enviamos o seu resultado?</h2>
              <p className="mt-2 text-muted">Você vê a indicação na hora, e um especialista entra em contato.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Campo id="nome" label="Seu nome" value={contato.nome} onChange={atualizar("nome")} erro={erros.nome} autoComplete="name" />
              <Campo id="empresa" label="Empresa (opcional)" value={contato.empresa} onChange={atualizar("empresa")} autoComplete="organization" />
              <Campo id="email" type="email" label="E-mail" value={contato.email} onChange={atualizar("email")} erro={erros.email} autoComplete="email" />
              <Campo id="whatsapp" type="tel" label="WhatsApp com DDD" placeholder="+55 11 99999-9999" value={contato.whatsapp} onChange={atualizar("whatsapp")} erro={erros.whatsapp} autoComplete="tel" />
            </div>
            <ConsentCheckbox
              checked={contato.consentimento}
              onChange={(v) => {
                setContato((c) => ({ ...c, consentimento: v }));
                setErrosLocais((x) => ({ ...x, consentimento: "" }));
              }}
              erro={erros.consentimento}
            />
            <input type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            {status === "erro" && !Object.keys(errosServidor).some((k) => ["nome", "email", "whatsapp", "consentimento"].includes(k)) && (
              <ErroEnvio whatsapp={whatsappLink("Olá! Tentei fazer o diagnóstico no site da BizHub e tive um problema.")} />
            )}
          </form>
        )}

        <div className="mt-10 flex items-center justify-between gap-3 border-t border-navy-700 pt-6">
          <Button
            type="button"
            variante="fantasma"
            className="!px-0"
            onClick={() => setPasso((p) => Math.max(0, p - 1))}
            disabled={passo === 0 || status === "enviando"}
          >
            <ArrowLeft size={18} /> Voltar
          </Button>
          {pergunta ? (
            <Button type="button" onClick={() => { const atual = passo; setPasso((p) => (p === atual ? p + 1 : p)); }} disabled={!respondida}>
              Continuar <ArrowRight size={18} />
            </Button>
          ) : (
            <Button type="submit" form="form-contato" disabled={status === "enviando"}>
              {status === "enviando" ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Enviando…
                </>
              ) : (
                <>
                  Ver meu resultado <ArrowRight size={18} />
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
