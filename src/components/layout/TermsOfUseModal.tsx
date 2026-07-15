import { Modal } from "@/components/ui/Modal";
import { siteConfig } from "@/config/site";

interface TermsOfUseModalProps {
  open: boolean;
  onClose: () => void;
}

export function TermsOfUseModal({ open, onClose }: TermsOfUseModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Termos de Uso">
      <div className="flex flex-col gap-5 text-sm leading-relaxed text-navy-900/70">
        <p className="text-xs font-semibold uppercase tracking-wide text-navy-900/40">Vigência: Janeiro de 2026</p>

        <p>
          Bem-vindo ao site da MDV Soluções. Ao acessar e utilizar este site, você concorda com os presentes Termos
          de Uso. Leia-os com atenção antes de continuar.
        </p>

        <section className="flex flex-col gap-2">
          <h4 className="font-display text-base font-bold text-navy-900">1. Aceite dos Termos</h4>
          <p>
            Ao utilizar nosso site, você declara ter lido, compreendido e concordado com todos os termos e
            condições aqui estabelecidos. Caso não concorde, por favor, não utilize nossos serviços digitais.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h4 className="font-display text-base font-bold text-navy-900">2. Uso do Site</h4>
          <ul className="list-disc pl-5">
            <li>O uso do site é permitido exclusivamente para finalidades legais e legítimas.</li>
            <li>
              É proibido qualquer uso indevido, como tentativas de acesso não autorizado, disseminação de vírus ou
              conteúdo malicioso.
            </li>
            <li>Não é permitido reproduzir, distribuir ou modificar qualquer conteúdo sem autorização prévia por escrito.</li>
            <li>Nos reservamos o direito de suspender ou encerrar o acesso em caso de violação destes termos.</li>
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h4 className="font-display text-base font-bold text-navy-900">3. Propriedade Intelectual</h4>
          <p>
            Todo o conteúdo disponibilizado neste site — incluindo textos, imagens, logotipos, layout, código-fonte
            e materiais visuais — é de propriedade exclusiva da MDV Soluções e está protegido pela legislação de
            propriedade intelectual vigente. A reprodução não autorizada é expressamente proibida.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h4 className="font-display text-base font-bold text-navy-900">4. Responsabilidade</h4>
          <p>A MDV Soluções não se responsabiliza por:</p>
          <ul className="list-disc pl-5">
            <li>Danos decorrentes do mau uso do site por parte do usuário.</li>
            <li>Indisponibilidade temporária do serviço por motivos de manutenção ou falhas técnicas.</li>
            <li>Conteúdo de sites de terceiros acessados por links presentes em nossa plataforma.</li>
            <li>Imprecisões em informações fornecidas por terceiros.</li>
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h4 className="font-display text-base font-bold text-navy-900">5. Alterações nos Termos</h4>
          <p>
            A MDV Soluções reserva-se o direito de alterar estes Termos de Uso a qualquer momento, sem aviso prévio.
            As alterações entram em vigor imediatamente após a publicação. Recomendamos que você revise
            periodicamente esta página.
          </p>
        </section>

        <section className="flex flex-col gap-2 rounded-2xl bg-navy-900/5 p-4">
          <h4 className="font-display text-base font-bold text-navy-900">Contato</h4>
          <p>Em caso de dúvidas sobre estes Termos de Uso, entre em contato conosco:</p>
          <a href={`mailto:${siteConfig.email}`} className="font-semibold text-blue-accent">
            {siteConfig.email}
          </a>
        </section>

        <p className="text-xs text-navy-900/40">MDV Soluções — CNPJ {siteConfig.cnpj}</p>
      </div>
    </Modal>
  );
}
