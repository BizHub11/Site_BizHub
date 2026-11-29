# Site BizHub v1 — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir o site institucional da BizHub em Next.js. Ele roda localmente e tem o diagnóstico que indica um pacote, as páginas de pacotes e concierge e o envio de leads.

**Architecture:** O projeto usa Next.js App Router com TypeScript, num projeto único. Todo o conteúdo variável (contatos, preços, link de agenda) fica num único `src/config/site.ts`. A lógica do diagnóstico é pura e testada (`src/lib/diagnostico`). Os leads chegam por uma rota `POST /api/leads`, que envia por Gmail SMTP quando há credenciais e, sem elas, grava em `leads/*.json`.

**Tech Stack:** Next.js 15+ (App Router), React, TypeScript, Tailwind CSS v4, Vitest, Zod, Nodemailer, lucide-react (ícones).

**Spec:** `docs/superpowers/specs/2026-11-29-bizhub-site-design.md`

## Global Constraints

- Todo o texto visível fica em **português do Brasil**. Os componentes ficam em inglês no código, e as rotas, em português (`/diagnostico`, `/pacotes`, `/concierge`, `/apps`, `/sobre`, `/contato`, `/privacidade`, `/termos`).
- A marca exibida é "BizHub Business Intelligence". "BizHub Global Intelligence LLC" aparece **só** no rodapé e nos termos.
- **Imigração e vistos não são mencionados** em nenhum lugar do site.
- O concierge aparece sempre como serviço **avulso**, nunca como parte de um pacote.
- Paleta (Direção A): fundo `#0E1424`, superfície `#161E33`, borda `#26304A`, texto `#E9ECF3`, laranja `#F07A12`, gradiente do laranja até `#B8520A`.
- Preços, exibidos como "a partir de": Explorar US$ 1.990 · Entrar US$ 5.900 · Operar US$ 12.900 · Concierge US$ 490 por serviço.
- Contatos: e-mail `bruno.ortolan@gmail.com`; WhatsApp `5519983312777`, com o link `https://wa.me/5519983312777?text=...`. A agenda é um placeholder do Google Agenda, `https://calendar.google.com/` (configurável).
- **Nada é publicado ou hospedado.** O alvo é `npm run dev` em localhost.
- Todo formulário exige o consentimento LGPD (checkbox) antes de enviar.

## Review Focus

1. **Diagnóstico com voltar e avançar:** voltar a uma pergunta mostra a resposta já dada, e trocá-la recalcula o resultado.
2. **Contato inválido:** e-mail malformado ou WhatsApp com menos de 10 dígitos são bloqueados no cliente e no servidor, com mensagem em PT ("Informe um e-mail válido").
3. **Falha no envio:** se `/api/leads` responder com erro ou a rede cair, o formulário mostra o erro com o botão "Falar no WhatsApp", **sem perder as respostas**.
4. **Clique duplo em Enviar:** o botão fica desabilitado enquanto o envio está pendente, e só um lead é gravado.
5. **Celular (375px):** o hero empilha o card do diagnóstico abaixo do título, e nenhuma página tem rolagem horizontal.

---

## File Structure

```
src/
  config/site.ts              # contatos, preços, links, textos de pacotes/concierge
  lib/diagnostico/
    perguntas.ts              # 8 perguntas + opções (dados)
    recomendar.ts             # regra pura de indicação
    recomendar.test.ts
  lib/leads/
    schema.ts                 # zod: LeadSchema (discriminado por tipo)
    entregar.ts               # Gmail SMTP ou fallback em arquivo
    entregar.test.ts
  app/
    layout.tsx, globals.css   # fontes, tema, Header/Footer
    page.tsx                  # home
    diagnostico/page.tsx
    pacotes/page.tsx  concierge/page.tsx  apps/page.tsx
    sobre/page.tsx  contato/page.tsx  privacidade/page.tsx  termos/page.tsx
    api/leads/route.ts
  components/
    layout/Header.tsx Footer.tsx WhatsAppButton.tsx Logo.tsx
    home/Hero.tsx Fases.tsx PacotesResumo.tsx ConciergeFaixa.tsx AppsFaixa.tsx CtaFinal.tsx
    diagnostico/Wizard.tsx Resultado.tsx
    forms/LeadForm.tsx ConsentCheckbox.tsx useLeadSubmit.ts
    ui/Button.tsx Section.tsx
public/brand/logo-branco.png logo-laranja.png
leads/                        # gitignored, fallback local
.env.example                  # GMAIL_USER, GMAIL_APP_PASSWORD, LEADS_TO
```

