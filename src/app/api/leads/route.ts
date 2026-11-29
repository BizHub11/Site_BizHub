import { entregarLead } from "@/lib/leads/entregar";
import { errosPorCampo, LeadSchema } from "@/lib/leads/schema";

const LIMITE_BYTES = 32 * 1024;

export async function POST(request: Request) {
  const declarado = Number(request.headers.get("content-length") ?? 0);
  if (declarado > LIMITE_BYTES) return Response.json({ ok: false }, { status: 413 });

  let body: unknown;
  try {
    const texto = await request.text();
    if (texto.length > LIMITE_BYTES) return Response.json({ ok: false }, { status: 413 });
    body = JSON.parse(texto);
  } catch {
    return Response.json({ ok: false, erros: { _: "Requisição inválida" } }, { status: 400 });
  }

  // Honeypot: campo invisível que só robôs preenchem. Responde ok sem entregar nada.
  if (body && typeof body === "object" && "site" in body && (body as { site?: unknown }).site) {
    return Response.json({ ok: true, recomendacao: null });
  }

  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, erros: errosPorCampo(parsed.error) }, { status: 400 });
  }

  try {
    const { registro } = await entregarLead(parsed.data);
    return Response.json({ ok: true, recomendacao: registro.recomendacao ?? null });
  } catch (err) {
    console.error("[leads] falha ao entregar lead", err);
    return Response.json({ ok: false }, { status: 500 });
  }
}
