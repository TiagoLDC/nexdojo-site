import type { ReactNode } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import Navbar from './sections/Navbar';
import Footer from './sections/Footer';
import FloatingLayer from './components/FloatingLayer';
import {
  COMPANY_CNPJ,
  COMPANY_LEGAL_NAME,
  CONTACT_EMAIL,
  PRIVACY_UPDATED_AT,
  SYSTEM_URL,
} from './config';

const SECTIONS: { id: string; title: string; body: ReactNode }[] = [
  {
    id: 'quem-somos',
    title: '1. Quem somos',
    body: (
      <>
        <p>
          O <strong>NexDojo</strong> é um sistema de gestão para academias de Jiu-Jitsu e artes marciais. Esta
          política explica como tratamos dados pessoais neste site institucional (<strong>nexdojo.com.br</strong>),
          de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, “LGPD”).
        </p>
        {(COMPANY_LEGAL_NAME || COMPANY_CNPJ) && (
          <p>
            Controlador: <strong>{COMPANY_LEGAL_NAME}</strong>
            {COMPANY_CNPJ && <> · CNPJ {COMPANY_CNPJ}</>}.
          </p>
        )}
        <p>
          Contato para assuntos de privacidade: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    id: 'escopo',
    title: '2. A que esta política se aplica',
    body: (
      <>
        <p>
          Esta política cobre apenas a navegação neste site. O uso do sistema em{' '}
          <a href={SYSTEM_URL}>{SYSTEM_URL.replace('https://', '')}</a> é regido pelos Termos de Responsabilidade
          aceitos no cadastro.
        </p>
        <p>
          Dentro do sistema, cada <strong>academia é a controladora</strong> dos dados dos seus alunos,
          responsáveis, instrutores e colaboradores. O NexDojo atua como <strong>operador</strong>: armazena e
          processa esses dados em nome da academia, só para prestar o serviço contratado.
        </p>
      </>
    ),
  },
  {
    id: 'dados',
    title: '3. Quais dados coletamos neste site',
    body: (
      <>
        <p>
          O site não tem formulários de cadastro: a criação de conta acontece no próprio sistema. Ao navegar por
          aqui, podem ser tratados:
        </p>
        <ul>
          <li>
            <strong>Registros de acesso</strong> do servidor: endereço IP, data e hora, página acessada e
            identificação do navegador.
          </li>
          <li>
            <strong>Dados que você nos envia</strong> ao entrar em contato por WhatsApp ou e-mail, como nome,
            telefone, e-mail e informações sobre a sua academia.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'cookies',
    title: '4. Cookies e armazenamento local',
    body: (
      <>
        <p>
          Este site <strong>não usa cookies de publicidade, de análise ou de rastreamento</strong>. A única
          informação guardada no seu navegador é a data em que você fechou o aviso de cookies (no armazenamento
          local, o <em>localStorage</em>), para que ele não apareça de novo. Ela não é enviada a nós nem a
          terceiros, e você pode apagá-la limpando os dados de navegação.
        </p>
        <p>Alguns serviços de terceiros são acionados durante a navegação:</p>
        <ul>
          <li>
            <strong>Google Fonts</strong>: as fontes do site são carregadas dos servidores do Google, que recebem o
            seu endereço IP para entregar os arquivos.
          </li>
          <li>
            <strong>WhatsApp</strong>: só quando você clica no botão de contato. A partir daí vale a política de
            privacidade do WhatsApp.
          </li>
        </ul>
        <p>
          Se passarmos a usar cookies não essenciais, este aviso e esta política serão atualizados e pediremos o
          seu consentimento antes.
        </p>
      </>
    ),
  },
  {
    id: 'finalidades',
    title: '5. Para que usamos os dados e com qual base legal',
    body: (
      <ul>
        <li>
          <strong>Manter o site no ar e seguro</strong> (registros de acesso): cumprimento de obrigação legal,
          pois o Marco Civil da Internet (Lei nº 12.965/2014, art. 15) exige a guarda desses registros, e legítimo
          interesse na prevenção de fraudes e ataques.
        </li>
        <li>
          <strong>Responder ao seu contato e apresentar o NexDojo</strong>: procedimentos preliminares a um
          contrato, a seu pedido (LGPD, art. 7º, V).
        </li>
      </ul>
    ),
  },
  {
    id: 'compartilhamento',
    title: '6. Compartilhamento',
    body: (
      <>
        <p>
          <strong>Não vendemos nem alugamos dados pessoais.</strong> Os dados podem ser tratados por fornecedores
          que nos ajudam a operar o site, como a empresa de hospedagem do servidor, sempre limitados a essa
          finalidade.
        </p>
        <p>Também podemos fornecê-los a autoridades quando houver ordem judicial ou obrigação legal.</p>
      </>
    ),
  },
  {
    id: 'retencao',
    title: '7. Por quanto tempo guardamos',
    body: (
      <ul>
        <li>
          <strong>Registros de acesso</strong>: pelo menos 6 meses, como exige o Marco Civil da Internet, e depois
          são descartados.
        </li>
        <li>
          <strong>Conversas e contatos comerciais</strong>: enquanto houver relação comercial ou interesse em
          retomá-la, ou até você pedir a exclusão.
        </li>
      </ul>
    ),
  },
  {
    id: 'seguranca',
    title: '8. Segurança',
    body: (
      <p>
        O site e o sistema funcionam somente com conexão criptografada (HTTPS). Adotamos medidas técnicas e
        administrativas para proteger os dados contra acessos não autorizados, perda ou alteração. No sistema,
        cada pessoa acessa com login próprio, vê só o que o seu perfil permite, e as alterações importantes ficam
        registradas.
      </p>
    ),
  },
  {
    id: 'direitos',
    title: '9. Seus direitos',
    body: (
      <>
        <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
        <ul>
          <li>confirmação de que tratamos os seus dados e acesso a eles;</li>
          <li>correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade;</li>
          <li>portabilidade dos dados a outro fornecedor;</li>
          <li>informação sobre com quem compartilhamos os seus dados;</li>
          <li>revogação do consentimento, quando ele for a base do tratamento.</li>
        </ul>
        <p>
          Para exercer esses direitos, escreva para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Se os
          seus dados estiverem no sistema de uma academia, o pedido também pode ser feito diretamente à academia,
          que é a controladora. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
      </>
    ),
  },
  {
    id: 'alteracoes',
    title: '10. Alterações desta política',
    body: (
      <p>
        Podemos atualizar esta política para refletir mudanças no site ou na lei. A data da última atualização
        fica sempre no topo da página.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <div className="site-bg min-h-screen relative">
      <div className="grain" />
      <Navbar home={false} />

      <main className="relative pt-[132px] pb-24">
        <div className="grid-lines" />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <a href="/" className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink-3 hover:text-ink">
            <ArrowLeft size={16} /> Voltar ao site
          </a>

          <div className="mt-8 flex items-center gap-3">
            <span className="icon-chip">
              <ShieldCheck size={20} />
            </span>
            <p className="eyebrow">LGPD · Privacidade</p>
          </div>
          <h1 className="display mt-5 text-[48px] sm:text-[64px] text-ink">
            Política de <span className="accent-text">Privacidade</span>
          </h1>
          <p className="mt-4 text-[14px] text-ink-4">Última atualização: {PRIVACY_UPDATED_AT}</p>

          {/* Sumário */}
          <nav aria-label="Sumário" className="mt-10 card !transform-none p-6">
            <p className="eyebrow !text-ink-4 mb-3">Nesta página</p>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-[14px] text-ink-3 hover:text-ink">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="prose-legal">
            {SECTIONS.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </main>

      <Footer />
      <FloatingLayer />
    </div>
  );
}
