import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { TextoLegal } from "@/components/ui/TextoLegal";

export const metadata: Metadata = { title: "Política de privacidade" };

export default function PrivacidadePage() {
  const { brand, contato } = siteConfig;
  return (
    <TextoLegal titulo="Política de privacidade">
      <p>
        Esta política explica como a {brand.razaoSocial} (&quot;BizHub&quot;) coleta e usa dados pessoais neste site, em
        conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).
      </p>
      <h2>Quais dados coletamos</h2>
      <ul>
        <li>Dados de contato informados nos formulários: nome, empresa, e-mail e WhatsApp.</li>
        <li>Respostas do diagnóstico, sobre o perfil e o momento da sua empresa.</li>
        <li>Mensagens e preferências enviadas pelos formulários de contato, concierge e lista de espera.</li>
      </ul>
      <h2>Para que usamos</h2>
      <ul>
        <li>Responder à sua solicitação e indicar o serviço mais adequado.</li>
        <li>Entrar em contato sobre a proposta comercial solicitada.</li>
        <li>Avisar sobre o lançamento dos Apps BizHub, se você entrou na lista de espera.</li>
      </ul>
      <h2>Base legal e consentimento</h2>
      <p>
        Tratamos seus dados com base no seu consentimento, dado ao marcar a caixa nos formulários, e para executar
        procedimentos preliminares a um contrato solicitado por você.
      </p>
      <h2>Compartilhamento</h2>
      <p>Não vendemos seus dados. Eles podem ser compartilhados com parceiros apenas quando necessário para prestar o serviço que você contratar.</p>
      <h2>Seus direitos</h2>
      <p>
        Você pode pedir acesso, correção ou exclusão dos seus dados, ou revogar o consentimento, a qualquer momento, pelo e-mail{" "}
        <a href={`mailto:${contato.email}`} className="text-brand">{contato.email}</a>.
      </p>
    </TextoLegal>
  );
}
