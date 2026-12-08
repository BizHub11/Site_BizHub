# Site BizHub Business Intelligence

Site da consultoria de internacionalização Brasil → EUA. Publicado na **Vercel** (projeto `site-bizhub`, time `bizhubs-projects`) a partir do GitHub `BizHub11/Site_BizHub`: todo push em `main` vai para produção. Domínio **bizhub.com.br** (registrado na Hostinger, DNS apontado para a Vercel); `www` redireciona para o domínio raiz.

@AGENTS.md

## Comandos

- `npm run dev` — site em http://localhost:3000
- `npm test` — Vitest (lógica do diagnóstico, schema de leads, config)
- `npm run lint` / `npm run build` — rodar ambos antes de commitar

## Onde mudar o quê

- **Preços, contatos, link do Google Agenda, textos dos pacotes e do concierge:** `src/config/site.ts` (fonte única — não duplicar em componentes).
- **Perguntas do diagnóstico:** `src/lib/diagnostico/perguntas.ts`. **Regra de indicação do pacote:** `src/lib/diagnostico/recomendar.ts`.
- **Validação dos formulários:** servidor em `src/lib/leads/schema.ts` (zod), cliente em `src/lib/leads/validar.ts` — mensagens iguais, em PT.
- **Envio de leads:** `src/lib/leads/entregar.ts` → Gmail SMTP se `.env.local` tiver `GMAIL_USER` + `GMAIL_APP_PASSWORD`; senão grava em `leads/*.json`. Se o Gmail falhar, guarda cópia em arquivo; na Vercel (disco somente leitura) o lead completo vai para os logs. Na Vercel as variáveis ficam em Settings → Environment Variables (`GMAIL_APP_PASSWORD` é cadastrada pelo dono, nunca pelo Claude).
- Spec: `docs/superpowers/specs/2026-11-29-bizhub-site-design.md` · Plano: `docs/superpowers/plans/2026-11-29-bizhub-site-v1.md`

## Decisões de negócio (não reverter sem o dono pedir)

- Nome no site: **BizHub Business Intelligence**, inclusive no rodapé e nas páginas legais. A **BizHub Global Intelligence LLC ainda não foi registrada** nos EUA: não citar a LLC no site até o dono avisar (há teste que garante).
- E-mail de privacidade/LGPD: `bizhubinter@gmail.com` (`contato.emailPrivacidade`); o e-mail comercial do site e destino dos formulários é **contato@bizhub.com.br** (`contato.email` + variável `LEADS_TO`, local e na Vercel; caixa no Hostinger Email). O envio continua saindo pelo Gmail `GMAIL_USER`.
- **Nada de imigração/vistos** no site (há teste que garante).
- Pacotes: **Explorar** US$ 1.990 · **Entrar** US$ 5.900 · **Operar** US$ 12.900 (todos "a partir de"). Abaixo do mercado de propósito, para aquisição de clientes.
- **Concierge é avulso** (a partir de US$ 490/serviço), nunca parte de pacote.
- Abertura de empresa e contabilidade/tributário são feitos **com parceiros**; a BizHub coordena e os **honorários dos parceiros são cobrados à parte** — o site deve sempre deixar isso claro.
- "Business Plan (Plano de Negócios Internacional)" é o nome usado para o plano de negócios.
- Agendamento via **Google Agenda** (dono quer ficar no ecossistema Google: Gmail, Meet, Agenda).
- Área de Apps/SaaS é "em breve" com lista de espera.
- Vercel fica no plano **Hobby** por decisão do dono, até o site ganhar tração (não insistir no Pro).
- Logo: `public/brand/logo-completo.png` (gerado sem fundo a partir de `BIZHUB/BizHub Holding Logos/Business Intelligence-3.png`, texto preto virou branco).

## Convenções

- Todo texto visível em **português do Brasil**; rotas em PT (`/diagnostico`, `/pacotes`…), código em inglês/PT misto já estabelecido.
- Visual "Executivo escuro": navy `#0E1424` + laranja `#F07A12`; tokens em `src/app/globals.css`. Títulos em Sora, texto em Inter.
- Next.js 16 com `cacheComponents` ligado: evitar `new Date()` e afins em componentes de servidor pré-renderizados (por isso o ano do rodapé é fixo — atualizar anualmente).
- Componentes que usam `useSearchParams` ficam dentro de `<Suspense>`.
- Testes de UI no navegador **não devem enviar e-mails reais** — simular o `fetch` de `/api/leads` ou remover as variáveis Gmail.
- Commits terminam com a linha `Co-Authored-By` do Claude.

## Pendências conhecidas

- Cases de clientes na página Sobre (seção do fundador pronta, com foto em `public/equipe/`; números da carreira ficam no próprio texto, sem cartões soltos). Privacidade e Termos foram redigidos (1º/12/2026) sem a LLC; revisar com advogado e incluir a LLC quando for registrada.
- Pequenos ajustes adiados: colisão de nome de arquivo de lead no mesmo milissegundo; e-mail com acento passa no cliente e falha no servidor; campo "mês de chegada" vira texto livre no Firefox/Safari.
