import type {
  ApproachStep,
  PracticeHighlightItem,
  ProjectDecisionPillar,
  ProjectItem,
  ServiceItem,
  ValuePerspectiveItem,
} from '../data/portfolioData';
import type { VideoTestimonialItem } from '../data/socialProofData';

export type Language = 'pt' | 'en';

export interface SiteTranslations {
  seo: {
    htmlLang: string;
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  intro: {
    subtitle: string;
  };
  nav: {
    brand: string;
    mainAria: string;
    mobileAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    languageSwitcherAria: string;
    switchToPtAria: string;
    switchToEnAria: string;
    items: {
      home: string;
      diagnosis: string;
      practice: string;
      projects: string;
      about: string;
    };
    cta: string;
  };
  hero: {
    kicker: string;
    headline: string;
    leadPrimary: string;
    leadSecondary: string;
    leadThesis: string;
    ctaPrimary: string;
    ctaNote: string;
    ctaSecondary: string;
    portraitAria: string;
    portraitMobileHint: string;
    portraitDesktopHint: string;
    portraitFrontAlt: string;
    portraitBackAlt: string;
    portraitFallback: string;
    bottomKeywords: string;
    bottomPartners: string;
    bottomYear: string;
  };
  diagnosis: {
    kicker: string;
    headline: string;
    intro: string;
    temptation: string;
    rows: [
      { indexLabel: string; title: string; description: string },
      { indexLabel: string; title: string; description: string },
      { indexLabel: string; title: string; description: string },
    ];
    closing: string;
    cta: string;
  };
  quote: {
    sectionAria: string;
    kicker: string;
    manifesto: string;
    subcopy: string;
    subcopySecondary: string;
    approachKicker: string;
    approachTitle: string;
    approachSubtitle: string;
    mobileSwipeHint: string;
    steps: ApproachStep[];
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  projects: {
    kicker: string;
    title: string;
    cta: string;
    introBold: string;
    introSub: string;
    viewStudy: string;
    pillars: ProjectDecisionPillar[];
    items: ProjectItem[];
    workPage: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    workDetail: {
      backLabel: string;
      trackLabel: string;
      scopeLabel: string;
      headings: {
        contexto: string;
        desafio: string;
        direcionamento: string;
        solucao: string;
        impacto: string;
      };
      moreProjects: string;
    };
  };
  socialProof: {
    kicker: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    beforeItems: string[];
    afterLabel: string;
    afterItems: string[];
    closing: string;
    video: VideoTestimonialItem;
    placeholderBadge: string;
    watchLabel: string;
    placeholderLabel: string;
    inlineMissingHint: string;
    playAriaPrefix: string;
    infoAriaPrefix: string;
    closeModalAria: string;
  };
  testimonials: {
    kicker: string;
    title: string;
    subtitle: string;
    mobileCue: string;
    cardKicker: string;
    cardAriaSuffix: string;
    marks: {
      site: string;
      crm: string;
      automation: string;
      strategy: string;
    };
    items: ValuePerspectiveItem[];
  };
  thoughts: {
    kicker: string;
    title: string;
    leadPrimary: string;
    leadSecondary: string;
    synthesisTag: string;
    synthesisTitle: string;
    synthesisBody: string;
    synthesisCta: string;
    articles: PracticeHighlightItem[];
    blogPage: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    blogDetail: {
      backLabel: string;
    };
  };
  contact: {
    kicker: string;
    headline: string;
    intro: string;
    scenarios: [string, string, string, string];
    closing: string;
    ctaPrimary: string;
    socialEmailLabel: string;
    formTitle: string;
    formSubtitle: string;
    formClosing: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    projectLabel: string;
    projectPlaceholder: string;
    errorRequired: string;
    submitLabel: string;
    submitNote: string;
    successTitle: string;
    successBodyPrefix: string;
    successBodySuffix: string;
    resetLabel: string;
  };
  footer: {
    headline: string;
    subheadline: string;
    description: string;
    navTitle: string;
    navItems: {
      home: string;
      diagnosis: string;
      practice: string;
      projects: string;
      contact: string;
    };
    channelsTitle: string;
    handle: string;
    emailChannel: string;
    signatureTitle: string;
    signatureSubtitle: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  pt: {
    seo: {
      htmlLang: 'pt-BR',
      title: 'Método Escolha Óbvia · Enzo Lutiê',
      description:
        'Seu cliente tem 50 opções. Eu faço ele te escolher. Identifico onde você perde clientes, organizo o que trava a operação e transformo sua empresa na escolha óbvia.',
      ogTitle: 'Método Escolha Óbvia · Enzo Lutiê',
      ogDescription:
        'Estratégia, organização e posicionamento para empresas que querem ser escolhidas.',
    },
    intro: {
      subtitle: 'Método Escolha Óbvia',
    },
    nav: {
      brand: 'Enzo Lutiê',
      mainAria: 'Navegação principal',
      mobileAria: 'Navegação móvel',
      openMenuAria: 'Abrir menu de navegação',
      closeMenuAria: 'Fechar menu de navegação',
      languageSwitcherAria: 'Seletor de idioma',
      switchToPtAria: 'Alternar idioma para Português',
      switchToEnAria: 'Alternar idioma para Inglês',
      items: {
        home: 'Início',
        diagnosis: 'O Problema',
        practice: 'Método',
        projects: 'Projetos',
        about: 'Sobre',
      },
      cta: 'Fazer diagnóstico',
    },
    hero: {
      kicker: 'Método Escolha Óbvia',
      headline: 'Seu cliente tem 50 opções. Eu faço ele te escolher.',
      leadPrimary:
        'Enquanto você disputa atenção e preço, oportunidades estão se perdendo na operação. Mensagens sem resposta. Contatos que esfriam. Uma empresa que ainda depende demais de você.',
      leadSecondary:
        'Sua empresa não precisa de mais uma ferramenta. Precisa ser a escolha óbvia. Eu identifico onde você perde clientes, organizo o que trava a operação e mostro o que realmente precisa ser feito.',
      leadThesis:
        'Eu não vendo ferramenta. Primeiro descubro o que está impedindo sua empresa de funcionar melhor.',
      ctaPrimary: 'Quero ser a Escolha Óbvia',
      ctaNote: 'Diagnóstico gratuito de 30 minutos. Sem compromisso.',
      ctaSecondary: 'Conhecer o método',
      portraitAria: 'Alternar cartão do retrato',
      portraitMobileHint: 'Toque ou role para girar',
      portraitDesktopHint: 'Clique para girar',
      portraitFrontAlt: 'Retrato editorial em preto e branco',
      portraitBackAlt: 'Retrato editorial em fundo vermelho',
      portraitFallback: 'Método Escolha Óbvia',
      bottomKeywords: 'Estratégia · Organização · Posicionamento',
      bottomPartners: '@enzolutie',
      bottomYear: '©2026',
    },
    diagnosis: {
      kicker: 'O Problema',
      headline: 'Você não precisa de outro CRM. Precisa parar de perder clientes por desorganização.',
      intro:
        'A equipe demora para responder no WhatsApp. Os contatos chegam e ninguém acompanha de verdade. A agenda trava quando você não está. Cada setor funciona de um jeito. E a empresa ainda depende demais da sua presença.',
      temptation:
        'Aí vem a tentação: contratar um CRM, automatizar o atendimento, fazer um site novo. Mas a pergunta que quase ninguém faz é esta: se o processo está desorganizado, por que colocar uma ferramenta em cima dele resolveria alguma coisa?',
      rows: [
        {
          indexLabel: '01',
          title: 'CRM',
          description: 'CRM não organiza.',
        },
        {
          indexLabel: '02',
          title: 'Automação',
          description: 'Automação não corrige processo ruim.',
        },
        {
          indexLabel: '03',
          title: 'Site novo',
          description: 'Site novo não resolve posicionamento fraco.',
        },
      ],
      closing:
        'Você só acelera a bagunça. O problema raramente é falta de ferramenta. É não saber o que precisa ser organizado antes de usá-la.',
      cta: 'Quero fazer meu diagnóstico',
    },
    quote: {
      sectionAria: 'A Grande Ideia e O Método',
      kicker: 'A Grande Ideia',
      manifesto: 'O cliente não escolhe o melhor. Ele escolhe o óbvio.',
      subcopy:
        'Quem é óbvio não precisa convencer o tempo todo. Não disputa preço. Não fica refém de comparação.',
      subcopySecondary:
        'A Escolha Óbvia é o método que faz sua empresa ser percebida e escolhida com mais naturalidade — porque a operação funciona e a presença comunica valor com clareza.',
      approachKicker: 'O Método',
      approachTitle: 'Antes de ser escolhido, seu negócio precisa funcionar como deveria.',
      approachSubtitle: 'O método acontece em três etapas:',
      mobileSwipeHint: 'Deslize as etapas →',
      steps: [
        {
          number: '01',
          title: 'Diagnóstico do Gargalo',
          description: 'Descobrimos exatamente onde as oportunidades estão sendo perdidas.',
          questions: [
            'Onde trava?',
            'Quem decide de verdade?',
            'O que já existe e não está sendo usado direito?',
          ],
          result: 'Resultado: clareza sobre o principal gargalo — antes de qualquer ferramenta.',
        },
        {
          number: '02',
          title: 'Organização',
          description:
            'Estruturamos processos comerciais, atendimento e acompanhamento de contatos para reduzir a dependência do dono e fazer a empresa funcionar com mais autonomia.',
          result:
            'Resultado: operação mais clara, responsabilidades definidas e menos apagar incêndio.',
        },
        {
          number: '03',
          title: 'Tornar-se a Escolha Óbvia',
          description:
            'Com a operação organizada, alinhamos posicionamento, comunicação e presença digital. Ferramentas só entram quando fazem sentido para a estratégia.',
          result:
            'Resultado: sua empresa deixa de disputar atenção e passa a ser escolhida com mais naturalidade.',
        },
      ],
    },
    services: {
      kicker: 'Na prática',
      title: 'Onde atuamos para sua empresa funcionar sem travar',
      subtitle:
        'Cada frente resolve um gargalo real antes de colocar qualquer ferramenta em cima da operação.',
      items: [
        {
          id: 'atendimento',
          title: 'Atendimento e WhatsApp',
          description:
            'Fluxo claro de resposta e acompanhamento para que mensagens não se percam e contatos não esfriem na entrada.',
          capabilities: ['Resposta ágil', 'Acompanhamento', 'Zero contatos perdidos'],
        },
        {
          id: 'comercial',
          title: 'Processo Comercial',
          description:
            'Critérios de condução, responsabilidades definidas e visibilidade real sobre cada oportunidade até o fechamento.',
          capabilities: ['Etapas claras', 'Previsibilidade', 'Menos improviso'],
        },
        {
          id: 'operacao',
          title: 'Autonomia Operacional',
          description:
            'Alinhamento entre setores e agenda para reduzir a dependência da sua presença constante e evitar o apagar incêndio.',
          capabilities: ['Responsabilidades', 'Agenda fluida', 'Autonomia da equipe'],
        },
        {
          id: 'posicionamento',
          title: 'Posicionamento e Presença Digital',
          description:
            'Comunicação clara de valor e ferramentas escolhidas sob medida para que sua empresa seja percebida como a escolha óbvia.',
          capabilities: ['Clareza de valor', 'Presença digital', 'Tecnologia com critério'],
        },
      ],
    },
    projects: {
      kicker: 'Direcionamento aplicado',
      title: 'Projetos',
      cta: 'Explorar casos aplicados',
      introBold: 'Ferramentas só entram quando fazem sentido para a estratégia.',
      introSub:
        'Cada projeto parte de um gargalo real de operação e percorre cinco camadas até tornar a empresa a escolha óbvia:',
      viewStudy: 'Ver estudo',
      pillars: [
        {
          label: 'Contexto',
          description: 'a realidade da operação e o que estava travando.',
        },
        {
          label: 'Gargalo',
          description: 'onde oportunidades estavam sendo perdidas.',
        },
        {
          label: 'Organização',
          description: 'o que foi alinhado antes de qualquer ferramenta.',
        },
        {
          label: 'Implementação',
          description: 'posicionamento, processo ou tecnologia aplicada.',
        },
        {
          label: 'Resultado',
          description: 'mais clareza, autonomia e escolha natural.',
        },
      ],
      items: [
        {
          slug: 'site-posicionamento-digital',
          title: 'Posicionamento e Presença Digital',
          subtitle: 'Clareza de valor para parar de disputar preço',
          category: 'Posicionamento & Presença',
          scope: 'Escolha Óbvia & Web',
          image: '/src/assets/images/project_verbena_1795526752076.jpg',
          featured: true,
          summary:
            'Alinhamento de comunicação e presença digital para empresas que já entregam bom serviço, mas ainda parecem iguais às outras 50 opções.',
          decisionDetails: {
            contexto:
              'Empresas sólidas na entrega, mas que dependem de esforço constante para convencer e acabam empurradas para comparação de preço.',
            desafio:
              'Site novo não resolve posicionamento fraco. Era preciso deixar claro por que o cliente deveria escolher a empresa antes de refazer a interface.',
            direcionamento:
              'Estruturar a narrativa ao redor dos gargalos reais do cliente, evidenciando valor, critério e próximo passo imediato.',
            solucao:
              'Direcionamento e construção de presença digital orientada à Escolha Óbvia e integrada diretamente ao atendimento comercial.',
            impacto:
              'Comunicação clara desde o primeiro contato, menos atrito na conversa inicial e percepção natural de autoridade.',
          },
        },
        {
          slug: 'estruturacao-crm-comercial',
          title: 'CRM e Acompanhamento Comercial',
          subtitle: 'Fim das mensagens perdidas e contatos que esfriam',
          category: 'Organização & Comercial',
          scope: 'Atendimento & CRM',
          image: '/src/assets/images/project_pulsegrid_1795526752150.jpg',
          featured: true,
          summary:
            'Organização de rotina comercial e acompanhamento de contatos para transformar CRM em ferramenta de clareza, não em repositório de bagunça.',
          decisionDetails: {
            contexto:
              'Demanda chegando pelo WhatsApp e formulários, mas com respostas lentas, repasses soltos e ninguém acompanhando de verdade.',
            desafio:
              'CRM não organiza processo ruim. Sem definir quem responde, quando acompanha e como a agenda gira, a ferramenta não resolve.',
            direcionamento:
              'Desenhar primeiro o fluxo de entrada, acompanhamento e passagem entre atendimento e agenda antes de configurar o sistema.',
            solucao:
              'Processo comercial estruturado com papéis claros e CRM configurado exatamente para a rotina da equipe.',
            impacto:
              'Contatos acompanhados até a decisão, menos dependência de memória e muito mais previsibilidade.',
          },
        },
        {
          slug: 'automacoes-fluxos-operacionais',
          title: 'Processos e Autonomia da Operação',
          subtitle: 'Menos dependência do dono e menos apagar incêndio',
          category: 'Operação & Processos',
          scope: 'Autonomia & Fluxos',
          image: '/src/assets/images/project_solis_1795526752655.jpg',
          featured: true,
          summary:
            'Padronização de setores e fluxos internos para que a operação continue rodando com segurança mesmo quando você não está presente.',
          decisionDetails: {
            contexto:
              'Cada setor funcionando de um jeito, agenda travando na ausência da liderança e decisões básicas voltando sempre para a mesma pessoa.',
            desafio:
              'Automação não corrige processo ruim — automatizar sem critério só acelera a bagunça existente.',
            direcionamento:
              'Mapear onde a operação travava, definir responsabilidades objetivas e simplificar handoffs entre atendimento e execução.',
            solucao:
              'Rotina operacional organizada com alertas, registros e automações pontuais somente onde geram ganho real.',
            impacto:
              'Equipe com autonomia para conduzir o dia a dia, agenda destravada e tranquilidade para a liderança focar no crescimento.',
          },
        },
        {
          slug: 'arquitetura-sistemas-experiencias',
          title: 'Estratégia, Marca e Tecnologia Integradas',
          subtitle: 'Quando operação clara e presença forte caminham juntas',
          category: 'Método Escolha Óbvia',
          scope: 'Estratégia & Tecnologia',
          image: '/src/assets/images/project_monolith_1795526752876.jpg',
          featured: true,
          summary:
            'Integração entre diagnóstico operacional, direção criativa e execução técnica sob medida para consolidar posicionamento e entrega.',
          decisionDetails: {
            contexto:
              'Negócios que contrataram fornecedores isolados — um para site, outro para tráfego, outro para sistema — sem unidade estratégica.',
            desafio:
              'Evitar ferramentas desconectadas e garantir que tecnologia, processo e comunicação respondam ao mesmo objetivo.',
            direcionamento:
              'Aplicar as três etapas do Método Escolha Óbvia conectando execução técnica (Lumo) e direção criativa (Krios Creative).',
            solucao:
              'Coordenação completa: diagnóstico do gargalo, organização interna e entregas digitais coerentes.',
            impacto:
              'Operação que sustenta o crescimento e marca percebida como a escolha natural do cliente.',
          },
        },
      ],
      workPage: {
        kicker: 'Direcionamento aplicado',
        title: 'Projetos Selecionados',
        subtitle:
          'Aplicações práticas do Método Escolha Óbvia conectando diagnóstico operacional, organização e posicionamento.',
      },
      workDetail: {
        backLabel: 'Todos os projetos',
        trackLabel: 'Frente',
        scopeLabel: 'Escopo',
        headings: {
          contexto: 'Contexto',
          desafio: 'Gargalo',
          direcionamento: 'Organização',
          solucao: 'Implementação',
          impacto: 'Resultado',
        },
        moreProjects: 'Outros Projetos',
      },
    },
    socialProof: {
      kicker: 'A Prova',
      title: 'Ferramenta nenhuma resolve quando a empresa ainda depende de uma única pessoa.',
      subtitle: 'O caso da Dra. Bruna',
      beforeLabel: 'Antes',
      beforeItems: [
        'Mensagens se perdiam no WhatsApp',
        'A agenda travava quando ela precisava trabalhar sozinha',
        'Havia receio de crescer e perder o controle',
        'A clínica dependia demais da presença dela',
      ],
      afterLabel: 'Depois',
      afterItems: [
        'A equipe passou a conduzir a operação com autonomia',
        'As mensagens deixaram de se perder',
        'A clínica funcionava mesmo na ausência dela',
        'Ela ganhou tranquilidade para se dedicar a outras responsabilidades',
      ],
      closing:
        'O ponto não era implementar uma ferramenta. Era organizar a operação para que a clínica pudesse funcionar sem depender de uma única pessoa para tudo.',
      video: {
        id: 'video-principal',
        label: 'A Prova · Depoimento em vídeo',
        orientation: 'portrait',
        authorName: 'O caso da Dra. Bruna',
        authorRole: 'Clínica especializada em odontologia',
        context: 'Organização operacional e autonomia da equipe',
        durationHint: 'Formato 9:16 · Depoimento em vídeo',
        videoUrl: 'https://youtube.com/shorts/lrhIuCBxF9g?feature=share',
        posterUrl: 'https://i.ytimg.com/vi/lrhIuCBxF9g/hqdefault.jpg',
      },
      placeholderBadge: 'Espaço reservado',
      watchLabel: 'Assistir ao depoimento',
      placeholderLabel: 'Assistir ao depoimento',
      inlineMissingHint: 'Adicione o arquivo ou link do vídeo em src/data/socialProofData.ts.',
      playAriaPrefix: 'Reproduzir',
      infoAriaPrefix: 'Visualizar informações do',
      closeModalAria: 'Fechar visualização',
    },
    testimonials: {
      kicker: 'Por que ferramenta não resolve sozinha',
      title: 'O que precisa existir antes da ferramenta',
      subtitle:
        'Se o processo está desorganizado, colocar tecnologia em cima só acelera a bagunça.',
      mobileCue: 'Toque para virar · Deslize →',
      cardKicker: 'Princípio do método',
      cardAriaSuffix: 'Alternar cartão para visualizar síntese.',
      marks: {
        site: 'Posicionamento',
        crm: 'CRM',
        automation: 'Automação',
        strategy: 'Óbvio',
      },
      items: [
        {
          id: 'v1',
          statement:
            'Site novo não resolve posicionamento fraco. Antes do layout, sua presença precisa comunicar valor com clareza para quem tem 50 opções.',
          pillarTitle: 'Posicionamento Claro',
          pillarSubtitle: 'Comunicação de valor antes da vitrine',
          iconId: 'site',
        },
        {
          id: 'v2',
          statement:
            'CRM não organiza. Sem processo de atendimento e acompanhamento definido, ele apenas registra oportunidades que continuam esfriando.',
          pillarTitle: 'CRM não organiza',
          pillarSubtitle: 'Processo definido antes do sistema',
          iconId: 'crm',
        },
        {
          id: 'v3',
          statement:
            'Automação não corrige processo ruim. Automatizar atendimento ou rotinas sem organização faz você apenas acelerar a bagunça.',
          pillarTitle: 'Sem acelerar a bagunça',
          pillarSubtitle: 'Organização antes de automatizar',
          iconId: 'automation',
        },
        {
          id: 'v4',
          statement:
            'Quem é óbvio não precisa convencer o tempo todo. Não disputa preço e não fica refém de comparação.',
          pillarTitle: 'A Escolha Óbvia',
          pillarSubtitle: 'Operação fluida e escolha natural',
          iconId: 'strategy',
        },
      ],
    },
    thoughts: {
      kicker: 'Quem conduz',
      title: 'Enzo Lutiê e Parcerias',
      leadPrimary:
        'Eu não vendo ferramenta. Primeiro descubro o que está impedindo sua empresa de funcionar melhor.',
      leadSecondary:
        'Identifico onde você perde clientes, organizo o que trava a operação e conecto execução técnica (Lumo) com posicionamento e direção criativa (Krios Creative) apenas onde faz sentido para a estratégia.',
      synthesisTag: 'Método Escolha Óbvia',
      synthesisTitle: 'Antes de ser escolhido, seu negócio precisa funcionar como deveria.',
      synthesisBody:
        'O problema raramente é falta de ferramenta. É não saber o que precisa ser organizado antes de usá-la.',
      synthesisCta: 'Ver visão completa',
      articles: [
        {
          slug: 'conducao-de-projetos-na-lumo',
          tag: 'Execução e Tecnologia · Lumo',
          title: 'Lumo: tecnologia só entra quando faz sentido para a estratégia',
          excerpt:
            'Na Lumo, sites, CRM e automações são implementados depois do diagnóstico do gargalo e da organização do processo — nunca antes.',
          image: '/src/assets/images/blog_editorial_1_1795526753222.jpg',
          featuredOnHome: true,
          sections: [
            {
              heading: 'Primeiro entendemos. Depois implementamos.',
              paragraphs: [
                'CRM não organiza. Automação não corrige processo ruim. Antes de escrever código ou configurar sistemas, mapeamos onde as oportunidades estão se perdendo.',
                'Na Lumo, participo da condução de projetos envolvendo sites, sistemas, CRM e automações sempre depois de alinhar o processo real da empresa.',
              ],
            },
            {
              heading: 'Ferramenta certa no gargalo certo',
              paragraphs: [
                'Quando a operação já tem clareza e responsabilidades definidas, a tecnologia deixa de acelerar a bagunça e passa a sustentar o crescimento com autonomia.',
              ],
            },
          ],
        },
        {
          slug: 'parceria-na-krios-creative',
          tag: 'Posicionamento · Krios Creative',
          title: 'Krios Creative: tornar a empresa percebida como a escolha óbvia',
          excerpt:
            'Na Krios Creative, comunicação, identidade visual e presença digital traduzem o valor real da operação para que o cliente escolha você com naturalidade.',
          image: '/src/assets/images/blog_editorial_2_1795526752783.jpg',
          featuredOnHome: true,
          sections: [
            {
              heading: 'Quem é óbvio não disputa preço',
              paragraphs: [
                'O cliente tem 50 opções e não escolhe o melhor — escolhe o óbvio. Quando a presença digital não comunica valor com clareza, até empresas excelentes ficam reféns de comparação.',
                'Na Krios Creative, alinhamos identidade visual, discurso e experiência digital à operação organizada para eliminar ruído e fortalecer a percepção de valor.',
              ],
            },
          ],
        },
        {
          slug: 'o-problema-antes-da-tecnologia',
          tag: 'O Problema',
          title: 'Por que contratar mais ferramentas só acelera a bagunça',
          excerpt:
            'Se o processo está desorganizado, por que colocar um CRM, uma automação ou um site novo em cima dele resolveria alguma coisa?',
          image: '/src/assets/images/project_verbena_1795526752076.jpg',
          featuredOnHome: false,
          sections: [
            {
              heading: 'O problema raramente é falta de ferramenta',
              paragraphs: [
                'A equipe demora para responder no WhatsApp. Os contatos chegam e ninguém acompanha de verdade. A agenda trava quando você não está.',
                'Aí vem a tentação de contratar um CRM, automatizar o atendimento ou refazer o site. Mas sem processo organizado, você apenas acelera a desorganização.',
                'Primeiro entendemos onde trava. Organizamos a operação. Só então escolhemos o que realmente precisa ser implementado.',
              ],
            },
          ],
        },
      ],
      blogPage: {
        kicker: 'Método Escolha Óbvia',
        title: 'Visão, Método e Parcerias',
        subtitle:
          'Como diagnóstico operacional, execução técnica (Lumo) e posicionamento (Krios Creative) atuam juntos para tornar sua empresa a escolha óbvia.',
      },
      blogDetail: {
        backLabel: 'Voltar para Sobre',
      },
    },
    contact: {
      kicker: 'Como começa',
      headline: 'O primeiro passo não é um projeto. É uma conversa.',
      intro:
        'O Diagnóstico da Escolha Óbvia é uma conversa gratuita de 30 minutos, sem compromisso. Nela vamos entender:',
      scenarios: [
        'Onde sua empresa está perdendo oportunidades',
        'Por que isso está acontecendo',
        'O que faz mais sentido resolver primeiro',
        'Clareza sobre o cenário atual e direcionamento inicial dos próximos passos',
      ],
      closing:
        'Sem obrigação de contratar. Sem começar empurrando ferramenta. Primeiro entendemos. Depois decidimos.',
      ctaPrimary: 'Quero fazer meu diagnóstico',
      socialEmailLabel: 'E-mail',
      formTitle: 'Sua empresa está sendo escolhida ou apenas tentando convencer?',
      formSubtitle:
        'Enquanto você disputa atenção e preço, pode existir algo na operação impedindo o negócio de ocupar o lugar que poderia ocupar. Talvez não falte demanda — falte organização, clareza e um processo que acompanhe as oportunidades que já chegam.',
      formClosing:
        'Você não precisa descobrir tudo sozinho. Vamos identificar o que está travando e o que precisa mudar. Quem é óbvio não precisa convencer.',
      nameLabel: 'Nome',
      namePlaceholder: 'Seu nome',
      emailLabel: 'E-mail',
      emailPlaceholder: 'voce@empresa.com.br',
      projectLabel: 'Onde sua operação trava hoje?',
      projectPlaceholder:
        'Conte brevemente sobre o atendimento, acompanhamento de contatos, agenda ou dependência da operação...',
      errorRequired: 'Por favor, preencha todos os campos antes de enviar.',
      submitLabel: 'Quero fazer meu diagnóstico',
      submitNote: 'Diagnóstico gratuito de 30 minutos. Sem compromisso.',
      successTitle: 'Diagnóstico solicitado.',
      successBodyPrefix: 'Obrigado, ',
      successBodySuffix:
        '. Recebemos seus dados para entendermos onde sua operação trava e quais são os próximos passos.',
      resetLabel: 'Enviar outra mensagem',
    },
    footer: {
      headline: 'Diferente dos iguais. Torne-se único.',
      subheadline: 'Método Escolha Óbvia',
      description:
        'Estratégia, organização e posicionamento para empresas que querem ser escolhidas.',
      navTitle: 'Navegação',
      navItems: {
        home: 'Início',
        diagnosis: 'O Problema',
        practice: 'O Método',
        projects: 'Projetos',
        contact: 'Diagnóstico',
      },
      channelsTitle: 'Canais',
      handle: '@enzolutie',
      emailChannel: 'E-mail',
      signatureTitle: 'Escolha Óbvia',
      signatureSubtitle:
        'Estratégia, organização e posicionamento para empresas que querem ser escolhidas.',
      copyright: '© 2026 — Todos os direitos reservados.',
    },
  },
  en: {
    seo: {
      htmlLang: 'en',
      title: 'Obvious Choice Method · Enzo Lutiê',
      description:
        'Your customer has 50 options. I make them choose you. I pinpoint where you lose clients, organize what stalls your operation, and make your business the obvious choice.',
      ogTitle: 'Obvious Choice Method · Enzo Lutiê',
      ogDescription:
        'Strategy, operational structure, and positioning for companies that want to be chosen.',
    },
    intro: {
      subtitle: 'Obvious Choice Method',
    },
    nav: {
      brand: 'Enzo Lutiê',
      mainAria: 'Main navigation',
      mobileAria: 'Mobile navigation',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      languageSwitcherAria: 'Language selector',
      switchToPtAria: 'Switch language to Portuguese',
      switchToEnAria: 'Switch language to English',
      items: {
        home: 'Home',
        diagnosis: 'The Problem',
        practice: 'Method',
        projects: 'Projects',
        about: 'About',
      },
      cta: 'Book diagnosis',
    },
    hero: {
      kicker: 'Obvious Choice Method',
      headline: 'Your customer has 50 options. I make them choose you.',
      leadPrimary:
        'While you compete for attention and price, real opportunities are slipping away inside your operation. Unanswered messages. Leads going cold. A company that still depends far too much on you.',
      leadSecondary:
        'Your business does not need one more tool. It needs to be the obvious choice. I identify where you lose clients, organize what slows operations down, and show what truly needs to be done.',
      leadThesis:
        'I do not sell tools. First I uncover what is keeping your business from running the way it should.',
      ctaPrimary: 'Become the Obvious Choice',
      ctaNote: 'Free 30-minute diagnosis. No strings attached.',
      ctaSecondary: 'Explore the method',
      portraitAria: 'Flip portrait card',
      portraitMobileHint: 'Tap or scroll to flip',
      portraitDesktopHint: 'Click to flip',
      portraitFrontAlt: 'Black-and-white editorial portrait',
      portraitBackAlt: 'Editorial portrait on crimson backdrop',
      portraitFallback: 'Obvious Choice Method',
      bottomKeywords: 'Strategy · Operations · Positioning',
      bottomPartners: '@enzolutie',
      bottomYear: '©2026',
    },
    diagnosis: {
      kicker: 'The Problem',
      headline: 'You do not need another CRM. You need to stop losing clients to disorganization.',
      intro:
        'The team takes too long to reply on WhatsApp. Leads arrive and nobody follows up properly. Scheduling stalls whenever you step away. Every department runs differently. And the business still relies heavily on your presence.',
      temptation:
        'Then comes the temptation: buy a CRM, automate customer replies, launch a new website. Yet almost nobody asks the real question: if the process is disorganized, why would layering a tool on top of it fix anything?',
      rows: [
        {
          indexLabel: '01',
          title: 'CRM',
          description: 'A CRM does not organize.',
        },
        {
          indexLabel: '02',
          title: 'Automation',
          description: 'Automation does not fix a broken process.',
        },
        {
          indexLabel: '03',
          title: 'New website',
          description: 'A new website does not solve weak positioning.',
        },
      ],
      closing:
        'You only accelerate the mess. The issue is rarely a lack of software. It is not knowing what needs to be organized before putting it to work.',
      cta: 'Request my diagnosis',
    },
    quote: {
      sectionAria: 'The Big Idea and The Method',
      kicker: 'The Big Idea',
      manifesto: 'Customers do not choose the best. They choose the obvious.',
      subcopy:
        'Whoever is obvious does not have to convince all the time. They do not compete on price. They are not trapped in endless comparisons.',
      subcopySecondary:
        'The Obvious Choice is the method that makes your business perceived and chosen naturally — because operations work and your presence communicates value clearly.',
      approachKicker: 'The Method',
      approachTitle: 'Before being chosen, your business has to work the way it should.',
      approachSubtitle: 'The method unfolds in three stages:',
      mobileSwipeHint: 'Swipe stages →',
      steps: [
        {
          number: '01',
          title: 'Bottleneck Diagnosis',
          description: 'We uncover exactly where commercial opportunities are leaking.',
          questions: [
            'Where does it stall?',
            'Who actually makes decisions?',
            'What already exists that is not being used properly?',
          ],
          result: 'Outcome: clarity on the core bottleneck — before touching any tool.',
        },
        {
          number: '02',
          title: 'Organization',
          description:
            'We structure sales workflows, response routines, and lead follow-ups to reduce owner dependency and give the company real autonomy.',
          result:
            'Outcome: clearer execution, defined ownership, and far less daily firefighting.',
        },
        {
          number: '03',
          title: 'Become the Obvious Choice',
          description:
            'With operations organized, we align positioning, messaging, and digital presence. Tools only enter when they serve the strategy.',
          result:
            'Outcome: your business stops fighting for attention and gets chosen naturally.',
        },
      ],
    },
    services: {
      kicker: 'In practice',
      title: 'What we organize before adding any tool',
      subtitle:
        'Without clear operations, adding software only speeds up chaos. We structure the fronts that unlock autonomy and clear value.',
      items: [
        {
          id: 'atendimento',
          title: 'Response & WhatsApp',
          description:
            'Clear first-response and follow-up cadence so inquiries never slip through the cracks or go cold.',
          capabilities: ['Fast replies', 'Follow-up cadence', 'Zero lost leads'],
        },
        {
          id: 'comercial',
          title: 'Commercial Process',
          description:
            'Defined pipeline criteria, clear ownership, and real visibility over every opportunity through close.',
          capabilities: ['Clear stages', 'Predictability', 'Less guesswork'],
        },
        {
          id: 'operacao',
          title: 'Operational Autonomy',
          description:
            'Cross-team alignment and scheduling workflows so the business runs smoothly without constant supervision.',
          capabilities: ['Clear ownership', 'Fluid scheduling', 'Team autonomy'],
        },
        {
          id: 'posicionamento',
          title: 'Positioning & Digital Presence',
          description:
            'Sharp value communication and purposeful tools so clients immediately see your business as the obvious choice.',
          capabilities: ['Clear value', 'Digital presence', 'Intentional tech'],
        },
      ],
    },
    projects: {
      kicker: 'Applied direction',
      title: 'Projects',
      cta: 'Explore applied cases',
      introBold: 'Tools only enter when they make sense for the strategy.',
      introSub:
        'Each engagement starts from a real operational bottleneck and moves across five layers until the business becomes the obvious choice:',
      viewStudy: 'View study',
      pillars: [
        {
          label: 'Context',
          description: 'the reality of the operation and what was stuck.',
        },
        {
          label: 'Bottleneck',
          description: 'where commercial opportunities were leaking.',
        },
        {
          label: 'Organization',
          description: 'what was aligned before choosing any tool.',
        },
        {
          label: 'Implementation',
          description: 'positioning, workflow, or technology applied.',
        },
        {
          label: 'Outcome',
          description: 'greater clarity, autonomy, and natural choice.',
        },
      ],
      items: [
        {
          slug: 'site-posicionamento-digital',
          title: 'Positioning & Digital Presence',
          subtitle: 'Clear value so you stop competing on price',
          category: 'Positioning & Presence',
          scope: 'Obvious Choice & Web',
          image: '/src/assets/images/project_verbena_1795526752076.jpg',
          featured: true,
          summary:
            'Messaging and digital presence alignment for businesses that already deliver strong work yet still look like the other 50 options.',
          decisionDetails: {
            contexto:
              'Solid companies in delivery that end up working overtime to convince prospects and get dragged into price comparisons.',
            desafio:
              'A new website does not solve weak positioning. The reason clients should choose the business had to be crystal clear before redesigning pages.',
            direcionamento:
              'Rebuild the narrative around real buyer bottlenecks, making value, standards, and the next step unmistakable.',
            solucao:
              'Strategic direction and web presence built around the Obvious Choice and connected straight into the sales channel.',
            impacto:
              'Instant clarity from the first touchpoint, less friction in early conversations, and natural authority.',
          },
        },
        {
          slug: 'estruturacao-crm-comercial',
          title: 'CRM & Sales Follow-Through',
          subtitle: 'Ending lost messages and leads going cold',
          category: 'Organization & Commercial',
          scope: 'Response & CRM',
          image: '/src/assets/images/project_pulsegrid_1795526752150.jpg',
          featured: true,
          summary:
            'Structuring sales routines and lead follow-ups so a CRM creates clarity instead of logging chaos faster.',
          decisionDetails: {
            contexto:
              'Leads arriving through WhatsApp and forms, met with slow replies, loose handoffs, and no consistent follow-up.',
            desafio:
              'A CRM does not organize a broken process. Without defining who replies, when they follow up, and how scheduling flows, software solves nothing.',
            direcionamento:
              'Map intake, follow-up cadence, and scheduling handoffs before configuring a single pipeline field.',
            solucao:
              'Structured commercial workflow with clear accountability and CRM configured around the team’s daily routine.',
            impacto:
              'Inquiries followed all the way through, zero reliance on memory, and predictable pipeline visibility.',
          },
        },
        {
          slug: 'automacoes-fluxos-operacionais',
          title: 'Processes & Operational Autonomy',
          subtitle: 'Less owner dependency and less firefighting',
          category: 'Operations & Workflows',
          scope: 'Autonomy & Flows',
          image: '/src/assets/images/project_solis_1795526752655.jpg',
          featured: true,
          summary:
            'Standardizing team routines and handoffs so operations keep moving reliably even when you are not in the room.',
          decisionDetails: {
            contexto:
              'Every department working differently, scheduling stalling without leadership present, and routine calls bouncing back to one person.',
            desafio:
              'Automation does not fix a bad process — automating without structure only accelerates existing chaos.',
            direcionamento:
              'Identify where operations stalled, establish clear ownership, and simplify handoffs between front desk and delivery.',
            solucao:
              'Organized operational routine supported by targeted alerts and automations only where they create genuine leverage.',
            impacto:
              'Team running day-to-day operations independently, smooth scheduling, and peace of mind for leadership.',
          },
        },
        {
          slug: 'arquitetura-sistemas-experiencias',
          title: 'Integrated Strategy, Brand & Tech',
          subtitle: 'When clear operations and sharp presence work together',
          category: 'Obvious Choice Method',
          scope: 'Strategy & Tech',
          image: '/src/assets/images/project_monolith_1795526752876.jpg',
          featured: true,
          summary:
            'Connecting bottleneck diagnosis, creative direction, and custom engineering under one cohesive execution.',
          decisionDetails: {
            contexto:
              'Companies hiring disconnected vendors — one for web, another for ads, another for software — without strategic alignment.',
            desafio:
              'Eliminating fragmented tools and ensuring processes, messaging, and technology serve the exact same objective.',
            direcionamento:
              'Apply the three stages of the Obvious Choice Method uniting engineering execution (Lumo) and creative direction (Krios Creative).',
            solucao:
              'End-to-end coordination covering bottleneck diagnosis, internal organization, and tailored digital delivery.',
            impacto:
              'Operations built to sustain growth and a brand positioned as the client’s natural choice.',
          },
        },
      ],
      workPage: {
        kicker: 'Applied direction',
        title: 'Selected Projects',
        subtitle:
          'Practical applications of the Obvious Choice Method connecting operational diagnosis, organization, and positioning.',
      },
      workDetail: {
        backLabel: 'All projects',
        trackLabel: 'Focus',
        scopeLabel: 'Scope',
        headings: {
          contexto: 'Context',
          desafio: 'Bottleneck',
          direcionamento: 'Organization',
          solucao: 'Implementation',
          impacto: 'Outcome',
        },
        moreProjects: 'More Projects',
      },
    },
    socialProof: {
      kicker: 'The Proof',
      title: 'No tool fixes anything when the business still depends on a single person.',
      subtitle: "Dr. Bruna's case",
      beforeLabel: 'Before',
      beforeItems: [
        'Messages were getting lost on WhatsApp',
        'Scheduling stalled whenever she had to work alone',
        'There was fear of growing and losing control',
        'The clinic depended far too much on her presence',
      ],
      afterLabel: 'After',
      afterItems: [
        'The team began running daily operations independently',
        'Messages stopped slipping through the cracks',
        'The clinic operated smoothly even in her absence',
        'She gained peace of mind to focus on other responsibilities',
      ],
      closing:
        'The point was never installing another tool. It was organizing operations so the clinic could run without relying on one person for everything.',
      video: {
        id: 'video-principal',
        label: 'The Proof · Video testimonial',
        orientation: 'portrait',
        authorName: "Dr. Bruna's case",
        authorRole: 'Specialized dental clinic',
        context: 'Operational organization and team autonomy',
        durationHint: '9:16 format · Video testimonial',
        videoUrl: 'https://youtube.com/shorts/lrhIuCBxF9g?feature=share',
        posterUrl: 'https://i.ytimg.com/vi/lrhIuCBxF9g/hqdefault.jpg',
      },
      placeholderBadge: 'Placeholder slot',
      watchLabel: 'Watch testimonial',
      placeholderLabel: 'Watch testimonial',
      inlineMissingHint: 'Add the video file or URL in src/data/socialProofData.ts.',
      playAriaPrefix: 'Play',
      infoAriaPrefix: 'View details for',
      closeModalAria: 'Close video modal',
    },
    testimonials: {
      kicker: 'Why tools alone fall short',
      title: 'What must come before the tool',
      subtitle:
        'If the process is disorganized, layering software on top only speeds up the mess.',
      mobileCue: 'Tap to flip · Swipe →',
      cardKicker: 'Method principle',
      cardAriaSuffix: 'Flip card to view summary.',
      marks: {
        site: 'Positioning',
        crm: 'CRM',
        automation: 'Automation',
        strategy: 'Obvious',
      },
      items: [
        {
          id: 'v1',
          statement:
            'A new website does not fix weak positioning. Before redesigning pages, your presence must communicate value clearly among 50 options.',
          pillarTitle: 'Clear Positioning',
          pillarSubtitle: 'Value clarity before the storefront',
          iconId: 'site',
        },
        {
          id: 'v2',
          statement:
            'A CRM does not organize. Without defined response and follow-up workflows, it only logs opportunities while they still go cold.',
          pillarTitle: 'CRM Does Not Organize',
          pillarSubtitle: 'Process defined before software',
          iconId: 'crm',
        },
        {
          id: 'v3',
          statement:
            'Automation does not fix a bad process. Automating without structure simply makes the mess move faster.',
          pillarTitle: 'Never Speed Up Chaos',
          pillarSubtitle: 'Organize first, automate second',
          iconId: 'automation',
        },
        {
          id: 'v4',
          statement:
            'Whoever is obvious does not need to constantly convince, compete on price, or stay trapped in comparisons.',
          pillarTitle: 'The Obvious Choice',
          pillarSubtitle: 'Smooth operations and natural preference',
          iconId: 'strategy',
        },
      ],
    },
    thoughts: {
      kicker: 'Who leads it',
      title: 'Enzo Lutiê & Partnerships',
      leadPrimary:
        'I do not sell tools. First I uncover what is keeping your business from running better.',
      leadSecondary:
        'I identify where clients slip away, organize what blocks operations, and connect engineering execution (Lumo) with positioning and creative direction (Krios Creative) only where it serves the strategy.',
      synthesisTag: 'Obvious Choice Method',
      synthesisTitle: 'Before being chosen, your business has to work the way it should.',
      synthesisBody:
        'The bottleneck is rarely a missing tool. It is not knowing what needs to be organized before using it.',
      synthesisCta: 'Explore full perspective',
      articles: [
        {
          slug: 'conducao-de-projetos-na-lumo',
          tag: 'Execution & Technology · Lumo',
          title: 'Lumo: technology only enters when it serves the strategy',
          excerpt:
            'At Lumo, websites, CRMs, and automations are built after diagnosing bottlenecks and organizing workflows — never the other way around.',
          image: '/src/assets/images/blog_editorial_1_1795526753222.jpg',
          featuredOnHome: true,
          sections: [
            {
              heading: 'Understand first. Implement second.',
              paragraphs: [
                'A CRM does not organize. Automation does not fix a broken process. Before writing code or configuring software, we map where opportunities are leaking.',
                'At Lumo, I help lead web, software, CRM, and automation initiatives only after aligning the real operational workflow.',
              ],
            },
            {
              heading: 'The right tool on the right bottleneck',
              paragraphs: [
                'Once operations have clarity and defined ownership, technology stops accelerating chaos and starts supporting sustainable autonomy.',
              ],
            },
          ],
        },
        {
          slug: 'parceria-na-krios-creative',
          tag: 'Positioning · Krios Creative',
          title: 'Krios Creative: making your business perceived as the obvious choice',
          excerpt:
            'At Krios Creative, messaging, visual identity, and digital presence translate operational strength so clients choose you naturally.',
          image: '/src/assets/images/blog_editorial_2_1795526752783.jpg',
          featuredOnHome: true,
          sections: [
            {
              heading: 'Whoever is obvious never competes on price',
              paragraphs: [
                'Your customer has 50 options and chooses the obvious one, not just the best on paper. When digital presence fails to communicate value clearly, strong companies get dragged into price wars.',
                'At Krios Creative, we align identity, copy, and digital experience with an organized operation to remove friction and earn immediate trust.',
              ],
            },
          ],
        },
        {
          slug: 'o-problema-antes-da-tecnologia',
          tag: 'The Problem',
          title: 'Why adding more tools only accelerates the mess',
          excerpt:
            'If the process is disorganized, why would adding a CRM, automation, or new website on top of it fix anything?',
          image: '/src/assets/images/project_verbena_1795526752076.jpg',
          featuredOnHome: false,
          sections: [
            {
              heading: 'The problem is rarely a lack of tools',
              paragraphs: [
                'The team replies late on WhatsApp. Leads arrive and nobody follows up consistently. Scheduling stalls whenever you step away.',
                'The temptation is to buy a CRM, automate replies, or rebuild the website. Without organized workflows, that only speeds up disorganization.',
                'First we pinpoint where things stall. Then we organize operations. Only then do we implement what truly moves the needle.',
              ],
            },
          ],
        },
      ],
      blogPage: {
        kicker: 'Obvious Choice Method',
        title: 'Perspective, Method & Partnerships',
        subtitle:
          'How bottleneck diagnosis, technical execution (Lumo), and positioning (Krios Creative) work together to make your company the obvious choice.',
      },
      blogDetail: {
        backLabel: 'Back to About',
      },
    },
    contact: {
      kicker: 'How it starts',
      headline: 'The first step is not a project. It is a conversation.',
      intro:
        'The Obvious Choice Diagnosis is a free 30-minute conversation with no commitment. Together we will look at:',
      scenarios: [
        'Where your business is losing opportunities',
        'Why that is happening right now',
        'What makes the most sense to fix first',
        'Clarity on your current scenario and clear direction on next steps',
      ],
      closing:
        'No obligation to hire. Never starting by pushing software. First we understand. Then we decide.',
      ctaPrimary: 'Request my diagnosis',
      socialEmailLabel: 'Email',
      formTitle: 'Is your business being chosen or just trying to convince?',
      formSubtitle:
        'While you compete for attention and price, something inside the operation may be keeping your business from taking its rightful place. You might not lack demand — you may lack structure, clarity, and a process that follows through on incoming leads.',
      formClosing:
        'You do not have to figure it all out alone. Let us pinpoint what is holding things back and what needs to change. Whoever is obvious never has to convince.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      projectLabel: 'Where does your operation stall today?',
      projectPlaceholder:
        'Briefly share how inquiries, lead follow-ups, scheduling, or team autonomy work today...',
      errorRequired: 'Please complete all fields before sending.',
      submitLabel: 'Request my diagnosis',
      submitNote: 'Free 30-minute diagnosis. No strings attached.',
      successTitle: 'Diagnosis requested.',
      successBodyPrefix: 'Thank you, ',
      successBodySuffix:
        '. Your details have been received so we can pinpoint where your operation stalls and map the right next steps.',
      resetLabel: 'Send another message',
    },
    footer: {
      headline: 'Different from the lookalikes. Become unmistakable.',
      subheadline: 'Obvious Choice Method',
      description:
        'Strategy, operational structure, and positioning for companies that want to be chosen.',
      navTitle: 'Navigation',
      navItems: {
        home: 'Home',
        diagnosis: 'The Problem',
        practice: 'The Method',
        projects: 'Projects',
        contact: 'Diagnosis',
      },
      channelsTitle: 'Channels',
      handle: '@enzolutie',
      emailChannel: 'Email',
      signatureTitle: 'Obvious Choice',
      signatureSubtitle:
        'Strategy, operational structure, and positioning for companies that want to be chosen.',
      copyright: '© 2026 — All rights reserved.',
    },
  },
};
