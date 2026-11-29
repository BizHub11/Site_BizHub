# Site BizHub Business Intelligence: v1 (mock-up funcional)

**Data:** 2026-11-29 · **Status:** rascunho para aprovação

## 1. Intenção e porquê

A BizHub é uma consultoria que leva empresas brasileiras para os Estados Unidos. O site precisa:

1. **Gerar leads qualificados.** O visitante faz um diagnóstico curto, e o próprio site mostra em que momento ele está e qual pacote faz sentido. Com isso, a conversa comercial começa com contexto.
2. **Mostrar com clareza o que a BizHub vende.** O carro-chefe é a consultoria, organizada em três fases: Estratégia, Planejamento e Execução. Os pacotes têm escopo claro, e o concierge de chegada é vendido separadamente.
3. **Ser a base do produto digital futuro.** A área de apps/SaaS para pessoa física e jurídica ainda não está definida, mas vai morar neste mesmo projeto.

O público principal são empresários brasileiros (donos ou diretores) avaliando a expansão para os EUA. O idioma da v1 é **português**.

## 2. Metas, não-metas, anti-metas

**Metas**
- Site navegável de ponta a ponta, com o visual da direção A ("Executivo escuro").
- Diagnóstico nativo de cerca de 8 perguntas, que indica 1 dos 3 pacotes e envia as respostas por e-mail para a BizHub.
- Páginas dos pacotes e do concierge com chamadas claras para a ação.

**Não-metas (v1)**
- Imigração e vistos (E-2, EB-2 NIW, L-1). **Fica fora de propósito**, para não confundir a mensagem.
- Login, área do cliente, pagamento online e o SaaS em si.
- Blog, CMS ou painel administrativo.
- Versão em inglês (a estrutura deve permitir adicionar depois).

**Anti-metas (o que seria fracasso, mesmo funcionando)**
- Parecer genérico ou de template, sem transmitir a inteligência e o rigor da marca.
- Um diagnóstico longo ou burocrático que faça o visitante desistir. Por exemplo, pedir o CNPJ logo no começo, como faz o Jotform atual.
- Misturar o concierge com os pacotes de consultoria, a ponto de o cliente achar que é obrigatório.
- Prometer resultados de imigração.

## 3. Restrições

- **Nomes:** no site aparece "BizHub Business Intelligence". A razão social **BizHub Global Intelligence LLC** fica só no rodapé e nos termos.
- **Marca:** laranja BizHub (`#F07A12`, com gradiente até cerca de `#B8520A`) e o símbolo de moléculas. Os logos disponíveis são PNG sem transparência: o laranja sobre fundo branco e o branco sobre fundo preto, em `/Users/macbook/Desktop/BIZHUB`. O logo completo (símbolo + wordmark) ainda não existe como arquivo, então provisoriamente o wordmark é escrito em texto.
- **Paleta da direção A:** fundo azul-marinho `#0E1424`, superfícies `#161E33`, bordas `#26304A`, texto `#E9ECF3`, destaque laranja.
- O projeto não é um repositório git ainda e a pasta está vazia.

## 4. Abordagens consideradas

| Abordagem | Prós | Contras |
|---|---|---|
| **Next.js + Vercel (escolhida)** | O mock-up já é o site real. O SaaS futuro cabe no mesmo projeto. O diagnóstico tem lógica própria. Hospedagem gratuita no início. | Mudar texto exige mexer no código. |
| HTML estático descartável | Mais rápido para validar. | Retrabalho completo depois. |
| Webflow/Framer | O próprio dono edita o conteúdo. | Mensalidade. SaaS separado. Lógica do diagnóstico limitada. |

O usuário escolheu **Next.js**, pensando no SaaS futuro e no diagnóstico com lógica.

## 5. O que foi decidido