---

### Task 1: Scaffold, configuração do site e tema

**Files:**
- Create: projeto via `create-next-app`, `src/config/site.ts`, `src/config/site.test.ts`, `vitest.config.ts`, `.env.example`, `public/brand/*`
- Modify: `src/app/globals.css`, `.gitignore` (add `leads/`, `.superpowers/`)

**Interfaces:**
- Produces: `siteConfig` with `{ brand: { nome: string; razaoSocial: string }, contato: { email: string; whatsapp: string; agendaUrl: string }, pacotes: Pacote[], concierge: { precoDesde: number; servicos: ServicoConcierge[] } }`; `type PacoteId = "explorar" | "entrar" | "operar"`; `type Pacote = { id: PacoteId; nome: string; precoDesde: number; paraQuem: string; inclui: string[] }`; `whatsappLink(mensagem?: string): string`; `formatUSD(n: number): string` → `"US$ 1.990"`.

- [ ] **Step 1:** In the project root, run `npx create-next-app@latest site --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes`, then move its contents up to the root (keep `docs/` and `.superpowers/`). Run `git init`, add `vitest @vitejs/plugin-react zod nodemailer @types/nodemailer lucide-react`, and add `"test": "vitest run"`.
- [ ] **Step 2: Failing test** `src/config/site.test.ts`:
```ts
expect(siteConfig.pacotes.map(p => [p.id, p.precoDesde])).toEqual([["explorar",1990],["entrar",5900],["operar",12900]]);
expect(siteConfig.concierge.precoDesde).toBe(490);
expect(formatUSD(12900)).toBe("US$ 12.900");
expect(whatsappLink("Olá")).toBe("https://wa.me/5519983312777?text=Ol%C3%A1");
expect(JSON.stringify(siteConfig).toLowerCase()).not.toMatch(/visto|imigra/);
```
- [ ] **Step 3:** Run `npm test` → FAIL (module missing).
- [ ] **Step 4:** Implement `site.ts`. The package `inclui` items come from spec §5.2. The concierge services, from spec §5.3: Imóveis residenciais, Ponto comercial, Plano de saúde, Plano de celular, Conta bancária, Orientação para a vida no dia a dia.
- [ ] **Step 5:** Run `npm test` → PASS.
- [ ] **Step 6:** Define the theme tokens in `globals.css` (`@theme` with the Direção A colors and the `Inter` font via `next/font`). Copy `Logo Bizhub Branco.png` and `Logo Bizhub Laranja.png` from `/Users/macbook/Desktop/BIZHUB/` to `public/brand/`.
- [ ] **Step 7:** Commit `feat: scaffold Next.js, config do site e tema`.

### Task 2: Lógica do diagnóstico

**Files:** Create `src/lib/diagnostico/perguntas.ts`, `recomendar.ts`, `recomendar.test.ts`

**Interfaces:**
- Produces: `type Respostas = { estagio: "explorando"|"seis-meses"|"imediato"; setor: string; faturamento: string; jaExporta: "sim"|"nao"; produtoAdaptado: "sim"|"parcial"|"nao"; orcamento: "sim"|"parcial"|"nao"; servicos: string[] }`; `perguntas: Pergunta[]` (`{ id: keyof Respostas; titulo: string; tipo: "unica"|"multipla"; opcoes: {valor: string; rotulo: string}[] }`, 7 items; the 8th step, contact, is the form); `recomendar(r: Respostas): { pacote: PacoteId; sugerirConcierge: boolean; motivo: string }`.

