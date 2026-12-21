// Links e contatos usados em toda a landing page. Ajuste aqui, num lugar só.

/** Sistema em produção. */
export const SYSTEM_URL = 'https://sistema.nexdojo.com.br';

/** Cadastro de academia nova (tela "Criar academia" do próprio sistema). */
export const SIGNUP_URL = `${SYSTEM_URL}/login/register/academy`;

/** Login de quem já é cliente. */
export const LOGIN_URL = `${SYSTEM_URL}/login`;

/**
 * WhatsApp comercial, só dígitos com DDI+DDD (ex.: 5511999999999).
 * TODO: preencher com o número real. Vazio = botões de WhatsApp ficam ocultos.
 */
export const WHATSAPP_NUMBER = '';
export const WHATSAPP_MESSAGE = 'Olá! Quero conhecer o NexDojo para a minha academia.';

export const whatsappUrl = (msg = WHATSAPP_MESSAGE) =>
  WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}` : '';

/** E-mail de contato exibido no rodapé. TODO: confirmar. */
export const CONTACT_EMAIL = 'contato@nexdojo.com.br';

/** Atributos para abrir o sistema em nova aba, mantendo o site aberto. */
export const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** Página da Política de Privacidade (privacidade.html, servida em /privacidade). */
export const PRIVACY_URL = '/privacidade';

/**
 * Dados do controlador na Política de Privacidade (LGPD).
 * TODO: preencher razão social e CNPJ reais. Vazios = a linha não aparece.
 */
export const COMPANY_LEGAL_NAME = '';
export const COMPANY_CNPJ = '';
export const PRIVACY_UPDATED_AT = '21 de dezembro de 2026';