### 5.1 Mapa do site
- `/` **Home**: hero com título, subtítulo e CTA "Fazer diagnóstico gratuito", com a primeira pergunta do diagnóstico visível ao lado. Depois vêm as 3 fases da metodologia, os 3 pacotes, uma faixa do concierge, a faixa "Apps BizHub, em breve", uma chamada final e o rodapé.
- `/diagnostico`: o diagnóstico completo, uma pergunta por tela, com barra de progresso. Ao final mostra o resultado com o pacote indicado.
- `/pacotes`: os 3 pacotes em detalhe, com uma tabela comparativa.
- `/concierge`: os serviços de chegada aos EUA, vendidos à parte.
- `/apps`: página "em breve", com captura de e-mail para lista de espera.
- `/sobre`: quem somos e a metodologia das 3 fases.
- `/contato`: formulário simples e canais de contato.

### 5.2 Pacotes
| Pacote | Para quem | Inclui |
|---|---|---|
| **Explorar** | Quem está explorando | Estudo de mercado e viabilidade, mais um roadmap inicial |
| **Entrar** | Quem decidiu e quer um plano | Explorar + Plano de Negócios Internacional + go-to-market (Fase 1 e Fase 2 parcial) |
| **Operar** | Quem precisa de execução | Fases 1, 2 e 3: estrutura legal, fiscal e regulatória, abertura da empresa, parceiros e suporte go-live |

**Preços: proposta para aprovação.** O usuário pediu preços abaixo do mercado, para ganhar clientes. O site mostra os valores como "a partir de", em US$.
| Pacote | Referência de mercado (pesquisa 2026-11-29) | Proposta BizHub |
|---|---|---|
| Explorar | Roadmap ou estudo de viabilidade: US$ 5–10 mil | **a partir de US$ 1.990** |
| Entrar | Estratégia de go-to-market: US$ 10–30 mil | **a partir de US$ 5.900** |
| Operar | Plano + abertura (~US$ 2 mil) + jurídico (US$ 2–6 mil) + contábil no ano 1 (US$ 3–8 mil) | **a partir de US$ 12.900** |
| Concierge | Tour de moradia: ~US$ 1,6 mil por dia; pacotes com mínimo de ~US$ 4 mil | **a partir de US$ 490 por serviço** |

Os valores ficam em um arquivo de configuração, para ajustes fáceis.

O conteúdo das fases vem do documento "Planos Estratégico e Tático na BizHub".

### 5.3 Concierge (avulso)
Imóveis (moradia e ponto comercial), planos de saúde, planos de celular, abertura de conta bancária e orientação para a vida no dia a dia. É apresentado como serviço independente, que pode ser contratado com ou sem pacote.

### 5.4 Diagnóstico
É derivado do Jotform atual (24 perguntas), reduzido para cerca de 8. Dados identificadores ficam para o final.
1. Estágio atual: explorando / plano em 6 meses / suporte imediato. **É o principal sinal para escolher o pacote.**
2. Setor de atuação.
3. Faturamento anual.
4. Já exporta ou tem clientes ou parceiros no exterior?
5. Produto adaptado ao mercado internacional?
6. Orçamento reservado para a internacionalização?
7. Serviços de que acredita precisar (múltipla escolha, incluindo "concierge de chegada").
8. Contato: nome, empresa, e-mail e WhatsApp.

**Opções (vindas do Jotform `https://form.jotform.com/bizhubbi/avaliacao-de-viabilidade`):**
- P1: Estou apenas explorando possibilidades / Quero estruturar um plano nos próximos 6 meses / Já decidi internacionalizar e preciso de suporte imediato.
- P2: Indústria, Comércio, Serviços, Tecnologia, Saúde & Beleza, Alimentação, Varejo, Outro.
- P3: Até R$ 500 mil; R$ 500 mil–2 mi; R$ 2–5 mi; R$ 5–10 mi; Acima de R$ 10 mi.
- P4: Sim / Não. P5: Sim / Parcialmente / Não. P6: Sim, já definido / Parcialmente / Ainda não.
- P7: Estudo de mercado e viabilidade; Plano de negócios internacional; Registro de empresa e estrutura jurídica; Apoio fiscal e contábil; Busca de parceiros/clientes/distribuidores; Estruturação digital; Concierge de chegada (moradia, saúde, banco, celular).
- "Prontidão alta" = P4 Sim + P5 Sim + P6 Sim, já definido. "Prontidão baixa" = duas ou mais respostas Não ou Ainda não entre P4 e P6.

