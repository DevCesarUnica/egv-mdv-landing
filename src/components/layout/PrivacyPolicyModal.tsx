import { Modal } from "@/components/ui/Modal";
import { siteConfig } from "@/config/site";

interface PrivacyPolicyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ open, onClose }: PrivacyPolicyModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Política de Privacidade">
      <div className="flex flex-col gap-5 text-sm leading-relaxed text-navy-900/70">
        <p>
          A MDV Soluções, pessoa jurídica de direito privado, com sede em Belo Horizonte/MG, inscrita no CNPJ nº{" "}
          {siteConfig.cnpj}, leva a sério a sua privacidade e zela pela segurança e proteção dos dados de seus
          clientes, parceiros, fornecedores e usuários ("Usuários" ou "você") dos canais digitais, incluindo o site{" "}
          <a
            href="http://mdvsolucoes.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-accent underline"
          >
            http://mdvsolucoes.com.br/
          </a>
          , aplicativos e demais plataformas de atendimento ("Loja").
        </p>
        <p>
          Esta Política de Privacidade tem como objetivo informá-lo sobre como utilizamos, tratamos e divulgamos os
          dados pessoais coletados durante a sua navegação na Loja e durante a sua interação conosco. Ao acessar a
          Loja, enviar comunicações ou fornecer qualquer tipo de dado pessoal, você declara estar ciente e de acordo
          com os termos aqui estabelecidos.
        </p>

        <section className="flex flex-col gap-2">
          <h4 className="font-display text-base font-bold text-navy-900">1. Definições</h4>
          <p>
            <strong className="text-navy-900">Dados Pessoais:</strong> Informações que identificam ou podem
            identificar uma pessoa física, como nome, CPF, data de nascimento, endereço IP, etc.
          </p>
          <p>
            <strong className="text-navy-900">Dados Pessoais Sensíveis:</strong> Dados que revelem origem racial ou
            étnica, convicções religiosas, opiniões políticas, filiação sindical, dados de saúde, vida sexual,
            genéticos ou biométricos.
          </p>
          <p>
            <strong className="text-navy-900">Tratamento de Dados Pessoais:</strong> Toda operação com dados, como
            coleta, armazenamento, uso, compartilhamento, exclusão, etc.
          </p>
          <p>
            <strong className="text-navy-900">Leis de Proteção de Dados:</strong> Lei nº 13.709/18 (Lei Geral de
            Proteção de Dados – LGPD) e demais normas aplicáveis.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h4 className="font-display text-base font-bold text-navy-900">2. Coleta de Dados Pessoais</h4>
          <div className="flex flex-col gap-1.5">
            <p className="font-semibold text-navy-900">A) Fornecidos por você:</p>
            <ul className="list-disc pl-5">
              <li>Nome, sobrenome, telefone, e-mail, endereço, cidade, Estado.</li>
              <li>Informações inseridas em formulários de contato, atendimento ou contratação de serviços.</li>
            </ul>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="font-semibold text-navy-900">B) Coletados automaticamente:</p>
            <ul className="list-disc pl-5">
              <li>Endereço IP, localização, tipo de navegador, idioma, dispositivo utilizado.</li>
              <li>Informações de navegação, como páginas visitadas, tempo de acesso, cliques e interações.</li>
              <li>Cookies, web beacons e tecnologias similares.</li>
            </ul>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="font-semibold text-navy-900">C) Dados Anônimos ou Agregados:</p>
            <ul className="list-disc pl-5">
              <li>Utilizamos dados anonimizados para análises estatísticas e melhorias de navegação.</li>
            </ul>
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <h4 className="font-display text-base font-bold text-navy-900">3. Uso dos Dados Pessoais</h4>
          <p>Utilizamos os dados coletados para as seguintes finalidades:</p>
          <ul className="list-disc pl-5">
            <li>Processar e viabilizar serviços contratados</li>
            <li>Atendimento e suporte ao cliente</li>
            <li>Marketing, comunicação e personalização de ofertas</li>
            <li>Segurança e prevenção de fraudes</li>
            <li>Cumprimento de obrigações legais e regulatórias</li>
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h4 className="font-display text-base font-bold text-navy-900">4. Cookies</h4>
          <p>
            Utilizamos cookies e tecnologias similares para melhorar a experiência de navegação, personalizar
            conteúdo e analisar o tráfego. Você pode desabilitar os cookies nas configurações do seu navegador,
            porém isso pode afetar algumas funcionalidades do site.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h4 className="font-display text-base font-bold text-navy-900">5. Direitos do Usuário</h4>
          <p>Em conformidade com a LGPD, você tem o direito de solicitar:</p>
          <ul className="list-disc pl-5">
            <li>Acesso aos seus dados pessoais</li>
            <li>Correção de dados incompletos, inexatos ou desatualizados</li>
            <li>Exclusão dos dados desnecessários ou excessivos</li>
            <li>Revogação do consentimento a qualquer momento</li>
            <li>Portabilidade dos dados a outro fornecedor</li>
          </ul>
        </section>

        <section className="flex flex-col gap-2 rounded-2xl bg-navy-900/5 p-4">
          <h4 className="font-display text-base font-bold text-navy-900">Contato</h4>
          <p>Para exercer seus direitos ou esclarecer dúvidas sobre esta Política, entre em contato:</p>
          <a href={`mailto:${siteConfig.email}`} className="font-semibold text-blue-accent">
            {siteConfig.email}
          </a>
        </section>

        <p className="text-xs text-navy-900/40">MDV Soluções — CNPJ {siteConfig.cnpj}</p>
      </div>
    </Modal>
  );
}
