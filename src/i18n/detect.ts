import { DEFAULT_LANG, matchLanguage, type LangCode } from './languages';

/** Escolha feita pelo visitante no seletor de idioma (fica só no navegador dele). */
export const LANG_STORAGE_KEY = 'nexdojo-site:idioma';

/**
 * Fuso horário → idioma, para quando o idioma do navegador não é um dos do site
 * (ex.: navegador em francês aberto em Buenos Aires vira espanhol). O fuso diz
 * onde o aparelho está sem pedir permissão de localização nem consultar servidor.
 */
const TIMEZONE_HINTS: { lang: LangCode; zones: RegExp }[] = [
  {
    lang: 'pt-BR',
    zones:
      /^America\/(Sao_Paulo|Araguaina|Bahia|Belem|Boa_Vista|Campo_Grande|Cuiaba|Eirunepe|Fortaleza|Maceio|Manaus|Noronha|Porto_Velho|Recife|Rio_Branco|Santarem)$|^Europe\/Lisbon$|^Atlantic\/(Azores|Madeira)$|^Africa\/(Luanda|Maputo)$/,
  },
  {
    lang: 'es',
    zones:
      /^America\/(Argentina\/.+|Buenos_Aires|Cordoba|Mendoza|Mexico_City|Monterrey|Merida|Cancun|Chihuahua|Ciudad_Juarez|Hermosillo|Mazatlan|Matamoros|Ojinaga|Tijuana|Bahia_Banderas|Bogota|Lima|Santiago|Punta_Arenas|Caracas|Montevideo|Asuncion|La_Paz|Guayaquil|Panama|Costa_Rica|Guatemala|Tegucigalpa|El_Salvador|Managua|Santo_Domingo|Havana|Puerto_Rico)$|^Pacific\/(Easter|Galapagos)$|^Europe\/Madrid$|^Atlantic\/Canary$|^Africa\/(Ceuta|Malabo)$/,
  },
];

function fromStorage(): LangCode | null {
  try {
    return matchLanguage(localStorage.getItem(LANG_STORAGE_KEY));
  } catch {
    return null; // navegação privada sem localStorage
  }
}

/** ?lang=en na URL (links compartilhados e páginas alternativas para buscadores). */
function fromUrl(): LangCode | null {
  try {
    return matchLanguage(new URLSearchParams(window.location.search).get('lang'));
  } catch {
    return null;
  }
}

function fromBrowser(): LangCode | null {
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const p of prefs) {
    const m = matchLanguage(p);
    if (m) return m;
  }
  return null;
}

function fromTimezone(): LangCode | null {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
    return TIMEZONE_HINTS.find((h) => h.zones.test(tz))?.lang ?? null;
  } catch {
    return null;
  }
}

/**
 * Ordem: ?lang= na URL (vale só para aquela visita) > escolha salva > idiomas do navegador > fuso horário >
 * inglês para quem é de fora (navegador em outro idioma e fuso não mapeado).
 */
export function detectLanguage(): LangCode {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  return fromUrl() ?? fromStorage() ?? fromBrowser() ?? fromTimezone() ?? (navigator.languages?.length ? 'en' : DEFAULT_LANG);
}

export function saveLanguage(code: LangCode) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, code);
  } catch {
    /* sem localStorage: vale só nesta visita */
  }
}