- [ ] **Step 1: Failing tests** (the options text comes verbatim from spec §5.4):
```ts
const base = { setor:"Tecnologia", faturamento:"R$ 2–5 mi", servicos:[] };
it("explorando + prontidão média → explorar", ...) // jaExporta nao, adaptado parcial, orcamento parcial → "explorar"
it("6 meses → entrar", ...)                         // mesma prontidão média → "entrar"
it("imediato + prontidão média → operar", ...)      // → "operar"
it("explorando + prontidão alta sobe → entrar", ...) // sim/sim/sim → "entrar"
it("6 meses + prontidão alta sobe → operar", ...)
it("imediato + prontidão baixa fica em entrar", ...) // nao/nao/parcial → "entrar"
it("operar não sobe além do topo", ...)             // imediato + alta → "operar"
it("concierge marcado → sugerirConcierge true", ...) // servicos:["concierge"]
it("motivo nunca vazio", ...)
```
Readiness: **alta** = jaExporta sim AND produtoAdaptado sim AND orcamento sim. **baixa** = two or more of (jaExporta nao, produtoAdaptado nao, orcamento nao).
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement `recomendar` and `perguntas`. The `motivo` is a sentence in PT that explains the indication from the stage and the readiness.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: lógica de indicação do diagnóstico`.

### Task 3: Envio de leads (API)

**Files:** Create `src/lib/leads/schema.ts`, `entregar.ts`, `entregar.test.ts`, `src/app/api/leads/route.ts`

**Interfaces:**
- Consumes: `Respostas`, `recomendar` (Task 2).
- Produces: `LeadSchema` (zod discriminated union on `tipo: "diagnostico"|"contato"|"concierge"|"waitlist"`; all require `nome`, `email` (valid), `consentimento: true`; `whatsapp` optional except in `diagnostico` and `concierge`, where it needs ≥10 digits; `diagnostico` carries `respostas: Respostas`; `concierge` carries `servicos: string[]` and `chegada?: string`; `contato` carries `mensagem: string`; `waitlist` needs only `email` + consentimento); `entregarLead(lead: Lead, opts?: { dir?: string }): Promise<{ via: "email"|"arquivo" }>`; `POST /api/leads` → `200 {ok:true, recomendacao?}` | `400 {ok:false, erros}` | `500 {ok:false}`.

- [ ] **Step 1: Failing tests:**
```ts
it("rejeita sem consentimento", () => expect(LeadSchema.safeParse({...valido, consentimento:false}).success).toBe(false));
it("rejeita e-mail inválido", ...)   // "joao@" → false, erro "Informe um e-mail válido"
it("rejeita whatsapp curto no diagnóstico", ...) // "1234" → false
it("sem GMAIL_* grava arquivo", async () => { const r = await entregarLead(lead, { dir: tmp }); expect(r.via).toBe("arquivo"); expect(readdirSync(tmp)).toHaveLength(1); });
it("arquivo contém tipo e recomendação", ...) // JSON parse → tipo "diagnostico", recomendacao.pacote definido
```
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement. With `GMAIL_USER`+`GMAIL_APP_PASSWORD` set, send through nodemailer (`service: "gmail"`) to `LEADS_TO ?? siteConfig.contato.email`, with the subject `[BizHub] Novo lead — <tipo> — <nome>` and an HTML table of the answers. Otherwise, write `leads/<ISO-timestamp>-<tipo>.json` and `console.info` it. The route computes `recomendar` server-side for `diagnostico` and attaches it to the lead.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: API de leads com Gmail ou arquivo local`.

### Task 4: Layout global (Header, Footer, WhatsApp, Logo, UI base)

**Files:** Create `src/components/layout/*`, `src/components/ui/Button.tsx`, `Section.tsx`; Modify `src/app/layout.tsx`

- [ ] **Step 1:** `Logo`: the white PNG with `mix-blend-mode: screen` + the wordmark "bizhub" in orange (800 weight) + "business intelligence" in small type.
- [ ] **Step 2:** `Header`: sticky, with a translucent navy background and blur. Links: Consultoria (`/sobre`), Pacotes, Concierge, Apps (with an "em breve" badge), Contato, and the CTA button "Fazer diagnóstico". On mobile it uses a hamburger menu.
- [ ] **Step 3:** `Footer`: columns for navigation, contact (e-mail, WhatsApp, Agendar conversa), and legal (Privacidade, Termos). The bottom line reads "© 2026 BizHub Global Intelligence LLC".
- [ ] **Step 4:** `WhatsAppButton`: fixed bottom-right, using `whatsappLink("Olá! Vim pelo site da BizHub.")`.
- [ ] **Step 5:** `npm run build` → no errors. Commit `feat: layout global`.

### Task 5: Home

**Files:** Create `src/components/home/*`, Modify `src/app/page.tsx`

