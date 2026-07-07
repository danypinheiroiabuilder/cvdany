const cvData = {
  nome: 'Daniely Cristiny Pinheiro',
  cargo: 'Analista de Dados · BI · Controles Internos',
  local: 'Curitiba – PR',
  cvOpcoes: [
    { id: 'geral', label: 'CV Geral', descricao: 'Controles Internos · BI · Automação', arquivo: 'assets/cv/cv-geral.pdf', padrao: true },
    { id: 'controles', label: 'CV Controles Internos', descricao: 'Governança · Riscos · Compliance', arquivo: 'assets/cv/cv-controles-internos.pdf' },
    { id: 'powerbi', label: 'CV Power BI', descricao: 'BI · Dashboards · Automação', arquivo: 'assets/cv/cv-power-bi.pdf' },
  ],
  fraseEfeito: 'Transformo dados em clareza e controles em consistência. Meu trabalho acontece onde análise e governança se encontram — para que decisões tenham fundamento e resultados tenham sustentação.',
  destaques: [
    { valor: '10+', label: 'Anos de experiência' },
    { valor: '↑ 85%', label: 'Métricas gerenciais' },
    { valor: '↓ 80%', label: 'Tempo de entrega' },
  ],
  contato: {
    email: 'daany.crys.pinheiro@gmail.com',
    linkedin: 'https://www.linkedin.com/in/danielycpinheiro-dados',
    whatsapp: 'https://wa.me/5541988427128',
  },
  sobre: {
    paragrafos: [
      'Sou movida pela busca de clareza — aquela que nasce quando a informação deixa de ser excesso e passa a fazer sentido. Sempre me atraíram a lógica por trás das decisões, os processos bem estruturados e a capacidade dos números de revelar o que, à primeira vista, parece disperso.',
      'Vejo os dados como uma linguagem de leitura do negócio: não apenas para medir, mas para organizar, revelar e orientar. Meu trabalho parte dessa convicção — transformar complexidade em entendimento e análise em direção, com consistência, sensibilidade e propósito.',
      'Minha abordagem combina análise rigorosa, automação inteligente (Power Query, DAX) e foco em resultados que sustentam no tempo — do desenvolvimento à governança.',
    ],
    destaque: {
      titulo: 'Além do meu trabalho como CLT:',
      texto: 'Sou cofundadora da Exclã Soluções — iniciativa em que dados, estrutura e visão estratégica se unem para apoiar empresas em crescimento com mais clareza e direção. Atuação em paralelo à carreira CLT.',
    },
  },
  contatoIntro: 'Se você quer conversar sobre projetos, indicadores, BI ou governança de processos — ou entender como posso contribuir com resultados — é só me chamar.',
  comoEuTrabalho: {
    subtitulo: 'Do dado bruto à decisão — com método, rigor e clareza',
    passos: [
      {
        icone: 'table',
        titulo: 'Coleta',
        descricao: 'Converso com quem vive o processo, mapeio fontes e alinho com stakeholders o que realmente precisa ser medido.',
      },
      {
        icone: 'brain',
        titulo: 'Transformação',
        descricao: 'Automatizo com Power Query o que antes era manual, eliminando retrabalho e garantindo consistência.',
      },
      {
        icone: 'chart',
        titulo: 'Dashboard',
        descricao: 'Construo visualizações e KPIs que traduzem números em leitura gerencial para diretoria e gestores.',
      },
      {
        icone: 'shield',
        titulo: 'Governança',
        descricao: 'Estruturo controles, riscos e processos pensados para sustentar resultados no tempo — não apenas reportar.',
      },
    ],
  },
  experiencias: [
    {
      cargo: 'Analista de Controles Internos I',
      empresa: 'Sicredi Medicred — Curitiba/PR',
      periodo: 'jan/2026 — Atual',
      destaque: '↑ 85% na visualização de métricas gerenciais',
      descricao: [
        'Desenvolvimento de dashboards executivos em Power BI e KPIs gerenciais para diretoria e gerentes.',
        'Automação de relatórios com Excel Avançado e Power Query, reduzindo o tempo de entrega de 3 dias para menos de 1 hora.',
        'Estruturação de indicadores gerenciais, métricas de auditoria e reportes executivos.',
        'Atuação em matrizes de risco, mapeamento de riscos operacionais e ações de mitigação.',
      ],
    },
    {
      cargo: 'Assistente de Controles Internos',
      empresa: 'Sicredi Medicred — Curitiba/PR',
      periodo: 'mar/2023 — dez/2025',
      selo: {
        titulo: 'Protagonista do Ano',
        texto: 'Reconhecimento Sicredi Medicred por desempenho de destaque',
      },
      descricao: [
        'Elaboração de relatórios gerenciais, painéis de acompanhamento e apoio a auditorias internas e externas.',
        'Desenvolvimento e atualização de matrizes de risco e ações de controle.',
      ],
    },
    {
      cargo: 'Assistente Administrativo Financeiro',
      empresa: 'Grupo Positivo — Curitiba/PR',
      periodo: 'dez/2020 — mar/2023',
      destaque: '↓ 80% no tempo de disponibilização de informações',
      descricao: [
        'Análise de dados, KPIs e controles gerenciais para suporte à tomada de decisão no financeiro jurídico.',
        'Criação de planilha automatizada para cálculo de datas e valores.',
        'Implementação de painel gerencial para acompanhamento do fluxo de documentações jurídicas.',
      ],
    },
    {
      cargo: 'Analista Administrativo',
      empresa: 'Paraná Banco S/A — Curitiba/PR',
      periodo: 'jan/2015 — set/2019',
      descricao: [
        'Análise documental, crédito consignado, cálculo de margem e prevenção à fraude.',
        'Geração de indicadores operacionais para suporte à gestão.',
        'Evolução interna de Assistente para Analista Administrativo.',
      ],
    },
    {
      cargo: 'Assistente Administrativo',
      empresa: 'J. Malucelli Agenciamento — Curitiba/PR',
      periodo: 'jul/2013 — dez/2014',
      descricao: [
        'Registro e conferência de contratos, organização documental e suporte ao fluxo contratual.',
      ],
    },
  ],
  formacao: [
    {
      curso: 'Bacharelado em Administração',
      instituicao: 'Centro Universitário Santa Cruz de Curitiba',
      periodo: 'jul/2013',
      descricao: 'Base em gestão, processos organizacionais, visão sistêmica e tomada de decisão empresarial.',
    },
    {
      curso: 'Pós-graduação em Controladoria e Finanças Empresariais',
      instituicao: 'Centro Universitário Santa Cruz de Curitiba',
      periodo: 'dez/2016',
      descricao: 'Aprofundamento em controles, análise financeira, visão estratégica e sustentação dos resultados.',
    },
    {
      curso: 'Bacharelado em Ciências Contábeis',
      instituicao: 'Centro Universitário Santa Cruz de Curitiba',
      periodo: 'jul/2020',
      descricao: 'Ênfase em análise financeira, controles, interpretação de informações e rigor na leitura dos dados.',
    },
    {
      curso: 'Executive MBA em Análises de Dados',
      instituicao: 'UniFast',
      periodo: '2024 — 2025',
      descricao: 'Formação executiva focada em análise de dados, visualização, automação e IA aplicada à tomada de decisão.',
    },
  ],
  certificacaoGrupos: [
    {
      titulo: 'BI & Excel',
      certificados: [
        { nome: 'Método 3D no Power BI', instituicao: 'Doutores do Excel', horas: '30h' },
        { nome: 'Especialista em Dashboards no Excel', instituicao: 'Doutores do Excel' },
        { nome: 'Excel Avançado', instituicao: 'Doutores do Excel' },
        { nome: 'Simplifica Power BI Express', instituicao: 'Simplifica Treinamentos', horas: '10h' },
      ],
    },
    {
      titulo: 'Liderança & Gestão',
      certificados: [
        { nome: 'Liderança de Alta Performance', instituicao: 'Doutores do Excel', horas: '17h' },
        { nome: 'Formação em Liderança', instituicao: 'Escola Conquer', horas: '10h' },
      ],
    },
    {
      titulo: 'Governança & Processos',
      certificados: [
        { nome: 'Governança Corporativa', instituicao: 'FM2S', horas: '6h' },
        { nome: 'Lean Six Sigma Yellow Belt', instituicao: 'Certificação Profissional', horas: '24h' },
      ],
    },
  ],
  habilidadeGrupos: [
    {
      titulo: 'BI & Visualização',
      icone: 'chart',
      skills: ['Power BI', 'Power Pivot / DAX'],
    },
    {
      titulo: 'Excel & Automação',
      icone: 'table',
      skills: ['Power Query', 'Excel Avançado'],
    },
    {
      titulo: 'Controles & Riscos',
      icone: 'shield',
      skills: ['Controles Internos', 'Gestão de Processos'],
    },
    {
      titulo: 'Análise & Estratégia',
      icone: 'brain',
      skills: ['Análise de Dados & KPIs', 'Análise Assistida por IA'],
    },
  ],
  habilidades: [
    { nome: 'Power BI', pct: '90–95', width: '92%', contexto: 'Dashboards para C-level, DAX avançado e modelagem orientada à tomada de decisão', ferramentas: 'Power BI Desktop · Power BI Service · DAX Studio' },
    { nome: 'Power Query', pct: '85–90', width: '87%', contexto: 'Transformação e automação de dados — da fonte ao modelo, sem intervenção manual', ferramentas: 'Power Query Editor · Linguagem M' },
    { nome: 'Power Pivot / DAX', pct: '85–90', width: '87%', contexto: 'Modelagem analítica, medidas calculadas e relações entre tabelas', ferramentas: 'Power Pivot · DAX · Modelo de Dados' },
    { nome: 'Excel Avançado', pct: '90–95', width: '95%', contexto: 'Fórmulas complexas, tabelas dinâmicas e automações que eliminam trabalho manual', ferramentas: 'Power Query · Power Pivot · Tabelas Dinâmicas · VBA' },
    { nome: 'Controles Internos', pct: '85–90', width: '90%', contexto: 'Mapeamento AS-IS/TO-BE, matriz de riscos e planos de ação estruturados', ferramentas: 'Matriz de Riscos · Mapeamento de Processos' },
    { nome: 'Análise de Dados & KPIs', pct: '90–95', width: '93%', contexto: 'Definição de KPIs aderentes à estratégia e comunicação de insights para gestores', ferramentas: 'Power BI · Excel · Análise Exploratória' },
    { nome: 'Gestão de Processos', pct: '85–90', width: '88%', contexto: 'Mapeamento e redesenho de processos com foco em eficiência e redução de riscos', ferramentas: 'Fluxogramas · BPM · Documentação Estruturada' },
    { nome: 'Análise Assistida por IA', pct: '80–85', width: '82%', contexto: 'Uso criterioso de IA para ampliar análise e acelerar estruturação de decisões', ferramentas: 'ChatGPT · Copilot · Gemini' },
  ],
  softSkills: ['Comunicação Executiva — apresentação de dashboards e KPIs à diretoria e gerentes na Sicredi Medicred', 'Gestão de Projetos Analíticos — automação de relatórios na Sicredi Medicred, reduzindo o tempo de entrega de 3 dias para menos de 1 hora', 'Resolução de Problemas — estruturação de indicadores gerenciais de auditoria e matrizes de risco na Sicredi Medicred'],
  projetos: [
    {
      titulo: 'Sistema Integrado de Gestão Clínica',
      tipo: 'Excel · Access · BI',
      descricao: '[Projeto Exclã Soluções] Solução modular em Excel e Access com Power Query e Power Pivot que eliminou silos de informação, centralizando faturamento, auditoria, estoque e indicadores em uma única fonte de verdade com visão analítica da operação.',
      tecnologias: ['Excel', 'Access', 'Power Query', 'Power Pivot'],
      imagens: [
        'images/Sistema Integrado de Gestão Clínica (1).jpg',
        'images/Sistema Integrado de Gestão Clínica (2).jpg',
        'images/Sistema Integrado de Gestão Clínica (3).jpg',
        'images/Sistema Integrado de Gestão Clínica.jpg',
      ],
      contexto: ['Exclã Soluções', 'Confidencial'],
    },
    {
      titulo: 'Indicadores de Cobrança e Recuperação de Crédito',
      tipo: 'Excel · Indicadores',
      descricao: '[Desenvolvimento profissional] Estruturação de indicadores para monitorar inadimplência, efetividade de cobrança e recuperação financeira com clareza no ciclo completo, transformando dados dispersos em visão consolidada para gestores.',
      tecnologias: ['Excel', 'KPIs', 'Indicadores'],
      imagens: [
        'images/Indicadores de Cobrança e Recuperação de Crédito (1).jpg',
        'images/Indicadores de Cobrança e Recuperação de Crédito (2).jpg',
      ],
      contexto: ['Ambiente CLT', 'Dados anonimizados'],
    },
    {
      titulo: 'Sistema de Agenda e Confirmação de Consultas',
      tipo: 'Excel · Automação',
      descricao: '[Projeto Exclã Soluções] Agenda com calendário interativo e automação de confirmação via WhatsApp que eliminou controle manual de agendamentos, centralizando confirmação de presença e histórico em um único fluxo, melhorando previsibilidade operacional.',
      tecnologias: ['Excel', 'Automação', 'WhatsApp'],
      imagens: [
        'images/Sistema de Agenda e Confirmação de Consultas (1).jpg',
        'images/Sistema de Agenda e Confirmação de Consultas (2).jpg',
        'images/Sistema de Agenda e Confirmação de Consultas (3).jpg',
      ],
      contexto: ['Exclã Soluções', 'Confidencial'],
    },
    {
      titulo: 'Dashboard Veterinário',
      tipo: 'Power BI · KPIs',
      descricao: '[Desenvolvimento pessoal] Painéis analíticos que transformaram relatórios manuais em visão consolidada de indicadores clínicos e operacionais, proporcionando ao gestor leitura rápida da rotina e facilitação para tomada de decisão gerencial.',
      tecnologias: ['Power BI', 'KPIs', 'Dashboards'],
      imagens: [
        'images/Dashboard Veterinário1.jpg',
        'images/Dashboard Veterinário2.jpg',
      ],
      contexto: ['Uso pessoal'],
    },
    {
      titulo: 'Controle Financeiro de Aluguel',
      tipo: 'Excel · Finanças',
      descricao: '[Desenvolvimento pessoal] Planilha estruturada que centralizou informações dispersas de recebimentos, inadimplência e fluxo de aluguéis em um único painel, fornecendo visão clara do ciclo financeiro recorrente com indicadores de desempenho.',
      tecnologias: ['Excel', 'KPIs', 'Controles Financeiros'],
      imagens: ['images/Controle Financeiro de Aluguel.jpg'],
      contexto: ['Uso pessoal'],
    },
  ],
};

