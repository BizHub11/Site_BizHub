"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { validar } from "@/lib/leads/validar";
import { Button } from "@/components/ui/Button";
import { Campo, ConsentCheckbox, ErroEnvio } from "./Campos";
import { useLeadSubmit } from "./useLeadSubmit";

type CampoId = "nome" | "email" | "whatsapp" | "mensagem" | "servicos" | "chegada";

const ROTULOS: Record<Exclude<CampoId, "servicos">, string> = {
  nome: "Seu nome",
  email: "E-mail",
  whatsapp: "WhatsApp com DDD",
  mensagem: "Mensagem",
  chegada: "Quando você chega aos EUA? (opcional)",
};

export function LeadForm({
  tipo,
  campos,
  sucesso,
  botao = "Enviar",
  mensagemInicial = "",
  whatsappObrigatorio = false,
}: {
  tipo: "contato" | "concierge" | "waitlist";
  campos: CampoId[];
  sucesso: string;
  botao?: string;
  mensagemInicial?: string;
  whatsappObrigatorio?: boolean;
}) {
  const [valores, setValores] = useState<Record<string, string>>({ mensagem: mensagemInicial });
  const [servicos, setServicos] = useState<string[]>([]);
  const [consentimento, setConsentimento] = useState(false);
  const [errosLocais, setErrosLocais] = useState<Record<string, string>>({});
  const { enviar, status, erros: errosServidor } = useLeadSubmit();
  const erros = { ...errosServidor, ...errosLocais };

  if (status === "ok")
    return (
      <div role="status" className="flex flex-col items-center rounded-2xl border border-brand/40 bg-brand/10 p-10 text-center">
        <CheckCircle2 size={40} className="text-brand" />
        <p className="mt-4 font-display text-xl font-semibold text-white">{sucesso}</p>
      </div>
    );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const site = (e.currentTarget.elements.namedItem("site") as HTMLInputElement | null)?.value;
    const l: Record<string, string> = {};
    const v = (k: string) => valores[k] ?? "";
    if (campos.includes("nome") && tipo !== "waitlist") {
      const x = validar.nome(v("nome"));
      if (x) l.nome = x;
    }
    const em = validar.email(v("email"));
    if (em) l.email = em;
    if (campos.includes("whatsapp") && (whatsappObrigatorio || v("whatsapp"))) {
      const x = validar.whatsapp(v("whatsapp"));
      if (x) l.whatsapp = x;
    }
    if (campos.includes("mensagem") && tipo === "contato" && v("mensagem").trim().length < 5) l.mensagem = "Escreva sua mensagem";
    if (campos.includes("servicos") && servicos.length === 0) l.servicos = "Escolha ao menos um serviço";
    if (!consentimento) l.consentimento = "É preciso aceitar a política de privacidade";
    setErrosLocais(l);
    if (Object.keys(l).length) return;

    const lead: Record<string, unknown> = { tipo, consentimento, email: v("email") };
    for (const c of campos) if (c !== "servicos" && v(c)) lead[c] = v(c);
    if (campos.includes("servicos")) lead.servicos = servicos;
    if (site) lead.site = site;
    await enviar(lead);
  }

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValores((x) => ({ ...x, [k]: e.target.value }));
    setErrosLocais((x) => ({ ...x, [k]: "" }));
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {campos
          .filter((c) => c === "nome" || c === "email" || c === "whatsapp" || c === "chegada")
          .map((c) => (
            <Campo
              key={c}
              id={c}
              type={c === "email" ? "email" : c === "whatsapp" ? "tel" : c === "chegada" ? "month" : "text"}
              label={(c === "whatsapp" && !whatsappObrigatorio) || (c === "nome" && tipo === "waitlist") ? `${ROTULOS[c]} (opcional)` : ROTULOS[c]}
              value={valores[c] ?? ""}
              onChange={set(c)}
              erro={erros[c]}
            />
          ))}
      </div>

      {campos.includes("servicos") && (
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-ink">Quais serviços você quer?</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {siteConfig.concierge.servicos.map((s) => {
              const marcado = servicos.includes(s.id);
              return (
                <label
                  key={s.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                    marcado ? "border-brand bg-brand/10 text-white" : "border-navy-700 bg-navy-900/60 text-ink"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={marcado}
                    onChange={() => {
                      setServicos((x) => (marcado ? x.filter((y) => y !== s.id) : [...x, s.id]));
                      setErrosLocais((x) => ({ ...x, servicos: "" }));
                    }}
                    className="h-4 w-4 accent-[#F07A12]"
                  />
                  {s.nome}
                </label>
              );
            })}
          </div>
          {erros.servicos && <p className="mt-1.5 text-sm text-red-300">{erros.servicos}</p>}
        </fieldset>
      )}

      {campos.includes("mensagem") && (
        <Campo
          id="mensagem"
          textarea
          label={tipo === "contato" ? ROTULOS.mensagem : "Algo mais que devemos saber? (opcional)"}
          value={valores.mensagem ?? ""}
          onChange={set("mensagem")}
          erro={erros.mensagem}
        />
      )}

      <input type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <ConsentCheckbox
        checked={consentimento}
        onChange={(v) => {
          setConsentimento(v);
          setErrosLocais((x) => ({ ...x, consentimento: "" }));
        }}
        erro={erros.consentimento}
      />

      {status === "erro" && !Object.keys(errosServidor).some((k) => [...campos, "consentimento"].includes(k as CampoId)) && (
        <ErroEnvio whatsapp={whatsappLink("Olá! Tentei enviar uma mensagem pelo site da BizHub e tive um problema.")} />
      )}

      <Button type="submit" disabled={status === "enviando"} className="w-full sm:w-auto">
        {status === "enviando" ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Enviando…
          </>
        ) : (
          <>
            {botao} <Send size={16} />
          </>
        )}
      </Button>
    </form>
  );
}
