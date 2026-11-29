import { z } from "zod";

const nome = z.string().trim().min(2, { error: "Informe seu nome" });
const email = z.email({ error: "Informe um e-mail válido" });
const consentimento = z.literal(true, { error: "É preciso aceitar a política de privacidade" });
const whatsapp = z
  .string()
  .trim()
  .refine((v) => v.replace(/\D/g, "").length >= 10, { error: "Informe um WhatsApp com DDD" });
const whatsappOpcional = z
  .string()
  .trim()
  .optional()
  .refine((v) => !v || v.replace(/\D/g, "").length >= 10, { error: "Informe um WhatsApp com DDD" });

const RespostasSchema = z.object({
  estagio: z.enum(["explorando", "seis-meses", "imediato"]),
  setor: z.string().min(1),
  faturamento: z.string().min(1),
  jaExporta: z.enum(["sim", "nao"]),
  produtoAdaptado: z.enum(["sim", "parcial", "nao"]),
  orcamento: z.enum(["sim", "parcial", "nao"]),
  servicos: z.array(z.string()).min(1, { error: "Escolha ao menos um serviço" }),
});

export const LeadSchema = z.discriminatedUnion("tipo", [
  z.object({
    tipo: z.literal("diagnostico"),
    nome,
    empresa: z.string().trim().optional(),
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
    mensagem: z.string().trim().min(5, { error: "Escreva sua mensagem" }),
    consentimento,
  }),
  z.object({
    tipo: z.literal("concierge"),
    nome,
    email,
    whatsapp,
    servicos: z.array(z.string()).min(1, { error: "Escolha ao menos um serviço" }),
    chegada: z.string().trim().optional(),
    mensagem: z.string().trim().optional(),
    consentimento,
  }),
  z.object({
    tipo: z.literal("waitlist"),
    nome: z.string().trim().optional(),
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