const icons = {
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452H17.01v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.584V9h3.297v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a1.914 1.914 0 1 1 0-3.828 1.914 1.914 0 0 1 0 3.828zm1.65 13.019H3.684V9h3.303v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  graduation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
  certificate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M12 18v4"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
  chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  images: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
};

const cvDownloadState = { selectedId: null };

const galleryState = { projectIndex: 0, imageIndex: 0 };

const skillIconMap = {
  chart: icons.chart,
  table: icons.table,
  shield: icons.shield,
  brain: icons.brain,
};

const THEME_KEY = 'dcp-cv-theme';

function initSeoMeta() {
  const base = window.location.href.split('#')[0].split('?')[0];
  const imageUrl = base.replace(/\/[^/]*$/, '/') + encodeURI('images/fotodany.png');
  ['og-url', 'canonical-url'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.setAttribute(el.tagName === 'LINK' ? 'href' : 'content', base);
  });
  ['og-image', 'twitter-image'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.setAttribute('content', imageUrl);
  });
}

function renderHero() {
  document.getElementById('hero-name').textContent = cvData.nome;
  document.getElementById('hero-role').textContent = cvData.cargo + ' · ' + cvData.local;
  document.title = cvData.nome + ' — ' + cvData.cargo;

  const availabilityEl = document.getElementById('hero-availability');
  if (availabilityEl) availabilityEl.hidden = true;

  document.getElementById('hero-stats').innerHTML = cvData.destaques.map(function (d) {
    return '<div class="hero-stat"><span class="hero-stat__value">' + d.valor + '</span><span class="hero-stat__label">' + d.label + '</span></div>';
  }).join('');

  document.getElementById('hero-actions').innerHTML =
    '<a href="#contato" class="btn-primary">' + icons.chat + ' Vamos conversar</a>' +
    '<div class="cv-download">' +
    '<button type="button" class="btn-secondary cv-download__btn" id="btn-download-cv">' + icons.download + ' Baixar CV</button>' +
    '<button type="button" class="btn-secondary cv-download__toggle" id="cv-download-toggle" aria-label="Escolher versão do CV" aria-haspopup="true" aria-expanded="false">' + icons.chevronDown + '</button>' +
    '<ul class="cv-download__menu" id="cv-download-menu" role="menu" hidden>' +
    cvData.cvOpcoes.map(function (o) {
      return '<li role="none"><button type="button" class="cv-download__option" data-cv-id="' + o.id + '" role="menuitem">' +
        '<span class="cv-download__option-label">' + o.label + '</span>' +
        '<span class="cv-download__option-desc">' + o.descricao + '</span>' +
        '</button></li>';
    }).join('') +
    '</ul></div>';

  const initials = cvData.nome.split(' ').map(function (n) { return n[0]; }).slice(0, 3).join('').toUpperCase();
  document.getElementById('nav-logo').textContent = initials;

  const contato = cvData.contato;
  const contacts = [];
  if (contato.linkedin) contacts.push({ href: contato.linkedin, label: 'LinkedIn', icon: icons.linkedin, external: true });
  if (contato.whatsapp) contacts.push({ href: contato.whatsapp, label: 'WhatsApp', icon: icons.whatsapp, external: true });
  if (contato.email) contacts.push({ href: 'mailto:' + contato.email, label: 'E-mail', icon: icons.email });

  document.getElementById('hero-contacts').innerHTML = contacts.map(function (c) {
    return '<a href="' + c.href + '" class="btn-contact"' +
      (c.external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
      c.icon + c.label + '</a>';
  }).join('');
}

function renderSobre() {
  const el = document.getElementById('sobre-content');
  const sobre = cvData.sobre;
  el.innerHTML =
    sobre.paragrafos.map(function (p) { return '<p class="sobre__text">' + p + '</p>'; }).join('') +
    '<div class="sobre__destaque"><strong>' + sobre.destaque.titulo + '</strong><br>' + sobre.destaque.texto + '</div>';
}

function renderComoEuTrabalho() {
  const el = document.getElementById('workflow-steps');
  if (!el) return;

  const data = cvData.comoEuTrabalho;
  const subtitleEl = document.getElementById('workflow-subtitle');
  if (subtitleEl) subtitleEl.textContent = data.subtitulo;
  el.innerHTML = data.passos.map(function (passo, i) {
    const icon = icons[passo.icone] || icons.chart;
    const arrow = i < data.passos.length - 1
      ? '<span class="workflow__arrow" aria-hidden="true">' + icons.chevronRight + '</span>'
      : '';
    return '<article class="workflow__step" style="transition-delay:' + (i * 0.1) + 's">' +
      '<div class="workflow__step-icon">' + icon + '</div>' +
      '<span class="workflow__step-num">0' + (i + 1) + '</span>' +
      '<h3 class="workflow__step-title">' + passo.titulo + '</h3>' +
      '<p class="workflow__step-desc">' + passo.descricao + '</p>' +
      '</article>' + arrow;
  }).join('');
}

function renderExperiencias() {
  document.getElementById('timeline').innerHTML = cvData.experiencias.map(function (exp, i) {
    const selo = exp.selo
      ? '<div class="timeline__selo" role="status">' +
        '<span class="timeline__selo-icon" aria-hidden="true">' + icons.certificate + '</span>' +
        '<div class="timeline__selo-content">' +
        '<strong class="timeline__selo-titulo">' + exp.selo.titulo + '</strong>' +
        '<span class="timeline__selo-texto">' + exp.selo.texto + '</span>' +
        '</div></div>'
      : '';
    const destaque = exp.destaque ? '<span class="timeline__result">' + exp.destaque + '</span>' : '';
    return '<div class="timeline__item" style="transition-delay:' + (i * 0.12) + 's">' +
      '<div class="timeline__card">' +
      '<div class="timeline__header"><h3 class="timeline__cargo">' + exp.cargo + '</h3>' +
      '<span class="timeline__periodo">' + exp.periodo + '</span></div>' +
      '<p class="timeline__empresa">' + exp.empresa + '</p>' +
      selo +
      '<ul class="timeline__descricao">' + exp.descricao.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul>' +
      destaque + '</div></div>';
  }).join('');
}

function renderFormacao() {
  document.getElementById('education-grid').innerHTML = cvData.formacao.map(function (edu, i) {
    const periodo = edu.periodo ? '<p class="education-card__periodo">' + edu.periodo + '</p>' : '';
    return '<div class="education-card" style="transition-delay:' + (i * 0.1) + 's">' +
      '<div class="education-card__icon">' + icons.graduation + '</div>' +
      '<h3 class="education-card__curso">' + edu.curso + '</h3>' +
      '<p class="education-card__instituicao">' + edu.instituicao + '</p>' + periodo +
      '<p class="education-card__descricao">' + edu.descricao + '</p></div>';
  }).join('');

  const gruposHtml = cvData.certificacaoGrupos.map(function (grupo, gi) {
    let cardIndex = 0;
    const cardsHtml = grupo.certificados.map(function (cert) {
      const horas = cert.horas ? '<p class="cert-card__horas">' + cert.horas + '</p>' : '';
      return '<div class="cert-card" style="transition-delay:' + (cardIndex++ * 0.08) + 's">' +
        '<div class="cert-card__icon">' + icons.certificate + '</div>' +
        '<h4 class="cert-card__nome">' + cert.nome + '</h4>' +
        '<p class="cert-card__inst">' + cert.instituicao + '</p>' + horas + '</div>';
    }).join('');
    return '<div class="certifications__group" style="transition-delay:' + (gi * 0.15) + 's">' +
      '<h3 class="certifications__group-title">' + grupo.titulo + '</h3>' +
      '<div class="certifications__grid">' + cardsHtml + '</div></div>';
  }).join('');

  document.getElementById('certifications').innerHTML =
    '<h3 class="certifications__title">Certificações</h3>' +
    gruposHtml;
}

function getSkillByName(nome) {
  return cvData.habilidades.find(function (s) { return s.nome === nome; });
}

function renderHabilidades() {
  function skillItem(s, i) {
    return '<div class="skill-item" style="transition-delay:' + (i * 0.08) + 's">' +
      '<div class="skill-meta"><span class="skill-name">' + s.nome + '</span><span class="skill-pct">' + s.pct + '</span></div>' +
      '<div class="skill-bar-track"><div class="skill-bar-fill" data-width="' + s.width + '"></div></div>' +
      '<span class="skill-ctx">' + s.contexto + '</span>' +
      '<div class="skill-tools"><span>' + s.ferramentas + '</span></div></div>';
  }

  const groupsHtml = cvData.habilidadeGrupos.map(function (grupo, gi) {
    const skills = grupo.skills.map(getSkillByName).filter(Boolean);
    const icon = skillIconMap[grupo.icone] || icons.chart;
    return '<article class="skill-group-card" style="transition-delay:' + (gi * 0.1) + 's">' +
      '<div class="skill-group-card__header">' +
      '<div class="skill-group-card__icon">' + icon + '</div>' +
      '<h3 class="skill-group-card__title">' + grupo.titulo + '</h3></div>' +
      '<div class="skill-group-card__body">' + skills.map(skillItem).join('') + '</div></article>';
  }).join('');

  const softHtml = cvData.softSkills.map(function (s) {
    return '<span class="soft-badge">' + s + '</span>';
  }).join('');

  document.getElementById('skills-grid').innerHTML =
    '<div class="skills-groups">' + groupsHtml + '</div>' +
    '<div class="soft-skills-section reveal">' +
    '<h3 class="soft-skills__title">Competências Comportamentais</h3>' +
    '<div class="soft-skills">' + softHtml + '</div></div>';
}

function getProjectImages(proj) {
  if (proj.imagens && proj.imagens.length) return proj.imagens;
  if (proj.imagem) return [proj.imagem];
  return [];
}

function renderProjetos() {
  document.getElementById('projects-grid').innerHTML = cvData.projetos.map(function (proj, i) {
    const imagens = getProjectImages(proj);
    const capa = imagens[0] || '';
    const ctx = proj.contexto.map(function (c) {
      const cls = c.toLowerCase().includes('exclã') ? 'tag tag--excla' : 'tag tag--ctx';
      return '<span class="' + cls + '">' + c + '</span>';
    }).join('');
    const countLabel = imagens.length > 1 ? imagens.length + ' fotos' : 'Ver imagem';
    const thumb = capa
      ? '<button type="button" class="project-card__thumb" data-project-index="' + i + '" aria-label="Abrir galeria: ' + proj.titulo + '">' +
        '<img src="' + encodeURI(capa) + '" alt="' + proj.titulo + '" loading="lazy" class="project-card__img">' +
        '<span class="project-card__overlay">' + icons.images + ' ' + countLabel + '</span></button>'
      : '';
    const galleryBtn = capa
      ? '<button type="button" class="project-card__gallery-btn" data-project-index="' + i + '">' +
        icons.images + ' Ver galeria</button>'
      : '';
    return '<article class="project-card" style="transition-delay:' + (i * 0.12) + 's">' +
      thumb +
      '<div class="project-card__body">' +
      '<span class="project-card__tipo">' + proj.tipo + '</span>' +
      '<h3 class="project-card__titulo">' + proj.titulo + '</h3>' +
      '<p class="project-card__descricao">' + proj.descricao + '</p>' +
      '<div class="project-card__tags">' + ctx + '</div>' +
      '<div class="project-card__tech">' +
      proj.tecnologias.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') +
      '</div>' + galleryBtn + '</div></article>';
  }).join('');
}

function updateGalleryView() {
  const modal = document.getElementById('gallery');
  if (!modal) return;

  const proj = cvData.projetos[galleryState.projectIndex];
  const imagens = getProjectImages(proj);
  if (!imagens.length) return;

  const total = imagens.length;
  if (galleryState.imageIndex >= total) galleryState.imageIndex = 0;
  if (galleryState.imageIndex < 0) galleryState.imageIndex = total - 1;

  const src = imagens[galleryState.imageIndex];
  const title = document.getElementById('gallery-title');
  const img = document.getElementById('gallery-image');
  const counter = document.getElementById('gallery-counter');
  const thumbs = document.getElementById('gallery-thumbs');
  const prevBtn = modal.querySelector('.gallery__nav--prev');
  const nextBtn = modal.querySelector('.gallery__nav--next');

  if (title) title.textContent = proj.titulo;
  if (img) {
    img.src = encodeURI(src);
    img.alt = proj.titulo + ' — imagem ' + (galleryState.imageIndex + 1) + ' de ' + total;
  }
  if (counter) counter.textContent = (galleryState.imageIndex + 1) + ' / ' + total;

  if (prevBtn) prevBtn.style.display = total > 1 ? '' : 'none';
  if (nextBtn) nextBtn.style.display = total > 1 ? '' : 'none';
  if (thumbs) thumbs.style.display = total > 1 ? '' : 'none';

  if (thumbs && total > 1) {
    thumbs.innerHTML = imagens.map(function (url, idx) {
      return '<button type="button" class="gallery__thumb' + (idx === galleryState.imageIndex ? ' gallery__thumb--active' : '') +
        '" data-image-index="' + idx + '" aria-label="Imagem ' + (idx + 1) + '">' +
        '<img src="' + encodeURI(url) + '" alt="" loading="lazy"></button>';
    }).join('');

    thumbs.querySelectorAll('.gallery__thumb').forEach(function (btn) {
      btn.addEventListener('click', function () {
        galleryState.imageIndex = parseInt(btn.dataset.imageIndex, 10);
        updateGalleryView();
      });
    });
  }
}

function openGallery(projectIndex, imageIndex) {
  const modal = document.getElementById('gallery');
  if (!modal) return;

  galleryState.projectIndex = projectIndex;
  galleryState.imageIndex = imageIndex || 0;
  updateGalleryView();

  modal.hidden = false;
  modal.classList.add('gallery--open');
  document.body.classList.add('gallery-open');

  const closeBtn = modal.querySelector('.gallery__close');
  if (closeBtn) closeBtn.focus();
}

function closeGallery() {
  const modal = document.getElementById('gallery');
  if (!modal) return;

  modal.classList.remove('gallery--open');
  modal.hidden = true;
  document.body.classList.remove('gallery-open');

  const img = document.getElementById('gallery-image');
  if (img) img.src = '';
}

function initGallery() {
  const modal = document.getElementById('gallery');
  if (!modal) return;

  modal.querySelector('.gallery__close').innerHTML = icons.close;
  modal.querySelector('.gallery__nav--prev').innerHTML = icons.chevronLeft;
  modal.querySelector('.gallery__nav--next').innerHTML = icons.chevronRight;

  document.querySelectorAll('[data-project-index]').forEach(function (el) {
    el.addEventListener('click', function () {
      openGallery(parseInt(el.dataset.projectIndex, 10), 0);
    });
  });

  modal.querySelector('.gallery__close').addEventListener('click', closeGallery);
  modal.querySelector('.gallery__backdrop').addEventListener('click', closeGallery);

  modal.querySelector('.gallery__nav--prev').addEventListener('click', function () {
    galleryState.imageIndex -= 1;
    updateGalleryView();
  });

  modal.querySelector('.gallery__nav--next').addEventListener('click', function () {
    galleryState.imageIndex += 1;
    updateGalleryView();
  });

  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowLeft') {
      galleryState.imageIndex -= 1;
      updateGalleryView();
    }
    if (e.key === 'ArrowRight') {
      galleryState.imageIndex += 1;
      updateGalleryView();
    }
  });
}