- [ ] **Step 1:** `Hero`: the eyebrow "INTERNACIONALIZAÇÃO BRASIL → EUA", the H1 "Leve sua empresa para os Estados Unidos com dados, não com palpites.", the CTA "Fazer diagnóstico gratuito →" and the secondary CTA "Ver pacotes". Beside them, a card with question 1 of the diagnostic; clicking an option goes to `/diagnostico?estagio=<valor>`.
- [ ] **Step 2:** `Fases` (Estratégia, Planejamento, Execução, each with 3–4 deliverables from the "Planos Estratégico e Tático" doc), `PacotesResumo` (3 cards from `siteConfig`, with Operar highlighted), `ConciergeFaixa` (sold separately, "a partir de US$ 490"), `AppsFaixa` ("em breve", link to /apps), `CtaFinal`.
- [ ] **Step 3:** `npm run build` → OK. Commit `feat: home`.

### Task 6: Diagnóstico (wizard + resultado)

**Files:** Create `src/components/diagnostico/Wizard.tsx`, `Resultado.tsx`, `src/components/forms/useLeadSubmit.ts`, `ConsentCheckbox.tsx`; `src/app/diagnostico/page.tsx`

**Interfaces:** Consumes `perguntas`, `recomendar`, `POST /api/leads`. Produces `useLeadSubmit(): { enviar(lead): Promise<Resposta|null>; status: "idle"|"enviando"|"ok"|"erro"; erros?: Record<string,string> }`.

- [ ] **Step 1:** The wizard shows one question per screen, with the progress bar "Pergunta N de 8" and the buttons Voltar/Continuar. A `?estagio=` param pre-fills question 1. Answers stay in state, so going back shows them. Single-choice questions advance on click. Question 7 is multiple choice and needs at least one option.
- [ ] **Step 2:** Step 8 is contact: nome, empresa, e-mail, WhatsApp and consent. Submitting calls `enviar`, and the button is disabled while `status==="enviando"`.
- [ ] **Step 3:** `Resultado`: "O pacote indicado para você é **{nome}**", the `motivo`, the price "a partir de", the CTAs "Agendar conversa" (agendaUrl) and "Falar no WhatsApp" (a message with the package name), and, when `sugerirConcierge`, a concierge card. If there is an error, it shows a message + the WhatsApp button and keeps the data.
- [ ] **Step 4:** Manual check in dev: complete the flow, then confirm a file appears in `leads/` with the correct `recomendacao`. Commit `feat: diagnóstico`.

### Task 7: Páginas internas e formulários

**Files:** Create the pages `pacotes`, `concierge`, `apps`, `sobre`, `contato`, `privacidade`, `termos`, plus `src/components/forms/LeadForm.tsx`

**Interfaces:** `LeadForm({ tipo, campos, sucesso }: { tipo: "contato"|"concierge"|"waitlist"; campos: ("nome"|"email"|"whatsapp"|"mensagem"|"servicos"|"chegada")[]; sucesso: string })` — reuses `useLeadSubmit` and `ConsentCheckbox`.

- [ ] **Step 1:** `/pacotes`: 3 detailed cards and a comparison table (rows = items, columns = packages, ✓/—). The CTA "Não sabe qual escolher? Faça o diagnóstico".
- [ ] **Step 2:** `/concierge`: the explanation that it is sold separately, a grid of the 6 services, and a `LeadForm tipo="concierge"` with services (multi) + expected arrival date.
- [ ] **Step 3:** `/apps`: "Apps BizHub — em breve", 2–3 generic concepts (for example, "Simulador de custos por cidade", "Portal do cliente") and a `LeadForm tipo="waitlist"`.
- [ ] **Step 4:** `/sobre` (the 3-phase methodology and differentiators; team and cases as a visible placeholder "Em breve"), `/contato` (`LeadForm tipo="contato"` + channels), `/privacidade` and `/termos` (LGPD placeholder text with the "Texto provisório — sujeito a revisão jurídica" banner).
- [ ] **Step 5:** `npm run build` → OK. Commit `feat: páginas internas e formulários`.

### Task 8: Verificação final

- [ ] **Step 1:** `npm test && npm run lint && npm run build`, all green.
- [ ] **Step 2:** `npm run dev`, then go through every route in the browser at desktop and 375px. Check the 5 items of the Review Focus. For item 3, stop the API by simulating a 500 (temporarily setting `GMAIL_USER` with an invalid password) and confirm the error message appears and the data is kept.
- [ ] **Step 3:** `grep -ri "visto\|imigra" src/` → no results.
- [ ] **Step 4:** Commit `chore: verificação v1`.
