import { z } from "zod";
import { siteConfig } from "@/config/site";
import { valoresDe } from "@/lib/diagnostico/perguntas";

const invalida = { error: "Resposta inválida" };
const opcao = (id: Parameters<typeof valoresDe>[0]) => z.enum(valoresDe(id), invalida);
const idsConcierge = siteConfig.concierge.servicos.map((s) => s.id) as [string, ...string[]];

const nome = z.string().trim().min(2, { error: "Informe seu nome" }).max(120, { error: "Nome muito longo" });
const email = z.email({ error: "Informe um e-mail válido" }).max(254, { error: "Informe um e-mail válido" });
const consentimento = z.literal(true, { error: "É preciso aceitar a política de privacidade" });
const whatsapp = z
  .string()
  .trim()
  .max(30, { error: "Informe um WhatsApp com DDD" })
  .refine((v) => v.replace(/\D/g, "").length >= 10, { error: "Informe um WhatsApp com DDD" });
const whatsappOpcional = z
  .string()
  .trim()
  .max(30, { error: "Informe um WhatsApp com DDD" })
  .optional()
  .refine((v) => !v || v.replace(/\D/g, "").length >= 10, { error: "Informe um WhatsApp com DDD" });

const RespostasSchema = z.object({
  estagio: z.enum(["explorando", "seis-meses", "imediato"], invalida),
  setor: opcao("setor"),
  faturamento: opcao("faturamento"),
  jaExporta: z.enum(["sim", "nao"], invalida),
  produtoAdaptado: z.enum(["sim", "parcial", "nao"], invalida),
  orcamento: z.enum(["sim", "parcial", "nao"], invalida),
  servicos: z.array(opcao("servicos")).min(1, { error: "Escolha ao menos um serviço" }).max(20),
});

export const LeadSchema = z.discriminatedUnion("tipo", [
  z.object({
    tipo: z.literal("diagnostico"),
    nome,
    empresa: z.string().trim().max(120).optional(),
    email,
    whatsapp,
    consentimento,
    respostas: RespostasSchema,
  }),
  z.object({
    tipo: z.literal("contato"),
    nome,
    email,
    whatsapp: whatsappOpcional,
    mensagem: z.string().trim().min(5, { error: "Escreva sua mensagem" }).max(5000, { error: "Mensagem muito longa" }),
    consentimento,
  }),
  z.object({
    tipo: z.literal("concierge"),
    nome,
    email,
    whatsapp,
    servicos: z.array(z.enum(idsConcierge, invalida)).min(1, { error: "Escolha ao menos um serviço" }).max(20),
    chegada: z.string().trim().max(40).optional(),
    mensagem: z.string().trim().max(5000, { error: "Mensagem muito longa" }).optional(),
    consentimento,
  }),
  z.object({
    tipo: z.literal("waitlist"),
    nome: z.string().trim().max(120).optional(),
    email,
    consentimento,
  }),
]);

export type Lead = z.infer<typeof LeadSchema>;
export type LeadTipo = Lead["tipo"];

/** Mapa campo → primeira mensagem de erro, para exibir no formulário. */
export function errosPorCampo(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const campo = issue.path.join(".");
    if (!out[campo]) out[campo] = issue.message;
  }
  return out;
}