function renderContato() {
  document.getElementById('contato-intro').textContent = cvData.contatoIntro;
  const c = cvData.contato;
  const cards = [
    { href: c.linkedin, icon: icons.linkedin, title: 'LinkedIn', sub: 'linkedin.com/in/danielycpinheiro-dados', external: true },
    { href: c.whatsapp, icon: icons.whatsapp, title: 'WhatsApp', sub: 'Clique para abrir conversa', external: true },
    { href: 'mailto:' + c.email, icon: icons.email, title: 'E-mail', sub: c.email, external: false },
  ];
  document.getElementById('contact-cards').innerHTML = cards.map(function (card) {
    return '<a href="' + card.href + '" class="contact-card"' +
      (card.external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
      '<div class="contact-card__icon">' + card.icon + '</div>' +
      '<div class="contact-card__info"><strong>' + card.title + '</strong><span>' + card.sub + '</span></div></a>';
  }).join('');
}

function renderFooter() {
  const year = new Date().getFullYear();
  document.getElementById('footer-text').textContent =
    '© ' + year + ' ' + cvData.nome + ' · Obrigada por visitar';
  const c = cvData.contato;
  const links = [];
  if (c.email) links.push('<a href="mailto:' + c.email + '">Email</a>');
  if (c.linkedin) links.push('<a href="' + c.linkedin + '" target="_blank" rel="noopener noreferrer">LinkedIn</a>');
  if (c.whatsapp) links.push('<a href="' + c.whatsapp + '" target="_blank" rel="noopener noreferrer">WhatsApp</a>');
  document.getElementById('footer-links').innerHTML = links.join('');
}

function typewriter(text, elementId, speed) {
  const el = document.getElementById(elementId);
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = text;
    return;
  }
  let i = 0;
  speed = speed || 35;
  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  setTimeout(type, 600);
}

