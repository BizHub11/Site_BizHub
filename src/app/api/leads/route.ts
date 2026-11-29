import { entregarLead } from "@/lib/leads/entregar";
import { errosPorCampo, LeadSchema } from "@/lib/leads/schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, erros: { _: "Requisição inválida" } }, { status: 400 });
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
