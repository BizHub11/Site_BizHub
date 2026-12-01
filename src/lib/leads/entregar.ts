import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import nodemailer, { type SendMailOptions } from "nodemailer";
import { getPacote, siteConfig } from "@/config/site";
import { recomendar, type Recomendacao } from "@/lib/diagnostico/recomendar";
import { rotuloDe } from "@/lib/diagnostico/perguntas";
import type { Lead } from "./schema";

export type LeadRegistrado = Lead & { recebidoEm: string; recomendacao?: Recomendacao };

const TITULOS: Record<Lead["tipo"], string> = {
  diagnostico: "Diagnóstico",
  contato: "Contato",
  concierge: "Concierge",
  waitlist: "Lista de espera Apps",
};

export function registrar(lead: Lead): LeadRegistrado {
  const base: LeadRegistrado = { ...lead, recebidoEm: new Date().toISOString() };
  if (lead.tipo === "diagnostico") base.recomendacao = recomendar(lead.respostas);
  return base;
}

function linhas(l: LeadRegistrado): [string, string][] {
  const out: [string, string][] = [["Tipo", TITULOS[l.tipo]]];
  if ("nome" in l && l.nome) out.push(["Nome", l.nome]);
  if ("empresa" in l && l.empresa) out.push(["Empresa", l.empresa]);
  out.push(["E-mail", l.email]);
  if ("whatsapp" in l && l.whatsapp) out.push(["WhatsApp", l.whatsapp]);
  if (l.tipo === "diagnostico") {
    const r = l.respostas;
    out.push(
      ["Estágio", rotuloDe("estagio", r.estagio)],
      ["Setor", rotuloDe("setor", r.setor)],
      ["Faturamento", rotuloDe("faturamento", r.faturamento)],
      ["Já exporta", rotuloDe("jaExporta", r.jaExporta)],
      ["Produto adaptado", rotuloDe("produtoAdaptado", r.produtoAdaptado)],
      ["Orçamento", rotuloDe("orcamento", r.orcamento)],
      ["Serviços", r.servicos.map((s) => rotuloDe("servicos", s)).join(", ")],
    );
    if (l.recomendacao) {
      out.push(["Pacote indicado", getPacote(l.recomendacao.pacote).nome]);
      out.push(["Motivo", l.recomendacao.motivo]);
      if (l.recomendacao.sugerirConcierge) out.push(["Concierge", "Interesse em concierge"]);
    }
  }
  if (l.tipo === "concierge") {
    const nomes = l.servicos.map(
      (id) => siteConfig.concierge.servicos.find((s) => s.id === id)?.nome ?? id,
    );
    out.push(["Serviços", nomes.join(", ")]);
    if (l.chegada) out.push(["Chegada prevista", l.chegada]);
  }
  if ("mensagem" in l && l.mensagem) out.push(["Mensagem", l.mensagem]);
  out.push(["Recebido em", l.recebidoEm]);
  return out;
}

function escapar(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
}

function html(l: LeadRegistrado) {
  const rows = linhas(l)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;color:#666;vertical-align:top">${escapar(k)}</td><td style="padding:6px 12px"><b>${escapar(v)}</b></td></tr>`,
    )
    .join("");
  return `<div style="font-family:Arial,sans-serif"><h2 style="color:#F07A12">Novo lead — ${TITULOS[l.tipo]}</h2><table>${rows}</table></div>`;
}

type Transporte = { sendMail: (msg: SendMailOptions) => Promise<unknown> };

async function salvarArquivo(registro: LeadRegistrado, dir: string, sufixo = "") {
  await mkdir(dir, { recursive: true });
  const arquivo = path.join(dir, `${registro.recebidoEm.replace(/[:.]/g, "-")}-${registro.tipo}${sufixo}.json`);
  await writeFile(arquivo, JSON.stringify(registro, null, 2), "utf8");
  return arquivo;
}

export async function entregarLead(
  lead: Lead,
  opts: { dir?: string; transporte?: Transporte } = {},
): Promise<{ via: "email" | "arquivo"; registro: LeadRegistrado }> {
  const registro = registrar(lead);
  const dir = opts.dir ?? path.join(process.cwd(), "leads");
  const { GMAIL_USER, GMAIL_APP_PASSWORD, LEADS_TO } = process.env;

  if (GMAIL_USER && GMAIL_APP_PASSWORD) {
    const transporter: Transporte =
      opts.transporte ??
      nodemailer.createTransport({ service: "gmail", auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD } });
    const quem = "nome" in registro && registro.nome ? registro.nome : registro.email;
    try {
      await transporter.sendMail({
      from: `"Site BizHub" <${GMAIL_USER}>`,
      to: LEADS_TO || siteConfig.contato.email,
      replyTo: registro.email,
      subject: `[BizHub] Novo lead — ${TITULOS[registro.tipo]} — ${quem}`,
      text: linhas(registro).map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: html(registro),
      });
    } catch (err) {
      // Nenhum lead se perde: guarda uma cópia antes de reportar a falha.
      // Na Vercel o disco é somente leitura, então a cópia vai para o log.
      try {
        const arquivo = await salvarArquivo(registro, dir, "-falha-email");
        console.error(`[leads] e-mail falhou; cópia salva em ${arquivo}`);
      } catch {
        console.error(`[leads] e-mail falhou; lead completo: ${JSON.stringify(registro)}`);
      }
      throw err;
    }
    return { via: "email", registro };
  }

  const arquivo = await salvarArquivo(registro, dir);
  console.info(`[leads] ${TITULOS[registro.tipo]} salvo em ${arquivo}`);
  return { via: "arquivo", registro };
}