function initPhotoFallback() {
  const photo = document.getElementById('hero-photo');
  if (!photo) return;
  const fallbacks = ['images/fotodany.png'];
  let attempt = 0;
  photo.addEventListener('error', function () {
    if (attempt < fallbacks.length) {
      photo.src = fallbacks[attempt++];
    }
  });
}

function initProjectImageFallback() {
  document.querySelectorAll('.project-card__img').forEach(function (img) {
    img.addEventListener('error', function () {
      img.closest('.project-card__thumb').classList.add('project-card__thumb--placeholder');
      img.remove();
    });
  });
}

function getDefaultCvOpcao() {
  return cvData.cvOpcoes.find(function (o) { return o.padrao; }) || cvData.cvOpcoes[0];
}

function getSelectedCvOpcao() {
  if (cvDownloadState.selectedId) {
    const found = cvData.cvOpcoes.find(function (o) { return o.id === cvDownloadState.selectedId; });
    if (found) return found;
  }
  return getDefaultCvOpcao();
}

function updateCvMenuSelection(menu) {
  const selectedId = getSelectedCvOpcao().id;
  menu.querySelectorAll('.cv-download__option').forEach(function (btn) {
    const isSelected = btn.dataset.cvId === selectedId;
    btn.classList.toggle('is-selected', isSelected);
    btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
  });
}