**Regra de indicação (decisão do construtor, ajustável):** a pergunta 1 define a base (explorando → Explorar; 6 meses → Entrar; imediato → Operar). Prontidão alta nas perguntas 4 a 6 pode subir um nível, e prontidão baixa com "imediato" mantém em Entrar. Se a pessoa marcar concierge na pergunta 7, o resultado sugere o concierge como adicional.

**Resultado:** mostra o pacote indicado e o porquê, com um CTA para agendar conversa ou falar no WhatsApp. As respostas vão por e-mail para a BizHub. O Jotform longo continua como etapa seguinte, quando o lead já está qualificado.

### 5.5 Leads, contato e conformidade (decisões do construtor, marcadas para revisão)
- **Destino dos leads:** o diagnóstico, o /contato, o pedido de concierge e a lista de espera de /apps vão todos para o mesmo e-mail da BizHub, cada um com um assunto diferente. A v1 não tem banco de dados nem CRM; isso pode entrar depois (por exemplo, HubSpot ou RD Station).
- **Concierge:** a página /concierge tem um formulário próprio e curto, para o visitante dizer quais serviços quer e quando chega. Mostra o preço de entrada ("a partir de US$ 490 por serviço", decisão do usuário em 2026-11-29); o valor final vem em proposta.
- **LGPD:** os formulários têm uma caixa de consentimento. O site ganha as páginas `/privacidade` e `/termos`, com texto provisório que deve passar por revisão jurídica antes de o site ir ao ar.
- **/sobre:** na v1 fala só da metodologia e da proposta. A equipe e os cases (por exemplo, Condumax e Upsix) ficam como espaço reservado, até haver material aprovado.
- **Analytics:** fica fora da v1, mas a estrutura deve permitir adicionar depois.
- **Próximo passo depois do resultado:** o CTA principal é falar no WhatsApp ou agendar uma conversa. O Jotform longo é enviado depois, pela própria equipe.
- **Publicação (decisão do usuário):** **nada é hospedado agora.** A meta é uma versão funcional rodando localmente (`npm run dev`). Hospedagem e domínio ficam para depois.
- **Contatos provisórios do mock-up (decisão do usuário):** e-mail que recebe os leads: bruno.ortolan@gmail.com. WhatsApp: +55 19 98331-2777, com link `wa.me/5519983312777` e mensagem pré-preenchida. Os dois ficam em um arquivo de configuração único, para trocar com facilidade.
- **Agendamento (decisão do usuário):** Google Agenda, para manter tudo no ambiente Google (Agenda, Meet, Gmail). O botão "Agendar conversa" aponta para uma página de agendamento do Google Agenda (*appointment schedule*). Enquanto ela não for criada, o link fica como placeholder configurável.
- **Envio de e-mail no ambiente local:** se houver uma chave de e-mail configurada, o envio é real (Resend ou Gmail SMTP com senha de app). Sem chave, as respostas são gravadas em `leads/*.json` e mostradas no console, para que nenhum lead se perca nos testes.

## 6. O que fica com o construtor
- Stack interna: Next.js (App Router) + TypeScript + Tailwind e componentes próprios.
- Envio de e-mail: via rota de API, com um serviço transacional como o Resend. Em desenvolvimento, as respostas aparecem no console até a chave ser configurada.
- Tipografia, ícones, microinterações e layout responsivo, sempre fiéis à direção A.
- Textos de marketing provisórios, coerentes com os materiais da pasta BIZHUB.
- Arquitetura pronta para i18n (EN) e para uma área logada futura, sem implementá-las agora.
