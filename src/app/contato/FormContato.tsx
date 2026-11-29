"use client";

import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/config/site";
import { LeadForm } from "@/components/forms/LeadForm";

export function FormContato() {
  const pacoteId = useSearchParams().get("pacote");
  const pacote = siteConfig.pacotes.find((p) => p.id === pacoteId);
  return (
    <LeadForm
      key={pacote?.id ?? "geral"}
      tipo="contato"
      campos={["nome", "email", "whatsapp", "mensagem"]}
      mensagemInicial={pacote ? `Tenho interesse no pacote ${pacote.nome}.` : ""}
      botao="Enviar mensagem"
      sucesso="Mensagem recebida! Vamos responder em breve."
    />
  );
}