function openCvMenu(menu, toggle) {
  menu.hidden = false;
  toggle.setAttribute('aria-expanded', 'true');
}

function closeCvMenu(menu, toggle) {
  menu.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
}

function downloadCv(arquivo) {
  const filename = arquivo.split('/').pop();
  if (location.protocol === 'file:') {
    const link = document.createElement('a');
    link.href = arquivo;
    link.download = filename;
    link.click();
    return;
  }
  fetch(arquivo, { method: 'HEAD' })
    .then(function (res) {
      if (res.ok) {
        window.location.href = arquivo;
      } else {
        window.print();
      }
    })
    .catch(function () { window.print(); });
}

function initCvDownload() {
  const wrap = document.querySelector('.cv-download');
  const btn = document.getElementById('btn-download-cv');
  const toggle = document.getElementById('cv-download-toggle');
  const menu = document.getElementById('cv-download-menu');
  if (!wrap || !btn || !toggle || !menu) return;

  cvDownloadState.selectedId = getDefaultCvOpcao().id;
  updateCvMenuSelection(menu);

  btn.addEventListener('click', function () {
    downloadCv(getSelectedCvOpcao().arquivo);
  });

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    if (menu.hidden) {
      openCvMenu(menu, toggle);
    } else {
      closeCvMenu(menu, toggle);
    }
  });

  menu.querySelectorAll('.cv-download__option').forEach(function (item) {
    item.addEventListener('click', function () {
      cvDownloadState.selectedId = item.dataset.cvId;
      updateCvMenuSelection(menu);
      closeCvMenu(menu, toggle);
    });
  });

  document.addEventListener('click', function (e) {
    if (!wrap.contains(e.target)) closeCvMenu(menu, toggle);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeCvMenu(menu, toggle);
  });
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  applyTheme(saved || preferred);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.innerHTML = theme === 'dark'
      ? '<span class="theme-icon theme-icon--sun" aria-hidden="true">' + icons.sun + '</span>'
      : '<span class="theme-icon theme-icon--moon" aria-hidden="true">' + icons.moon + '</span>';
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const siblings = entry.target.parentElement ? Array.from(entry.target.parentElement.children) : [];
        const delay = siblings.indexOf(entry.target) * 80;
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll(
    '.reveal, .timeline__item, .education-card, .project-card, .skill-item, .skill-group-card, .cert-card, .certifications__group, .sobre__text, .sobre__destaque, .workflow__step'
  ).forEach(function (el) { observer.observe(el); });
}

