import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { TextoLegal } from "@/components/ui/TextoLegal";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a BizHub Business Intelligence coleta, usa e protege os seus dados pessoais.",
};

export default function PrivacidadePage() {
  const { brand, contato } = siteConfig;
  const email = (
    <a href={`mailto:${contato.emailPrivacidade}`}>{contato.emailPrivacidade}</a>
  );
  return (
    <TextoLegal titulo="Política de privacidade" atualizadoEm="1º de dezembro de 2026">
      <p>
        Esta política explica como a <strong>{brand.nome}</strong> (&quot;BizHub&quot;, &quot;nós&quot;) coleta, usa,
        guarda e protege os dados pessoais de quem visita este site e preenche os nossos formulários, em conformidade
        com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, &quot;LGPD&quot;).
      </p>

      <h2>1. Quem é responsável pelos seus dados</h2>
      <p>
        A BizHub é a controladora dos dados pessoais tratados neste site. Para qualquer assunto sobre privacidade,
        inclusive o exercício dos seus direitos, fale com a nossa pessoa encarregada pelo e-mail {email}.
      </p>

      <h2>2. Quais dados coletamos</h2>
      <p>Coletamos apenas os dados que você nos informa e o mínimo necessário para o site funcionar:</p>
      <ul>
        <li>
          <strong>Dados de contato:</strong> nome, empresa, e-mail e WhatsApp, informados nos formulários de
          diagnóstico, contato e concierge.
        </li>
        <li>
          <strong>Respostas do diagnóstico:</strong> estágio do projeto, setor, faixa de faturamento, experiência com
          exportação, adaptação do produto, orçamento e serviços de interesse.
        </li>
        <li>
          <strong>Informações que você escolhe enviar:</strong> mensagens, serviços de concierge desejados e mês
          previsto de chegada aos EUA.
        </li>
        <li>
          <strong>Lista de espera dos Apps:</strong> apenas o seu e-mail.
        </li>
        <li>
          <strong>Dados técnicos de acesso:</strong> endereço IP, data e hora, navegador e página acessada, registrados
          automaticamente pelo provedor de hospedagem para segurança e funcionamento do site.
        </li>
      </ul>
      <p>
        Não pedimos dados sensíveis, como origem racial, saúde, religião ou biometria. Por favor, não os inclua nas
        mensagens.
      </p>

      <h2>3. Para que usamos os seus dados</h2>
      <ul>
        <li>Responder à sua solicitação e indicar o pacote ou serviço mais adequado ao seu momento.</li>
        <li>Entrar em contato por e-mail, WhatsApp ou videochamada para apresentar e negociar a proposta pedida.</li>
        <li>Avisar sobre o lançamento dos Apps BizHub, se você entrou na lista de espera.</li>
        <li>Manter o site seguro, prevenir abusos e corrigir falhas.</li>
      </ul>
      <p>
        Não usamos os seus dados para decisões automatizadas com efeitos jurídicos. A indicação de pacote do
        diagnóstico é apenas uma sugestão inicial, sempre revista em conversa com a nossa equipe.
      </p>

      <h2>4. Bases legais</h2>
      <ul>
        <li>
          <strong>Consentimento</strong> (art. 7º, I, da LGPD), dado ao marcar a caixa de aceite nos formulários.
        </li>
        <li>
          <strong>Procedimentos preliminares a um contrato</strong> pedidos por você (art. 7º, V), como o envio de
          proposta comercial.
        </li>
        <li>
          <strong>Legítimo interesse</strong> (art. 7º, IX), para os registros técnicos de segurança do site.
        </li>
      </ul>

      <h2>5. Com quem compartilhamos</h2>
      <p>Não vendemos nem alugamos os seus dados. Eles são compartilhados somente com:</p>
      <ul>
        <li>
          <strong>Prestadores de tecnologia</strong> que operam o site em nosso nome: a Vercel, que hospeda o site, e o
          Google, que fornece o e-mail pelo qual recebemos os formulários e a agenda de reuniões.
        </li>
        <li>
          <strong>Parceiros de execução</strong>, como contadores, advogados e prestadores de concierge nos EUA, apenas
          quando necessário para prestar um serviço que você contratar e com o seu conhecimento.
        </li>
        <li>
          <strong>Autoridades públicas</strong>, quando exigido por lei ou ordem judicial.
        </li>
      </ul>

      <h2>6. Transferência internacional</h2>
      <p>
        Os servidores da Vercel e do Google ficam fora do Brasil, principalmente nos Estados Unidos. Por isso os seus
        dados são transferidos para outros países, com base no seu consentimento específico (art. 33, VIII, da LGPD)
        e na necessidade de executar procedimentos que você pediu (art. 33, IX). Esses fornecedores adotam padrões de
        segurança reconhecidos internacionalmente.
      </p>

      <h2>7. Por quanto tempo guardamos</h2>
      <ul>
        <li>
          <strong>Contatos que não viram contrato:</strong> até 2 anos após a última interação, para dar continuidade à
          conversa, ou até você pedir a exclusão.
        </li>
        <li>
          <strong>Clientes:</strong> pelo tempo do contrato e pelos prazos exigidos por lei depois dele.
        </li>
        <li>
          <strong>Lista de espera:</strong> até o lançamento dos Apps ou até você pedir para sair.
        </li>
        <li>
          <strong>Registros técnicos:</strong> pelo período de retenção do provedor de hospedagem.
        </li>
      </ul>

      <h2>8. Cookies</h2>
      <p>
        Este site não usa cookies de publicidade, ferramentas de análise de navegação nem rastreadores de terceiros.
        Ao clicar em links externos, como WhatsApp ou Google Agenda, você passa a seguir as políticas de privacidade
        desses serviços.
      </p>

      <h2>9. Segurança</h2>
      <p>
        O site usa conexão criptografada (HTTPS), e o acesso aos dados recebidos é restrito à nossa equipe. Nenhum
        sistema é totalmente imune a incidentes; se ocorrer algum que possa causar risco relevante a você,
        comunicaremos os titulares afetados e a Autoridade Nacional de Proteção de Dados (ANPD), como determina a lei.
      </p>

      <h2>10. Seus direitos</h2>
      <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
      <ul>
        <li>confirmação de que tratamos os seus dados e acesso a eles;</li>
        <li>correção de dados incompletos, inexatos ou desatualizados;</li>
        <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei;</li>
        <li>portabilidade dos dados a outro fornecedor;</li>
        <li>eliminação dos dados tratados com base no consentimento;</li>
        <li>informação sobre com quem compartilhamos os seus dados;</li>
        <li>revogação do consentimento.</li>
      </ul>
      <p>
        Para isso, escreva para {email}. Responderemos em até 15 dias. Você também pode apresentar reclamação à ANPD
        (gov.br/anpd).
      </p>

      <h2>11. Crianças e adolescentes</h2>
      <p>
        O site é voltado a empresas e profissionais e não se destina a menores de 18 anos. Não coletamos
        intencionalmente dados de crianças ou adolescentes.
      </p>

      <h2>12. Alterações</h2>
      <p>
        Podemos atualizar esta política para refletir mudanças nos nossos serviços ou na lei. A versão vigente é
        sempre a publicada nesta página, com a data da última atualização no topo. Veja também os nossos{" "}
        <Link href="/termos">Termos de uso</Link>.
      </p>
    </TextoLegal>
  );
}
