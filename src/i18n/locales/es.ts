// Español. Mismas claves que pt-BR.ts (idioma de referencia); ver las notas de marcado allí.
import type { Messages } from './pt-BR';

const es: Messages = {
  meta: {
    title: 'NexDojo — Sistema de gestión para academias de Jiu-Jitsu y artes marciales',
    description:
      'Alumnos, asistencias, graduaciones, mensualidades y torniquete con reconocimiento facial en un solo lugar. NexDojo organiza tu academia de BJJ y artes marciales. Pruébalo gratis.',
  },

  language: {
    label: 'Idioma',
    choose: 'Elegir idioma',
  },

  nav: {
    links: {
      porDentro: 'Por dentro',
      funcionalidades: 'Funciones',
      catraca: 'Torniquete facial',
      portal: 'Portal del alumno',
      comoFunciona: 'Cómo funciona',
      faq: 'Preguntas',
    },
    login: 'Entrar',
    trial: 'Probar gratis',
    homeAria: 'NexDojo — inicio',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
  },

  hero: {
    pillShort: 'Gestión para Jiu-Jitsu y artes marciales',
    pillFull: 'Gestión completa para Jiu-Jitsu y artes marciales',
    title: 'Menos planillas.\nMás [[tatami.]]',
    lead:
      'Alumnos, asistencias, graduaciones, mensualidades y torniquete con reconocimiento facial en un solo sistema. NexDojo se encarga de la parte aburrida para que vuelvas a hacer lo que amas: **dar clases**.',
    cta: 'Crear mi academia gratis',
    secondary: 'Ver funciones',
    checks: ['Sin tarjeta de crédito', 'Listo en minutos', '100% online, en la PC y en el celular'],
    shotAlt: 'Informes de NexDojo: alumnos activos, asistencias por día y alumnos por cinturón',
    cardAccessTitle: 'Acceso permitido',
    cardAccessText: 'Torniquete · reconocimiento facial',
    cardPaidTitle: 'Mensualidad pagada',
    cardPaidText: 'Alumno reactivado automáticamente',
  },

  modalities: {
    aria: 'Artes marciales atendidas',
    eyebrow: 'Hecho para academias de',
    items: [
      'Jiu-Jitsu',
      'Judo',
      'Muay Thai',
      'MMA',
      'Karate',
      'Boxeo',
      'Taekwondo',
      'Kickboxing',
      'Lucha',
      'Capoeira',
      'Kung Fu',
      'Jiu-Jitsu Infantil',
    ],
  },

  pains: {
    eyebrow: 'El problema',
    title: '¿Tu academia todavía | funciona a [[la improvisada?]]',
    lead:
      'Planillas, cuadernos, grupos de WhatsApp y memoria. Funciona hasta que la academia crece, y entonces el tiempo del tatami se va en lo administrativo.',
    items: [
      {
        before: 'Una mensualidad atrasada que nadie notó',
        after: 'Vencimientos a la vista, aviso automático y bloqueo en el torniquete de quien está atrasado.',
      },
      {
        before: 'Lista de asistencia en un cuaderno',
        after: 'Check-in por código QR o reconocimiento facial. Cada entrenamiento cuenta, sin papel.',
      },
      {
        before: 'Graduación decidida con un “creo que ya está listo”',
        after: 'Historial de cinturones y grados, horas de entrenamiento y quién está apto para graduarse.',
      },
    ],
  },

  showcase: {
    eyebrow: 'Por dentro del sistema',
    title: 'Mira NexDojo | [[en acción.]]',
    lead:
      'Pantallas reales del sistema, con una academia de demostración y datos ficticios. Esto es lo que usarás en el día a día. La interfaz del sistema está en portugués.',
    clips: [
      {
        title: 'Asistencia en segundos',
        text: 'Escribe el nombre, confirma y listo: la asistencia entra en la lista del día y cuenta para la graduación.',
      },
      {
        title: 'Ficha completa del alumno',
        text: 'Búsqueda instantánea y ficha con datos personales, contacto, emergencia, responsable y acceso.',
      },
      {
        title: 'Mensualidades bajo control',
        text: 'Quién está vencido, quién vence esta semana y cobro por WhatsApp en un clic.',
      },
    ],
    moreShots: 'Más pantallas',
    shots: ['Panel de la academia', 'Informes y gráficos', 'Lista de alumnos', 'Presentes del día'],
    mobileEyebrow: 'También en el celular',
    mobileTitle: 'Toda la academia [[en tu bolsillo.]]',
    mobileText:
      'Toma asistencia en el tatami, revisa quién está al día y consulta cualquier alumno desde el celular, sin instalar ninguna aplicación.',
    mobile: ['Panel', 'Asistencia', 'Alumnos'],
    zoom: 'Ampliar: {title}',
    shotAlt: 'NexDojo — {title}',
    mobileAlt: 'NexDojo en el celular — {title}',
    videoAria: 'Demostración del sistema NexDojo',
    close: 'Cerrar',
  },

  features: {
    eyebrow: 'Funciones',
    title: 'Todo lo que tu academia | necesita. [[En un solo lugar.]]',
    lead:
      'Desde la primera clase del alumno hasta el cinturón negro: NexDojo acompaña todo el recorrido y organiza la gestión detrás de él.',
    items: [
      {
        title: 'Registro de alumnos',
        text: 'Ficha completa con foto, contactos, datos médicos, plan e historial. Inscripción online con un enlace exclusivo de tu academia.',
      },
      {
        title: 'Asistencia sin papel',
        text: 'Check-in por código QR en segundos. Faltas, justificaciones y frecuencia de cada alumno registradas solas.',
      },
      {
        title: 'Graduaciones y cinturones',
        text: 'Cinturones y grados configurables, fecha de la última graduación y horas de entrenamiento para decidir con criterio.',
      },
      {
        title: 'Mensualidades',
        text: 'Planes, vencimientos e informe de quién pagó y quién debe. Inactivación y reactivación automáticas.',
      },
      {
        title: 'Clases y calendario',
        text: 'Horarios, grupos por modalidad y calendario de eventos visible para alumnos y equipo.',
      },
      {
        title: 'Comunicados',
        text: 'Avisos para toda la academia directamente en el sistema, sin perderse en el grupo de WhatsApp.',
      },
      {
        title: 'Chat interno',
        text: 'Conversación entre alumno, profesor y recepción dentro de NexDojo, con todo registrado.',
      },
      {
        title: 'Inventario y kimonos',
        text: 'Control de productos de la tienda y préstamo de kimonos: quién lo llevó, cuándo y si lo devolvió.',
      },
      {
        title: 'Informes',
        text: 'Asistencia, mensualidades, alumnos inactivados y crecimiento de la academia en pocos clics.',
      },
      {
        title: 'Equipo y permisos',
        text: 'Administrador, instructor, colaborador y alumno, cada uno viendo solo lo que necesita. Registro de todo lo que se modificó.',
      },
      {
        title: 'Padres y responsables',
        text: 'El responsable tiene su propio acceso para seguir las asistencias y pagar la mensualidad de sus hijos.',
      },
      {
        title: 'Notificaciones automáticas',
        text: 'Recordatorios de vencimiento y avisos configurables por academia. El sistema cobra, no tú.',
      },
    ],
  },

  turnstile: {
    eyebrow: 'Destacado · Control de acceso',
    title: 'El torniquete que | [[cobra por ti.]]',
    lead:
      'NexDojo se comunica con el torniquete de reconocimiento facial de la academia. Quien está al día entra; quien se atrasó más allá del límite se queda afuera hasta ponerse al día. Sin situaciones incómodas en la recepción.',
    points: [
      {
        title: 'Entrada con el rostro',
        text: 'El alumno mira el torniquete y entra. Sin tarjeta, sin contraseña, sin fila en la recepción.',
      },
      {
        title: 'Moroso no pasa',
        text: '¿Mensualidad vencida más allá del plazo que definiste? El torniquete bloquea solo.',
      },
      {
        title: 'Pagó, entra',
        text: 'Registrado el pago, el acceso vuelve al instante. Nadie tiene que acordarse de desbloquear.',
      },
      {
        title: 'Se integra con lo que ya tienes',
        text: 'Compatible con torniquetes de reconocimiento facial e integración con Secullum Academia.',
      },
    ],
    mock: {
      device: 'Torniquete · Entrada 01',
      online: 'En línea',
      welcome: '¡Bienvenido, João!',
      status: 'Mensualidad al día · Cinturón azul',
      stats: ['Entradas hoy', 'Permitidos', 'Bloqueados'],
    },
  },

  portal: {
    eyebrow: 'Portal del alumno',
    title: 'Tu alumno también | [[entra al equipo.]]',
    lead:
      'Cada alumno (y cada responsable, en el caso de los más pequeños) tiene su propio acceso desde el celular. Menos preguntas en la recepción, más compromiso en el tatami.',
    items: [
      'Inscripción online con el enlace de la academia, con tu aprobación',
      'Historial de asistencias y horas de entrenamiento',
      'Cinturón, grados y evolución siempre a la vista',
      'Mensualidad y vencimiento en la palma de la mano',
      'Justificación de faltas enviada por el propio alumno',
      'Comunicados y chat con la academia',
    ],
    note: 'Funciona en el navegador del celular: nada que instalar.',
    phoneAlt: 'Portal del alumno en NexDojo: ID digital con código QR, cinturón y entrenamientos del mes',
  },

  highlights: [
    { value: '100%', label: 'online, en la computadora y en el celular' },
    { value: '5', label: 'perfiles de acceso: admin, instructor, colaborador, alumno y responsable' },
    { value: '0', label: 'instalación: se abre en el navegador y listo' },
    { value: '24h', label: 'al día en línea, accede desde cualquier lugar' },
  ],

  evolution: {
    eyebrow: 'El diferencial de NexDojo',
    title: 'Un sistema que evoluciona | con [[tu academia.]]',
    lead:
      'NexDojo no es un software detenido en el tiempo. Pasa por revisiones constantes, y quienes lo usan en el tatami ayudan a decidir lo que viene: tu academia puede sugerir cambios para que el sistema se adapte a tu forma de trabajar.',
    stepLabel: 'PASO {n}',
    steps: [
      {
        title: 'Tú sugieres',
        text: '¿Echas de menos algo en el día a día de la academia? Envía tu sugerencia directamente desde el panel de NexDojo.',
      },
      {
        title: 'Lo evaluamos contigo',
        text: 'Entendemos cómo funciona tu academia y diseñamos la mejor forma de resolverlo.',
      },
      {
        title: 'Llega al sistema',
        text: 'La mejora entra en NexDojo para todas las academias, sin instalar nada y sin detener tu día.',
      },
    ],
    badge: 'Revisiones constantes',
    count: '250+',
    countText: 'actualizaciones publicadas desde el lanzamiento, en abril de 2026.',
    autoText: 'Cada mejora llega a todos automáticamente: basta con abrir el sistema.',
    panel:
      '**Sugerencias directo desde el panel.** Dentro de NexDojo, envías tu idea en pocos clics y sigues la respuesta de nuestro equipo.',
    newsTitle: 'Novedades recientes',
    changelog: [
      { when: 'Dic/2026', text: 'Inactivación automática de quien atrasa la mensualidad, con el plazo que la academia elija' },
      { when: 'Dic/2026', text: 'Mensualidad controlada en NexDojo o en Secullum Academia, alumno por alumno' },
      { when: 'Oct/2026', text: 'Integración con torniquete de reconocimiento facial' },
      { when: 'Sep/2026', text: 'Permiso para que el instructor consulte la lista de alumnos' },
    ],
    note: 'Varias de estas mejoras nacieron de conversaciones con academias que usan NexDojo en el día a día.',
  },

  how: {
    eyebrow: 'Cómo funciona',
    title: 'Del registro al primer | entrenamiento en [[3 pasos.]]',
    steps: [
      {
        title: 'Crea tu academia',
        text: 'Nombre, logo y un e-mail de administrador. En pocos minutos el panel está en línea, sin instalar nada.',
      },
      {
        title: 'Trae a tus alumnos',
        text: 'Regístralos en la recepción o envía el enlace de inscripción de la academia: el alumno lo completa, tú apruebas.',
      },
      {
        title: 'Vuelve al tatami',
        text: 'Asistencia, mensualidad y graduación pasan a organizarse solas. Tú lo sigues desde el panel.',
      },
    ],
    cta: 'Empieza ahora, es gratis',
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: '¿Te quedó alguna [[duda?]]',
    items: [
      {
        q: '¿Necesito instalar algo?',
        a: 'No. NexDojo funciona directamente en el navegador, en la computadora, tablet o celular. Tú, tu equipo y tus alumnos solo necesitan internet.',
      },
      {
        q: '¿Sirve solo para Jiu-Jitsu?',
        a: 'NexDojo nació en el tatami de BJJ, pero atiende cualquier arte marcial: Judo, Muay Thai, Karate, MMA, Boxeo, Taekwondo y otras. Cinturones, grados y modalidades son configurables.',
      },
      {
        q: '¿Cómo se registran mis alumnos?',
        a: 'Puedes registrarlos en la recepción o compartir el enlace de inscripción de tu academia. El alumno completa sus propios datos (incluida la foto y el responsable, si es menor) y tú solo apruebas.',
      },
      {
        q: '¿El torniquete facial es obligatorio?',
        a: 'No. El torniquete es un módulo opcional que activas en la configuración cuando quieras. Sin él, la asistencia funciona por código QR normalmente.',
      },
      {
        q: '¿Qué pasa con quien atrasa la mensualidad?',
        a: 'Tú decides. Puedes definir con cuántos días de atraso el alumno queda inactivo y bloqueado en el torniquete. Cuando se registra el pago, vuelve a quedar activo automáticamente. Si prefieres, déjalo desactivado.',
      },
      {
        q: '¿Puedo pedir una función nueva?',
        a: 'Puedes y debes. La sugerencia se envía desde el propio panel de NexDojo. El sistema pasa por revisiones constantes, y las sugerencias de las academias se evalúan junto con quien las pidió. Varias funciones recientes nacieron así. Cuando una mejora entra, te llega automáticamente, sin instalar nada.',
      },
      {
        q: '¿Mis datos están seguros?',
        a: 'Cada persona accede con su propio usuario y contraseña y ve solo lo que su perfil permite. Todo cambio importante queda registrado en el log del sistema, y los elementos eliminados van a una papelera antes de desaparecer.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: 'Puedes crear tu academia y probarla sin tarjeta de crédito. Para conocer los planes, habla con nosotros: armamos la propuesta según el tamaño de tu academia.',
      },
    ],
  },

  finalCta: {
    eyebrow: 'OSS!',
    title: '¿Vamos a organizar\ntu [[academia?]]',
    lead:
      'Crea tu cuenta ahora y descubre en pocos minutos cómo NexDojo cambia la rutina de la recepción, de los profesores y de los alumnos.',
    cta: 'Probar gratis ahora',
    whatsapp: 'Hablar con nosotros',
    small: 'Sin tarjeta de crédito · Listo en minutos · Soporte por WhatsApp y e-mail',
  },

  footer: {
    tagline: 'Sistema de gestión para academias de Jiu-Jitsu y artes marciales. Hecho por quien vive el tatami.',
    product: 'Producto',
    access: 'Acceso',
    contact: 'Contacto',
    links: {
      porDentro: 'Por dentro del sistema',
      funcionalidades: 'Funciones',
      catraca: 'Torniquete facial',
      portal: 'Portal del alumno',
      evolucao: 'Sugiere mejoras',
      comoFunciona: 'Cómo funciona',
      signup: 'Crear academia',
      login: 'Entrar al sistema',
      faq: 'Preguntas frecuentes',
      privacy: 'Política de Privacidad',
    },
    rights: 'Todos los derechos reservados.',
    slogan: 'Menos planillas · Más tatami',
  },

  cookies: {
    aria: 'Aviso de cookies',
    title: 'Tu privacidad importa',
    text:
      'Este sitio no usa cookies de publicidad ni de rastreo. Solo guardamos tus elecciones (este aviso y el idioma) en tu navegador. Más información en nuestra {link}.',
    link: 'Política de Privacidad',
    ok: 'Entendido',
  },

  whatsapp: {
    message: '¡Hola! Quiero conocer NexDojo para mi academia.',
    label: 'Habla con nosotros por WhatsApp',
    tip: '¡Habla con nosotros!',
    emailSubject: 'Quiero conocer NexDojo',
  },

  privacy: {
    metaTitle: 'Política de Privacidad — NexDojo',
    metaDescription: 'Cómo NexDojo trata los datos personales en el sitio nexdojo.com.br, de acuerdo con la LGPD de Brasil.',
    back: 'Volver al sitio',
    eyebrow: 'LGPD · Privacidad',
    title: 'Política de [[Privacidad]]',
    updated: 'Última actualización: {date}',
    translationNote:
      'Esta es una traducción ofrecida por conveniencia. En caso de divergencia, prevalece la versión en portugués.',
    tocAria: 'Índice',
    tocTitle: 'En esta página',
    sections: [
      {
        title: '1. Quiénes somos',
        blocks: [
          '**NexDojo** es un sistema de gestión para academias de Jiu-Jitsu y artes marciales. Esta política explica cómo tratamos los datos personales en este sitio institucional (**nexdojo.com.br**), de acuerdo con la Ley General de Protección de Datos de Brasil (Ley nº 13.709/2018, “LGPD”).',
          'Contacto para asuntos de privacidad: {email}.',
        ],
      },
      {
        title: '2. A qué se aplica esta política',
        blocks: [
          'Esta política cubre solo la navegación en este sitio. El uso del sistema en {system} se rige por los Términos de Responsabilidad aceptados en el registro.',
          'Dentro del sistema, cada **academia es la responsable** (controladora) de los datos de sus alumnos, responsables, instructores y colaboradores. NexDojo actúa como **encargado** (operador): almacena y procesa esos datos en nombre de la academia, solo para prestar el servicio contratado.',
        ],
      },
      {
        title: '3. Qué datos recopilamos en este sitio',
        blocks: [
          'El sitio no tiene formularios de registro: la creación de cuentas se hace en el propio sistema. Al navegar por aquí, pueden tratarse:',
          [
            '**Registros de acceso** del servidor: dirección IP, fecha y hora, página visitada e identificación del navegador.',
            '**Datos que nos envías** al contactarnos por WhatsApp o e-mail, como nombre, teléfono, e-mail e información sobre tu academia.',
          ],
        ],
      },
      {
        title: '4. Cookies y almacenamiento local',
        blocks: [
          'Este sitio **no usa cookies de publicidad, de análisis ni de rastreo**. En el almacenamiento local de tu navegador (localStorage) quedan solo dos datos: la fecha en que cerraste el aviso de cookies, para que no vuelva a aparecer, y el idioma que elegiste para el sitio. No se nos envían a nosotros ni a terceros, y puedes borrarlos limpiando los datos de navegación.',
          'El idioma del sitio se elige a partir de la configuración de idioma y de zona horaria de tu propio navegador. Esa elección ocurre en tu dispositivo: no se nos envía ninguna información de ubicación.',
          'Algunos servicios de terceros se usan durante la navegación:',
          [
            '**Google Fonts**: las fuentes del sitio se cargan desde los servidores de Google, que reciben tu dirección IP para entregar los archivos.',
            '**WhatsApp**: solo cuando haces clic en el botón de contacto. A partir de ahí rige la política de privacidad de WhatsApp.',
          ],
          'Si empezamos a usar cookies no esenciales, este aviso y esta política se actualizarán y te pediremos tu consentimiento antes.',
        ],
      },
      {
        title: '5. Para qué usamos los datos y con qué base legal',
        blocks: [
          [
            '**Mantener el sitio en línea y seguro** (registros de acceso): cumplimiento de una obligación legal, ya que el Marco Civil de Internet de Brasil (Ley nº 12.965/2014, art. 15) exige guardar estos registros, e interés legítimo en la prevención de fraudes y ataques.',
            '**Responder a tu contacto y presentar NexDojo**: procedimientos preliminares a un contrato, a tu pedido (LGPD, art. 7º, V).',
          ],
        ],
      },
      {
        title: '6. Compartición',
        blocks: [
          '**No vendemos ni alquilamos datos personales.** Los datos pueden ser tratados por proveedores que nos ayudan a operar el sitio, como la empresa de alojamiento del servidor, siempre limitados a esa finalidad.',
          'También podemos entregarlos a las autoridades cuando exista una orden judicial u obligación legal.',
        ],
      },
      {
        title: '7. Por cuánto tiempo los guardamos',
        blocks: [
          [
            '**Registros de acceso**: al menos 6 meses, como exige el Marco Civil de Internet, y después se descartan.',
            '**Conversaciones y contactos comerciales**: mientras exista una relación comercial o interés en retomarla, o hasta que pidas su eliminación.',
          ],
        ],
      },
      {
        title: '8. Seguridad',
        blocks: [
          'El sitio y el sistema funcionan solo con conexión cifrada (HTTPS). Adoptamos medidas técnicas y administrativas para proteger los datos contra accesos no autorizados, pérdida o alteración. En el sistema, cada persona accede con su propio usuario, ve solo lo que su perfil permite y los cambios importantes quedan registrados.',
        ],
      },
      {
        title: '9. Tus derechos',
        blocks: [
          'Según la LGPD (art. 18), puedes solicitar en cualquier momento:',
          [
            'confirmación de que tratamos tus datos y acceso a ellos;',
            'corrección de datos incompletos, inexactos o desactualizados;',
            'anonimización, bloqueo o eliminación de datos innecesarios o tratados de forma no conforme;',
            'portabilidad de los datos a otro proveedor;',
            'información sobre con quién compartimos tus datos;',
            'revocación del consentimiento, cuando sea la base del tratamiento.',
          ],
          'Para ejercer estos derechos, escribe a {email}. Si tus datos están en el sistema de una academia, la solicitud también puede hacerse directamente a la academia, que es la responsable. También puedes presentar un reclamo ante la Autoridad Nacional de Protección de Datos de Brasil (ANPD).',
        ],
      },
      {
        title: '10. Cambios en esta política',
        blocks: [
          'Podemos actualizar esta política para reflejar cambios en el sitio o en la ley. La fecha de la última actualización siempre aparece al inicio de la página.',
        ],
      },
    ],
  },
};

export default es;