function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    bars.forEach(function (bar) {
      bar.style.width = bar.dataset.width || '0%';
    });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const target = fill.dataset.width || '0%';
        setTimeout(function () { fill.style.width = target; }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(function (bar) { observer.observe(bar); });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__link');
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('navbar--scrolled', window.scrollY > 50);
    const scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  });
}

function initParallax() {
  const photoWrapper = document.getElementById('hero-photo-wrapper');
  if (!photoWrapper || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.addEventListener('scroll', function () {
    if (window.scrollY < window.innerHeight) {
      photoWrapper.style.transform = 'translateY(' + (window.scrollY * 0.06) + 'px)';
    }
  });
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', function () {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initNavigation() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const links = document.querySelectorAll('.navbar__link, .navbar__logo, .hero__scroll, .hero__badge, .btn-primary');

  toggle.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
  });

  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = link.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
}

document.addEventListener('DOMContentLoaded', function () {
  initSeoMeta();
  initTheme();
  renderHero();
  renderSobre();
  renderComoEuTrabalho();
  renderExperiencias();
  renderFormacao();
  renderHabilidades();
  renderProjetos();
  renderContato();
  renderFooter();
  initPhotoFallback();
  initProjectImageFallback();
  initGallery();
  initCvDownload();
  typewriter(cvData.fraseEfeito, 'typewriter');
  initScrollAnimations();
  initSkillBars();
  initScrollSpy();
  initParallax();
  initBackToTop();
  initNavigation();

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) backToTop.innerHTML = icons.arrowUp;
});
