"use client";

import { useCallback, useRef, useState } from "react";
import type { Recomendacao } from "@/lib/diagnostico/recomendar";

export type RespostaLead = { ok: true; recomendacao: Recomendacao | null };
export type StatusEnvio = "idle" | "enviando" | "ok" | "erro";

export function useLeadSubmit() {
  const [status, setStatus] = useState<StatusEnvio>("idle");
  const [erros, setErros] = useState<Record<string, string>>({});
  const emAndamento = useRef(false);

  const enviar = useCallback(async (lead: unknown): Promise<RespostaLead | null> => {
    if (emAndamento.current) return null; // evita envio duplicado
    emAndamento.current = true;
    setStatus("enviando");
    setErros({});
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("ok");
        return data as RespostaLead;
      }
      setErros(res.status === 400 && data.erros ? data.erros : {});
      setStatus("erro");
      return null;
    } catch {
      setStatus("erro");
      return null;
    } finally {
      emAndamento.current = false;
    }
  }, []);

  return { enviar, status, erros };
}
