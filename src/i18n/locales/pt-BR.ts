// Português (Brasil): idioma de referência do site. Os outros arquivos desta pasta
// precisam ter exatamente as mesmas chaves (o TypeScript acusa se faltar alguma).
//
// Marcações nos textos (ver src/i18n/Rich.tsx):
//   [[texto]] destaque roxo · **texto** negrito · " | " quebra só no tablet/PC
//   \n quebra sempre · {nome} valor preenchido pelo componente

/** Bloco da Política de Privacidade: texto = parágrafo, lista de textos = lista com marcadores. */
export type PrivacyBlock = string | string[];

const ptBR = {
  meta: {
    title: 'NexDojo — Sistema de gestão para academias de Jiu-Jitsu e artes marciais',
    description:
      'Alunos, presenças, graduações, mensalidades e catraca com reconhecimento facial em um só lugar. O NexDojo organiza sua academia de BJJ e artes marciais. Teste grátis.',
  },

  language: {
    label: 'Idioma',
    choose: 'Escolher idioma',
  },

  nav: {
    links: {
      porDentro: 'Por dentro',
      funcionalidades: 'Funcionalidades',
      catraca: 'Catraca facial',
      portal: 'Portal do aluno',
      comoFunciona: 'Como funciona',
      faq: 'Dúvidas',
    },
    login: 'Entrar',
    trial: 'Testar grátis',
    homeAria: 'NexDojo — início',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },

  hero: {
    pillShort: 'Gestão para Jiu-Jitsu e artes marciais',
    pillFull: 'Gestão completa para Jiu-Jitsu e artes marciais',
    title: 'Menos planilha.\nMais [[tatame.]]',
    lead:
      'Alunos, presenças, graduações, mensalidades e catraca com reconhecimento facial em um só sistema. O NexDojo cuida da parte chata para você voltar a fazer o que ama: **dar aula**.',
    cta: 'Criar minha academia grátis',
    secondary: 'Ver funcionalidades',
    checks: ['Sem cartão de crédito', 'Pronto em minutos', '100% online, no PC e no celular'],
    shotAlt: 'Relatórios do NexDojo: alunos ativos, presenças por dia e alunos por faixa',
    cardAccessTitle: 'Acesso liberado',
    cardAccessText: 'Catraca · reconhecimento facial',
    cardPaidTitle: 'Mensalidade paga',
    cardPaidText: 'Aluno reativado automaticamente',
  },

  modalities: {
    aria: 'Modalidades atendidas',
    eyebrow: 'Feito para academias de',
    items: [
      'Jiu-Jitsu',
      'Judô',
      'Muay Thai',
      'MMA',
      'Karatê',
      'Boxe',
      'Taekwondo',
      'Kickboxing',
      'Wrestling',
      'Capoeira',
      'Kung Fu',
      'Jiu-Jitsu Kids',
    ],
  },

  pains: {
    eyebrow: 'O problema',
    title: 'Sua academia ainda roda | no [[improviso?]]',
    lead:
      'Planilha, caderno, grupo de WhatsApp e memória. Funciona até a academia crescer, e aí o tempo que era do tatame vai embora no administrativo.',
    items: [
      {
        before: 'Mensalidade atrasada que ninguém percebeu',
        after: 'Vencimentos à vista, aviso automático e bloqueio na catraca de quem está em atraso.',
      },
      {
        before: 'Lista de presença no caderno',
        after: 'Check-in por QR Code ou reconhecimento facial. Cada treino conta, sem papel.',
      },
      {
        before: 'Graduação decidida no “acho que já dá”',
        after: 'Histórico de faixas e graus, horas de treino e quem está apto a graduar.',
      },
    ],
  },

  showcase: {
    eyebrow: 'Por dentro do sistema',
    title: 'Veja o NexDojo | [[funcionando.]]',
    lead:
      'Telas reais do sistema, com uma academia de demonstração e dados fictícios. É isso que você vai usar no dia a dia.',
    clips: [
      {
        title: 'Chamada em segundos',
        text: 'Digite o nome, confirme, pronto: a presença entra na lista do dia e conta para a graduação.',
      },
      {
        title: 'Ficha completa do aluno',
        text: 'Busca instantânea e ficha com dados pessoais, contato, emergência, responsável e acesso.',
      },
      {
        title: 'Mensalidades sob controle',
        text: 'Quem está vencido, quem vence esta semana e cobrança pelo WhatsApp em um clique.',
      },
    ],
    moreShots: 'Mais telas',
    shots: ['Painel da academia', 'Relatórios e gráficos', 'Lista de alunos', 'Presentes do dia'],
    mobileEyebrow: 'No celular também',
    mobileTitle: 'A academia inteira [[no bolso.]]',
    mobileText:
      'Faça a chamada no tatame, confira quem está em dia e consulte qualquer aluno direto do celular, sem instalar aplicativo.',
    mobile: ['Painel', 'Chamada', 'Alunos'],
    zoom: 'Ampliar: {title}',
    shotAlt: 'NexDojo — {title}',
    mobileAlt: 'NexDojo no celular — {title}',
    videoAria: 'Demonstração do sistema NexDojo',
    close: 'Fechar',
  },

  features: {
    eyebrow: 'Funcionalidades',
    title: 'Tudo que sua academia | precisa. [[Num lugar só.]]',
    lead:
      'Do primeiro dia de aula do aluno até a faixa preta: o NexDojo acompanha a jornada inteira e organiza a gestão por trás dela.',
    items: [
      {
        title: 'Cadastro de alunos',
        text: 'Ficha completa com foto, contatos, dados médicos, plano e histórico. Matrícula online por um link exclusivo da sua academia.',
      },
      {
        title: 'Presença sem papel',
        text: 'Check-in por QR Code em segundos. Faltas, justificativas e frequência de cada aluno registradas sozinhas.',
      },
      {
        title: 'Graduações e faixas',
        text: 'Faixas e graus configuráveis, data da última graduação e horas de treino para decidir com critério.',
      },
      {
        title: 'Mensalidades',
        text: 'Planos, vencimentos e relatório de quem pagou e quem está devendo. Inativação e reativação automáticas.',
      },
      {
        title: 'Aulas e calendário',
        text: 'Grade de horários, turmas por modalidade e calendário de eventos visível para alunos e equipe.',
      },
      {
        title: 'Comunicados',
        text: 'Avisos para toda a academia direto no sistema, sem se perder no meio do grupo de WhatsApp.',
      },
      {
        title: 'Chat interno',
        text: 'Conversa entre aluno, professor e recepção dentro do NexDojo, com tudo registrado.',
      },
      {
        title: 'Estoque e kimonos',
        text: 'Controle de produtos da loja e empréstimo de kimonos: quem pegou, quando e se devolveu.',
      },
      {
        title: 'Relatórios',
        text: 'Frequência, mensalidades, alunos inativados e crescimento da academia em poucos cliques.',
      },
      {
        title: 'Equipe e permissões',
        text: 'Administrador, instrutor, colaborador e aluno, cada um vendo só o que precisa. Log de tudo que foi alterado.',
      },
      {
        title: 'Pais e responsáveis',
        text: 'Responsável com acesso próprio para acompanhar presenças e pagar a mensalidade dos filhos.',
      },
      {
        title: 'Notificações automáticas',
        text: 'Lembretes de vencimento e avisos configuráveis por academia. O sistema cobra, você não.',
      },
    ],
  },

  turnstile: {
    eyebrow: 'Destaque · Controle de acesso',
    title: 'A catraca que | [[cobra por você.]]',
    lead:
      'O NexDojo conversa com a catraca de reconhecimento facial da academia. Quem está em dia entra; quem atrasou além do limite fica do lado de fora até acertar. Sem constrangimento na recepção.',
    points: [
      {
        title: 'Entrada pelo rosto',
        text: 'O aluno olha para a catraca e entra. Sem cartão, sem senha, sem fila na recepção.',
      },
      {
        title: 'Inadimplente não passa',
        text: 'Mensalidade vencida além do prazo que você definir? A catraca bloqueia sozinha.',
      },
      {
        title: 'Pagou, liberou',
        text: 'Registrou o pagamento, o acesso volta na hora. Ninguém precisa lembrar de desbloquear.',
      },
      {
        title: 'Integra com o que você já tem',
        text: 'Compatível com catracas de reconhecimento facial e integração com o Secullum Academia.',
      },
    ],
    mock: {
      device: 'Catraca · Entrada 01',
      online: 'Online',
      welcome: 'Bem-vindo, João!',
      status: 'Mensalidade em dia · Faixa azul',
      stats: ['Entradas hoje', 'Liberados', 'Bloqueados'],
    },
  },

  portal: {
    eyebrow: 'Portal do aluno',
    title: 'Seu aluno também | [[entra no time.]]',
    lead:
      'Cada aluno (e cada responsável, no caso dos pequenos) tem o próprio acesso pelo celular. Menos perguntas na recepção, mais engajamento no tatame.',
    items: [
      'Matrícula online pelo link da academia, com aprovação sua',
      'Histórico de presenças e horas de treino',
      'Faixa, graus e evolução sempre à vista',
      'Mensalidade e vencimento na palma da mão',
      'Justificativa de falta enviada pelo próprio aluno',
      'Comunicados e chat com a academia',
    ],
    note: 'Funciona no navegador do celular: nada para instalar.',
    phoneAlt: 'Portal do aluno no NexDojo: ID digital com QR Code, faixa e treinos do mês',
  },

  // Só afirmações verificáveis sobre o produto. Nada de número de clientes inventado.
  highlights: [
    { value: '100%', label: 'online, no computador e no celular' },
    { value: '5', label: 'perfis de acesso: admin, instrutor, colaborador, aluno e responsável' },
    { value: '0', label: 'instalação: abre no navegador e pronto' },
    { value: '24h', label: 'por dia no ar, acesse de qualquer lugar' },
  ],

  evolution: {
    eyebrow: 'Diferencial NexDojo',
    title: 'Um sistema que evolui | com a [[sua academia.]]',
    lead:
      'O NexDojo não é um software parado no tempo. Ele passa por revisões constantes, e quem usa no tatame ajuda a decidir o que vem a seguir: a sua academia pode sugerir mudanças para o sistema se encaixar no seu jeito de trabalhar.',
    stepLabel: 'PASSO {n}',
    steps: [
      {
        title: 'Você sugere',
        text: 'Sentiu falta de algo no dia a dia da academia? Envie sua sugestão direto pelo painel do NexDojo.',
      },
      {
        title: 'A gente avalia com você',
        text: 'Entendemos como a sua academia funciona e desenhamos a melhor forma de resolver.',
      },
      {
        title: 'Chega no sistema',
        text: 'A melhoria entra no NexDojo para todas as academias, sem instalar nada e sem parar o seu dia.',
      },
    ],
    badge: 'Revisões constantes',
    count: '250+',
    countText: 'atualizações publicadas desde o lançamento, em abril de 2026.',
    autoText: 'Cada melhoria chega para todos automaticamente: é só abrir o sistema.',
    panel:
      '**Sugestões direto pelo painel.** Dentro do NexDojo, você envia a sua ideia em poucos cliques e acompanha a resposta da nossa equipe.',
    newsTitle: 'Novidades recentes',
    // Novidades reais do sistema (histórico de versões do NexDojo).
    changelog: [
      { when: 'Dez/2026', text: 'Inativação automática de quem atrasa a mensalidade, com o prazo que a academia escolher' },
      { when: 'Dez/2026', text: 'Mensalidade controlada no NexDojo ou no Secullum Academia, aluno por aluno' },
      { when: 'Out/2026', text: 'Integração com catraca de reconhecimento facial' },
      { when: 'Set/2026', text: 'Permissão para o instrutor consultar a lista de alunos' },
    ],
    note: 'Várias dessas melhorias nasceram de conversas com academias que usam o NexDojo no dia a dia.',
  },

  how: {
    eyebrow: 'Como funciona',
    title: 'Do cadastro ao primeiro | treino em [[3 passos.]]',
    steps: [
      {
        title: 'Crie sua academia',
        text: 'Nome, logo e um e-mail de administrador. Em poucos minutos o painel está no ar, sem instalar nada.',
      },
      {
        title: 'Traga seus alunos',
        text: 'Cadastre na recepção ou mande o link de matrícula da academia: o aluno preenche, você aprova.',
      },
      {
        title: 'Volte para o tatame',
        text: 'Presença, mensalidade e graduação passam a se organizar sozinhas. Você acompanha pelo painel.',
      },
    ],
    cta: 'Começar agora, é grátis',
  },

  faq: {
    eyebrow: 'Dúvidas frequentes',
    title: 'Ficou alguma [[dúvida?]]',
    items: [
      {
        q: 'Preciso instalar alguma coisa?',
        a: 'Não. O NexDojo funciona direto no navegador, no computador, tablet ou celular. Você, sua equipe e seus alunos só precisam de internet.',
      },
      {
        q: 'Serve só para Jiu-Jitsu?',
        a: 'O NexDojo nasceu no tatame de BJJ, mas atende qualquer arte marcial: Judô, Muay Thai, Karatê, MMA, Boxe, Taekwondo e outras. Faixas, graus e modalidades são configuráveis.',
      },
      {
        q: 'Como meus alunos se cadastram?',
        a: 'Você pode cadastrar na recepção ou compartilhar o link de matrícula da sua academia. O aluno preenche os próprios dados (inclusive foto e responsável, se for menor) e você só aprova.',
      },
      {
        q: 'A catraca facial é obrigatória?',
        a: 'Não. A catraca é um módulo opcional, que você liga nas configurações quando quiser. Sem ela, a presença funciona por QR Code normalmente.',
      },
      {
        q: 'O que acontece com quem atrasa a mensalidade?',
        a: 'Você decide. Dá para definir em quantos dias de atraso o aluno é inativado e bloqueado na catraca. Quando o pagamento é registrado, ele volta a ficar ativo automaticamente. Se preferir, deixe desligado.',
      },
      {
        q: 'Posso pedir uma funcionalidade nova?',
        a: 'Pode e deve. A sugestão é enviada pelo próprio painel do NexDojo. O sistema passa por revisões constantes, e as sugestões das academias são avaliadas junto com quem pediu. Várias funcionalidades recentes nasceram assim. Quando uma melhoria entra, ela chega para você automaticamente, sem instalar nada.',
      },
      {
        q: 'Meus dados ficam seguros?',
        a: 'Cada pessoa acessa com login e senha próprios e vê só o que o perfil dela permite. Toda alteração importante fica registrada no log do sistema, e itens excluídos vão para uma lixeira antes de sumir.',
      },
      {
        q: 'Quanto custa?',
        a: 'Você pode criar sua academia e testar sem cartão de crédito. Para conhecer os planos, fale com a gente: montamos a proposta de acordo com o tamanho da sua academia.',
      },
    ],
  },

  finalCta: {
    eyebrow: 'OSS!',
    title: 'Bora organizar\nsua [[academia?]]',
    lead:
      'Crie sua conta agora e veja em poucos minutos como o NexDojo muda a rotina da recepção, dos professores e dos alunos.',
    cta: 'Testar grátis agora',
    whatsapp: 'Falar com a gente',
    small: 'Sem cartão de crédito · Pronto em minutos · Suporte em português',
  },

  footer: {
    tagline: 'Sistema de gestão para academias de Jiu-Jitsu e artes marciais. Feito por quem vive o tatame.',
    product: 'Produto',
    access: 'Acesso',
    contact: 'Contato',
    links: {
      porDentro: 'Por dentro do sistema',
      funcionalidades: 'Funcionalidades',
      catraca: 'Catraca facial',
      portal: 'Portal do aluno',
      evolucao: 'Sugira melhorias',
      comoFunciona: 'Como funciona',
      signup: 'Criar academia',
      login: 'Entrar no sistema',
      faq: 'Dúvidas frequentes',
      privacy: 'Política de Privacidade',
    },
    rights: 'Todos os direitos reservados.',
    slogan: 'Menos planilha · Mais tatame',
  },

  cookies: {
    aria: 'Aviso de cookies',
    title: 'Sua privacidade importa',
    text:
      'Este site não usa cookies de publicidade nem de rastreamento. Guardamos só as suas escolhas (este aviso e o idioma) no seu navegador. Saiba mais na nossa {link}.',
    link: 'Política de Privacidade',
    ok: 'Entendi',
  },

  whatsapp: {
    message: 'Olá! Quero conhecer o NexDojo para a minha academia.',
    label: 'Fale com a gente pelo WhatsApp',
    tip: 'Fale com a gente!',
    emailSubject: 'Quero conhecer o NexDojo',
  },

  privacy: {
    metaTitle: 'Política de Privacidade — NexDojo',
    metaDescription: 'Como o NexDojo trata dados pessoais no site nexdojo.com.br, de acordo com a LGPD.',
    back: 'Voltar ao site',
    eyebrow: 'LGPD · Privacidade',
    title: 'Política de [[Privacidade]]',
    updated: 'Última atualização: {date}',
    // Vazio no idioma original; nas traduções avisa que vale o texto em português.
    translationNote: '',
    tocAria: 'Sumário',
    tocTitle: 'Nesta página',
    // Marcações: **negrito**, {email} = e-mail de contato, {system} = endereço do sistema.
    sections: [
      {
        title: '1. Quem somos',
        blocks: [
          'O **NexDojo** é um sistema de gestão para academias de Jiu-Jitsu e artes marciais. Esta política explica como tratamos dados pessoais neste site institucional (**nexdojo.com.br**), de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, “LGPD”).',
          'Contato para assuntos de privacidade: {email}.',
        ],
      },
      {
        title: '2. A que esta política se aplica',
        blocks: [
          'Esta política cobre apenas a navegação neste site. O uso do sistema em {system} é regido pelos Termos de Responsabilidade aceitos no cadastro.',
          'Dentro do sistema, cada **academia é a controladora** dos dados dos seus alunos, responsáveis, instrutores e colaboradores. O NexDojo atua como **operador**: armazena e processa esses dados em nome da academia, só para prestar o serviço contratado.',
        ],
      },
      {
        title: '3. Quais dados coletamos neste site',
        blocks: [
          'O site não tem formulários de cadastro: a criação de conta acontece no próprio sistema. Ao navegar por aqui, podem ser tratados:',
          [
            '**Registros de acesso** do servidor: endereço IP, data e hora, página acessada e identificação do navegador.',
            '**Dados que você nos envia** ao entrar em contato por WhatsApp ou e-mail, como nome, telefone, e-mail e informações sobre a sua academia.',
          ],
        ],
      },
      {
        title: '4. Cookies e armazenamento local',
        blocks: [
          'Este site **não usa cookies de publicidade, de análise ou de rastreamento**. No armazenamento local do seu navegador (o localStorage) ficam só duas informações: a data em que você fechou o aviso de cookies, para que ele não apareça de novo, e o idioma que você escolheu para o site. Elas não são enviadas a nós nem a terceiros, e você pode apagá-las limpando os dados de navegação.',
          'O idioma do site é escolhido a partir das configurações de idioma e de fuso horário do seu próprio navegador. Essa escolha acontece no seu aparelho: nenhuma informação de localização é enviada a nós.',
          'Alguns serviços de terceiros são acionados durante a navegação:',
          [
            '**Google Fonts**: as fontes do site são carregadas dos servidores do Google, que recebem o seu endereço IP para entregar os arquivos.',
            '**WhatsApp**: só quando você clica no botão de contato. A partir daí vale a política de privacidade do WhatsApp.',
          ],
          'Se passarmos a usar cookies não essenciais, este aviso e esta política serão atualizados e pediremos o seu consentimento antes.',
        ],
      },
      {
        title: '5. Para que usamos os dados e com qual base legal',
        blocks: [
          [
            '**Manter o site no ar e seguro** (registros de acesso): cumprimento de obrigação legal, pois o Marco Civil da Internet (Lei nº 12.965/2014, art. 15) exige a guarda desses registros, e legítimo interesse na prevenção de fraudes e ataques.',
            '**Responder ao seu contato e apresentar o NexDojo**: procedimentos preliminares a um contrato, a seu pedido (LGPD, art. 7º, V).',
          ],
        ],
      },
      {
        title: '6. Compartilhamento',
        blocks: [
          '**Não vendemos nem alugamos dados pessoais.** Os dados podem ser tratados por fornecedores que nos ajudam a operar o site, como a empresa de hospedagem do servidor, sempre limitados a essa finalidade.',
          'Também podemos fornecê-los a autoridades quando houver ordem judicial ou obrigação legal.',
        ],
      },
      {
        title: '7. Por quanto tempo guardamos',
        blocks: [
          [
            '**Registros de acesso**: pelo menos 6 meses, como exige o Marco Civil da Internet, e depois são descartados.',
            '**Conversas e contatos comerciais**: enquanto houver relação comercial ou interesse em retomá-la, ou até você pedir a exclusão.',
          ],
        ],
      },
      {
        title: '8. Segurança',
        blocks: [
          'O site e o sistema funcionam somente com conexão criptografada (HTTPS). Adotamos medidas técnicas e administrativas para proteger os dados contra acessos não autorizados, perda ou alteração. No sistema, cada pessoa acessa com login próprio, vê só o que o seu perfil permite, e as alterações importantes ficam registradas.',
        ],
      },
      {
        title: '9. Seus direitos',
        blocks: [
          'Pela LGPD (art. 18), você pode pedir a qualquer momento:',
          [
            'confirmação de que tratamos os seus dados e acesso a eles;',
            'correção de dados incompletos, inexatos ou desatualizados;',
            'anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade;',
            'portabilidade dos dados a outro fornecedor;',
            'informação sobre com quem compartilhamos os seus dados;',
            'revogação do consentimento, quando ele for a base do tratamento.',
          ],
          'Para exercer esses direitos, escreva para {email}. Se os seus dados estiverem no sistema de uma academia, o pedido também pode ser feito diretamente à academia, que é a controladora. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).',
        ],
      },
      {
        title: '10. Alterações desta política',
        blocks: [
          'Podemos atualizar esta política para refletir mudanças no site ou na lei. A data da última atualização fica sempre no topo da página.',
        ],
      },
    ] as { title: string; blocks: PrivacyBlock[] }[],
  },
};

export type Messages = typeof ptBR;
export default ptBR;
