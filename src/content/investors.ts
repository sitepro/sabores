import type { InvestorContentByLang } from './investors.types';

export const investorContent: InvestorContentByLang = {
  pt: {
    meta: {
      title: 'Sabores do Mundo, Investimento em Gastronomia de Referência',
      description: 'Transforme um almoço corporativo em uma marca gastronômica de receita previsível com modelo SaaS, ticket premium e presença Michelin.',
    },

    nav: {
      items: [
        { label: 'Diagnóstico', href: '#diagnostico' },
        { label: 'Estratégia', href: '#estrategia' },
        { label: 'Números', href: '#numeros' },
        { label: 'Recorrência', href: '#recorrencia' },
        { label: 'Valuation', href: '#valuation' },
        { label: 'Roadmap', href: '#roadmap' },
      ],
      cta: 'Fale com um investidor',
    },

    hero: {
      eyebrow: 'Investimento em Gastronomia',
      title: 'Sabores do Mundo, marca de referência com receita previsível',
      highlight: 'De restaurante de almoço a plataforma de experiências gastronômicas recorrentes',
      subtitle: 'Reposicionamento estratégico, modelo SaaS tipo Costco e caminho Michelin em 24 meses',
      ctaPrimary: 'Solicitar apresentação',
      ctaSecondary: 'Conhecer a tese',
      metrics: [
        {
          label: 'Valuation Alvo',
          value: 'R$ 60 M a R$ 80 M',
          caption: 'Horizonte 5 anos',
        },
        {
          label: 'ARR Ano 2',
          value: 'R$ 2,35 M',
          caption: '950 membros ativos',
        },
        {
          label: 'EBITDA Ano 2',
          value: 'R$ 3,38 M',
          caption: '37,1% de margem',
        },
        {
          label: 'LTV/CAC',
          value: '29,8x',
          caption: 'Contra 3x de mercado',
        },
      ],
    },

    disclaimer: {
      title: 'Aviso de Integridade',
      text: 'Todos os números apresentados são cenários modelados, não dados contábeis auditados. Antes de apresentar a qualquer investidor, os números devem ser validados contra o DRE (Demonstração de Resultado do Exercício) real do restaurante.',
    },

    diagnosis: {
      eyebrow: 'Diagnóstico Atual',
      title: 'Um negócio sólido, mas sem inovação e sem previsibilidade financeira',
      intro: 'O Sabores do Mundo é uma operação lucrativa orientada por almoço corporativo. Porém, carece de diversificação de receita, diferenciação competitiva e governança de resultado. Oportunidade clara de reposicionamento.',
      painPoints: [
        {
          title: '69% da receita é almoço',
          description: 'Noites de domingo e segunda fracturam o faturamento. Sem receita recorrente, impossível projetar caixa.',
        },
        {
          title: 'Equipe com baixa inovação',
          description: 'Perfil operacional confiável, mas rígido. Falta liderança estratégica para crescimento e adaptação de mercado.',
        },
        {
          title: 'Turnover alto e desmotivação',
          description: 'Sem retirada de sócios, sem bônus de performance, sem plano de carreira. Clima de incerteza afeta experiência do cliente.',
        },
        {
          title: 'Reputação abaixo de concorrentes',
          description: 'Presença digital fraca, sem storytelling de marca. Clientes sabem do restaurante, mas não o recomendam.',
        },
      ],
      competition: {
        title: 'Matriz de Concorrência',
        headers: ['Concorrente', 'Pontos Fortes', 'Pontos Fracos'],
        rows: [
          {
            name: 'Sabor & Arte',
            strengths: 'Sustentabilidade, qualidade dos pratos',
            weaknesses: 'Sem destaque negativo',
          },
          {
            name: 'Gourmet Urbano',
            strengths: 'Inovação, eventos culturais',
            weaknesses: 'Preço elevado, experiência do cliente irregular',
          },
          {
            name: 'Bistrô Delícia',
            strengths: 'Tecnologia de pedidos, lucratividade',
            weaknesses: 'Redes sociais fracas, inovação limitada',
          },
          {
            name: 'Casa do Chef',
            strengths: 'Experiência do cliente, equipe grande',
            weaknesses: 'Qualidade dos pratos inconsistente',
          },
          {
            name: 'Sabores do Mundo',
            strengths: 'Sustentabilidade, variedade culinária',
            weaknesses: 'Reputação fraca, experiência do cliente irregular',
            highlight: true,
          },
        ],
      },
    },

    strategy: {
      eyebrow: 'Estratégia de Transformação',
      title: 'Reposicionar como polo gastronômico e cultural com gestão de resultado',
      intro: 'A estratégia combina reestruturação operacional, diferenciação de produto e novo modelo de receita. Objetivo: entrar no mapa da alta gastronomia com margens previsíveis.',
      restructuring: {
        title: 'Reestruturação de Pessoal',
        headers: ['Medida', 'Impacto Mensal', 'Racional'],
        rows: [
          {
            measure: 'Demitir sommelier',
            impact: '-R$ 3.750',
            rationale: 'Custo sem ROI direto no modelo almoço-driven. Drinks têm margem superior a vinho.',
          },
          {
            measure: 'Demitir garçom de custo desproporcional',
            impact: '-R$ 8.000',
            rationale: 'Salário desequilibra a folha. Reduz piso salarial, melhora remuneração média.',
          },
          {
            measure: 'Promover subchefe a Chef Executivo',
            impact: '-R$ 6.000',
            rationale: 'Mesma qualidade técnica, custo menor, continuidade de identidade visual.',
          },
          {
            measure: 'Promover gerente de sala a Gerente Geral',
            impact: '+R$ 2.500',
            rationale: 'Reduz custo de liderança em R$ 6.500 líquidos com promoção estratégica.',
          },
          {
            measure: 'Suspender retirada do sócio operacional',
            impact: '+R$ 15.000 em caixa',
            rationale: 'Medida emergencial até margem líquida ≥ 10%, formalizada em acordo societário.',
          },
        ],
        summary: 'Economia líquida projetada de R$ 15 mil a R$ 20 mil por mês. Impacto no EBITDA: +6 a 8 pontos percentuais. Equipe reduzida a 18 pessoas, todas com perfis estratégicos.',
      },
      experience: {
        title: 'Produto e Experiência Premium',
        items: [
          {
            title: 'Drinks autorais de assinatura',
            description: 'Cinco drinks autorais na linha "Sabores do Mundo no Copo", margem acima de 70%, desenvolvidos com barman de elite.',
          },
          {
            title: 'Descrição narrativa do cardápio',
            description: 'Storytelling em cada prato, louça e montagem refinadas. Posicionamento: culinária internacional saudável com experiência sensorial.',
          },
          {
            title: 'Atendimento elite',
            description: 'Equipe de salão apenas com profissionais de nível premium. Checklist diário de boas-vindas, tempo de prato, despedida.',
          },
          {
            title: 'Ficha técnica e controle de qualidade',
            description: 'Padronização técnica com Chef Executivo, consistência em todos os períodos, rastreabilidade de ingredientes.',
          },
        ],
      },
      revenueStreams: {
        title: 'Novas Janelas de Receita',
        items: [
          {
            title: 'Eventos temáticos mensais',
            description: 'Sabores da Itália, Festival de Vinhos, Noite Oriental. Métrica de corte: ocupação acima de 60% e lucro operacional positivo.',
          },
          {
            title: 'Happy Hour Gourmet',
            description: 'Quinta e sexta, música ao vivo, petiscos exclusivos, drinks autorais. Target: executivos em happy hour corporativo.',
          },
          {
            title: 'Café da Manhã Executivo',
            description: 'Sexta 8h às 10h, parceria com empresas e nutricionistas. Combina breakfast premium com consultoria nutricional.',
          },
          {
            title: 'Noite cultural mensal',
            description: 'Jazz, menu degustação e coquetelaria autoral. Atrai público classe média alta, jantares corporativos.',
          },
        ],
        projection: 'Projeção de eventos: 2 eventos por mês x 100 pessoas x ticket R$ 180 = R$ 36.000 por mês em receita adicional.',
      },
    },

    financials: {
      eyebrow: 'Análise Financeira',
      title: 'Ticket ajustado e novo fluxo de clientes geram crescimento sustentável',
      intro: 'Os cenários modelados comparam a operação atual com o estado pós-estratégia. Investimento total de R$ 35 mil em 90 dias gerou ROI de 150% a 160%.',
      operational: {
        title: 'Comparativo Operacional, Atual vs com Estratégia',
        headers: ['Indicador', 'Atual', 'Com Estratégia'],
        rows: [
          {
            indicator: 'Ticket médio',
            current: 'R$ 75',
            projected: 'R$ 110',
          },
          {
            indicator: 'Clientes por dia',
            current: '120',
            projected: '150',
          },
          {
            indicator: 'Receita mensal',
            current: 'R$ 270.000',
            projected: 'R$ 495.000',
          },
          {
            indicator: 'Custo operacional',
            current: '78%',
            projected: '68%',
          },
          {
            indicator: 'Lucro líquido mensal',
            current: 'R$ 59.400',
            projected: 'R$ 158.400',
          },
        ],
      },
      revenueChart: {
        title: 'Projeção de Receita Mensal',
        caption: 'Cenário conservador com reestruturação e novos eventos',
        data: [
          { name: 'Mês 1 (Soft Launch)', value: 270000, secondary: 310000 },
          { name: 'Mês 2', value: 280000, secondary: 350000 },
          { name: 'Mês 3', value: 295000, secondary: 390000 },
          { name: 'Mês 4', value: 310000, secondary: 430000 },
          { name: 'Mês 5', value: 330000, secondary: 460000 },
          { name: 'Mês 6', value: 360000, secondary: 495000 },
        ],
      },
      investments: {
        title: 'Investimentos e Retorno Esperado',
        headers: ['Ação', 'Valor', 'Retorno Esperado'],
        rows: [
          {
            action: 'Eventos e marketing',
            amount: 'R$ 20.000',
            expectedReturn: '+R$ 36.000 por mês',
          },
          {
            action: 'Treinamento e incentivos',
            amount: 'R$ 10.000',
            expectedReturn: 'Atendimento elite e fidelização',
          },
          {
            action: 'Tecnologia de reservas e controle',
            amount: 'R$ 5.000',
            expectedReturn: '+5% em eficiência e ocupação',
          },
        ],
        roi: 'ROI médio projetado de 150% a 160% em 3 meses. Meta de 6 meses: margem líquida estável acima de 10%, ROI total de marketing e inovação em 2,5x.',
      },
    },

    recurrence: {
      eyebrow: 'Modelo de Recorrência',
      title: 'Núcleo da tese: receita previsível estilo Costco',
      intro: 'O modelo de assinatura transforma o Sabores do Mundo de operação transacional em plataforma de experiências recorrentes. Referência: Costco, onde 90% do lucro vem de assinaturas que representam apenas 2% da receita, com P/E de 53x contra 15x a 20x de varejistas tradicionais.',
      costcoReference: {
        title: 'Lição Costco',
        points: [
          'Cerca de 90% do lucro vem das assinaturas, que representam apenas 2% da receita',
          'Taxa de renovação global em torno de 90%',
          'P/E de 53x contra 15x a 20x de varejistas tradicionais',
          'Modelo testado e escalável em múltiplos verticais',
        ],
      },
      plans: {
        title: 'Planos de Assinatura',
        caption: 'Quatro camadas, cada uma com público e valor distinto. A assinatura cobre 12 almoços por mês, aberto a convidados.',
        items: [
          {
            name: 'Basic',
            price: 'R$ 149',
            period: 'mês',
            audience: 'Profissionais que almoçam fora, freelancers',
          },
          {
            name: 'Premium',
            price: 'R$ 299',
            period: 'mês',
            audience: 'Executivos e entusiastas de gastronomia',
            featured: true,
          },
          {
            name: 'VIP',
            price: 'R$ 599',
            period: 'mês',
            audience: 'Alta renda, 18+ eventos anuais, prioridade',
          },
          {
            name: 'Corporate',
            price: 'R$ 249',
            period: 'mês',
            audience: 'Empresas com 5 ou mais colaboradores',
          },
        ],
      },
      projection: {
        title: 'Projeção Plurianual',
        headers: ['Período', 'Membros', 'ARR', 'EBITDA', 'Margem'],
        rows: [
          {
            year: 'Ano 1',
            members: '555',
            arr: 'R$ 1,37 M',
            ebitda: 'R$ 1,82 M',
            margin: '30,6%',
          },
          {
            year: 'Ano 2',
            members: '950',
            arr: 'R$ 2,35 M',
            ebitda: 'R$ 3,38 M',
            margin: '37,1%',
          },
          {
            year: 'Ano 5',
            members: '3.500',
            arr: 'R$ 8,5 M',
            ebitda: 'R$ 5,14 M',
            margin: '40,0%',
          },
        ],
        chart: [
          { name: 'Ano 1', value: 1370000, secondary: 1820000 },
          { name: 'Ano 2', value: 2350000, secondary: 3380000 },
          { name: 'Ano 3', value: 4100000, secondary: 4600000 },
          { name: 'Ano 5', value: 8500000, secondary: 5140000 },
        ],
      },
      saasMetrics: {
        title: 'Métricas SaaS Aplicadas',
        items: [
          {
            label: 'LTV sobre CAC',
            value: '29,8x',
            caption: 'Contra meta de mercado acima de 3x',
          },
          {
            label: 'Payback de Aquisição',
            value: '1,3 mês',
            caption: 'Tempo para recuperar custo de aquisição',
          },
          {
            label: 'Taxa de Renovação',
            value: '~90%',
            caption: 'Projetada com base em Costco e modelo de valor',
          },
        ],
      },
      supplyPower: {
        title: 'Poder de Compra com Fornecedores',
        points: [
          'Volume garantido de assinantes permite contratos anuais com cerca de 20% de economia',
          'CMV cai de 32% para 26% com negociação de volume',
          'Exemplo: salmão de R$ 78 para R$ 62 o quilo com compromisso de volume',
          'Acesso a ingredientes de qualidade premium a preços competitivos',
        ],
      },
    },

    valuation: {
      eyebrow: 'Valorização Projetada',
      title: 'Modelo tradicional vs recorrência: 687% a 733% de uplift',
      intro: 'A mesma operação vale dramaticamente mais quando o fluxo de caixa é previsível e recorrente. Comparação entre múltiplos tradicionais (4x EBITDA) e híbridos SaaS (12x a 15x na parcela recorrente).',
      comparison: {
        headers: ['Métrica', 'Modelo Tradicional', 'Modelo com Recorrência'],
        rows: [
          {
            indicator: 'Receita anual',
            current: 'R$ 3,2 M',
            projected: 'R$ 5,94 M',
          },
          {
            indicator: 'EBITDA',
            current: 'R$ 576 mil (18%)',
            projected: 'R$ 1,82 M (30,6%)',
          },
          {
            indicator: 'Múltiplo aplicado',
            current: '4x EBITDA',
            projected: 'Híbrido, 12x a 15x na parcela recorrente',
          },
          {
            indicator: 'Valuation',
            current: 'R$ 2,3 M a R$ 4,8 M',
            projected: 'R$ 33 M a R$ 40 M',
          },
        ],
      },
      uplift: {
        label: 'Valorização Projetada',
        value: '687% a 733%',
        caption: 'Horizonte 24 meses até modelo recorrente estável',
      },
      exit: {
        title: 'Estratégia de Saída, Horizonte de 5 Anos',
        points: [
          {
            title: 'Valuation alvo',
            description: 'R$ 60 M a R$ 80 M com 3.500 membros ativos e EBITDA de R$ 5,14 M.',
          },
          {
            title: 'Compradores potenciais',
            description: 'Grupos gastronômicos, fundos de private equity, plataformas de foodtech com apetite de M&A.',
          },
          {
            title: 'Estrutura de deal',
            description: '60% à vista, 30% earnout de 2 a 3 anos, 10% equity rollover com novo controlador.',
          },
          {
            title: 'Payout potencial por sócio',
            description: 'R$ 22,5 M em cenário base de R$ 60 M, com upside a R$ 30 M em cenário otimista.',
          },
        ],
      },
    },

    roadmap: {
      eyebrow: 'Plano de Execução',
      title: 'Caminho em 90 dias e cinco etapas até Michelin ready',
      intro: 'O roadmap divide-se em soft launch (30 dias), lançamento oficial (60 dias) e otimização (90 dias), seguido pela escalada Michelin em 12 a 24 meses.',
      steps: [
        {
          phase: 'Soft Launch',
          period: '30 dias',
          items: [
            'Execução de cortes de pessoal e reestruturação da folha',
            'Desenvolvimento dos cinco drinks autorais e validação de margens',
            'Plano founders para primeiros 100 membros com desconto de lançamento',
            'Atualizações de cardápio com narrativas e fichas técnicas',
          ],
        },
        {
          phase: 'Lançamento Oficial',
          period: '60 dias',
          items: [
            'Ativação de todos os quatro planos na plataforma de assinatura',
            'Campanha corporativa direcionada a empresas de 50+ colaboradores',
            'Primeiro evento temático executado e validado',
            'Press release distribuído para GQ, Veja, Trip',
          ],
        },
        {
          phase: 'Otimização',
          period: '90 dias',
          items: [
            'Leitura de churn, ocupação e NPS dos membros',
            'Ajuste de preço, mix de bebidas e horários de pico',
            'Escalada de eventos: meta de 2 por mês com ocupação 80%+',
            'Relatório financeiro consolidado com sócios',
          ],
        },
      ],
      michelin: {
        title: 'Caminho Michelin, 12 a 24 Meses',
        caption: 'Cinco etapas de padronização técnica até pré-validação para avaliadores Michelin',
        steps: [
          {
            phase: '1. Padronização Técnica',
            period: '90 dias',
            items: [
              'Ficha técnica para cada prato com foto, peso, temperatura, ingredientes premium',
              'Controle de qualidade diário com Chef Executivo',
              'Treinamento de cozinha em técnicas de alta gastronomia',
            ],
          },
          {
            phase: '2. Curadoria Sensorial',
            period: '120 dias',
            items: [
              'Drinks e menus autorais com identidade clara e reconhecível',
              'Harmonização de sabores com histórico de conceituação',
              'Narrativa de cada prato conectada à sustentabilidade e origem',
            ],
          },
          {
            phase: '3. Experiência do Cliente',
            period: '150 dias',
            items: [
              'Serviço premium com protocolos de cordialidade',
              'Storytelling no prato e no cardápio impresso',
              'Meta de NPS 70+ e avaliações 4,7+ em plataformas',
            ],
          },
          {
            phase: '4. PR e Relações Públicas',
            period: '180 dias',
            items: [
              'Dossiê fotográfico e editorial para revistas de gastronomia',
              'Participação em competições culinárias e eventos de chef',
              'Mídia espontânea em veículos de nicho',
            ],
          },
          {
            phase: '5. Michelin Ready',
            period: '180 dias +',
            items: [
              'Mentoria de chefs premiados e consultorias externas',
              'Jantares de pré-validação com avaliadores informais',
              'Presença em guias de recomendação e rankings de crítica',
            ],
          },
        ],
      },
    },

    governance: {
      eyebrow: 'Governança e Cultura',
      title: 'Estrutura de decisão e valores de operação',
      points: [
        'Reunião mensal de cashflow review com controladoria e sócios, com rastreabilidade de entrada e saída',
        'Nenhuma retirada até lucro líquido ≥ 10% do faturamento, critério claro e objetivamente alcançável',
        'Bônus de performance no lugar de aumentos fixos, ligado a ocupação, NPS e corte de custos',
        'Storytelling de marca no cardápio e nas redes, criação de conteúdo social semanalmente',
        'Checklist diário de atendimento: boas-vindas com nome, tempo de prato < 25 min, despedida personalizada',
        'Valores operacionais: excelência sem desperdício, equipe enxuta e valorizada, sustentabilidade e autenticidade',
      ],
    },

    faq: {
      eyebrow: 'Perguntas Frequentes',
      title: 'Questões que todo investidor faz',
      items: [
        {
          question: 'Por que o Sabores do Mundo vai conseguir 950 membros em 2 anos?',
          answer: 'A base é: 555 membros no Ano 1 (30 por mês x 18 meses, com 40% churn recuperado). O Ano 2 sobe para 950 por aceleração de corporate (empresas de 50+ pessoas) e retenção de 90% da base existente. Comparado a Costco (120M membros globais), Sabores é um mercado vertical (restaurante em uma cidade) com penetração conservadora de 3% do público-alvo corporativo.',
        },
        {
          question: 'Os números de EBITDA assumem que volume de assinantes? E se o churn subir?',
          answer: 'A projeção de EBITDA no Ano 2 (R$ 3,38 M) assume 950 membros com churn de 10% ao mês e reativação de 30% do churn. Sensibilidade: se churn subir para 15%, EBITDA cai para R$ 2,8 M, ainda 35% acima do cenário tradicional. A métrica crítica é LTV/CAC de 29,8x, que oferece margem de segurança mesmo com desvio de 30% em aquisição.',
        },
        {
          question: 'Como vocês garantem a execução? A reestruturação de pessoal é um risco alto.',
          answer: 'Risco claro. A reestruturação é executada em fases: soft launch reduz headcount em 25%, cria folha mais saudável, antes da escalada de eventos. Cada etapa é mensurada (% de economia, ocupação, NPS) para validar. Além disso, a estrutura de deal inclui earnout, que alinha incentivos do sócio operacional à execução.',
        },
        {
          question: 'Como esse modelo não compete com seus próprios assinantes nos horários de assinatura?',
          answer: 'Assinatura cobre 12 almoços por mês (1 por dia útil). O cliente paga por exclusividade de price (evita comer fora por R$ 75 por refeição) e por acesso a drinks e eventos premium. O modelo não proíbe não-assinantes, mas oferece ROI melhor a quem tem comportamento recorrente. Comparable: Costco não proíbe não-membros, mas 90% do lucro é do membership.',
        },
        {
          question: 'Qual é o plano se o mercado de São Paulo não responde aos drinks e eventos autorais?',
          answer: 'Pivô 1: aumentar peso do café da manhã executivo e happy hour (receita comprovada de horários adjacentes). Pivô 2: reduzir ticket de eventos de R$ 180 para R$ 150 e aumentar frequência para semanas. Pivô 3: desenvolver modelo de meal prep recorrente (despacho de marmitas) usando a cozinha nos dias vazios. Runway financeiro permite testar pivôs por 6 meses com margem de segurança.',
        },
        {
          question: 'Quanto tempo até o modelo ser estável e previsível?',
          answer: 'Soft launch valida produto em 30 dias. Lançamento oficial traz 100+ membros em 60 dias. Normalização e previsibilidade: 180 dias, quando assinatura é 20% da receita e eventos rodam 2x por mês. Estabilidade financeira (margem > 10%, churn < 10%) projetada em 12 meses. Michelin ready: 24 meses.',
        },
        {
          question: 'Quem financia os R$ 35 mil de investimento inicial?',
          answer: 'A suspensão de retirada do sócio operacional (R$ 15 mil em caixa) cobre 43%. Eventos e marketing (R$ 20 mil) são pagáveis em 30 dias pelo primeira evento. Treinamento e tecnologia (R$ 10 mil) vêm de economia de pessoal no Ano 1. Modelo é self-funded, sem dilução de capital ou empréstimo.',
        },
        {
          question: 'Como você valida que esses múltiplos SaaS (12x a 15x) aplicam a um restaurante?',
          answer: 'O múltiplo híbrido reconhece que parte da receita é operacional (almoço comum) e parte é SaaS (membros recorrentes). Costco aplica 53x porque 90% é SaaS. Sabores vai a 12x a 15x na parcela recorrente (ARR de R$ 2,35 M) porque é menos estável que Costco. Sensibilidade: a 10x, valuation é R$ 27 M; a 8x, R$ 21 M. Ainda oferece 440% de uplift vs modelo tradicional.',
        },
      ],
    },

    cta: {
      title: 'Pronto para transformar um almoço em uma marca de referência?',
      subtitle: 'O Sabores do Mundo deixa de ser um restaurante de almoço e passa a ser uma marca gastronômica de referência. Nosso objetivo não é apenas lucrar mais, é entrar no mapa da alta gastronomia brasileira com receita previsível.',
      quote: 'O Sabores do Mundo deixa de ser um restaurante de almoço e passa a ser uma marca gastronômica de referência. Nosso objetivo não é apenas lucrar mais, é entrar no mapa da alta gastronomia brasileira com receita previsível.',
      button: 'Solicitar apresentação',
      email: 'investidores@saboresdomundo.com.br',
    },

    footer: {
      tagline: 'Investimento em Gastronomia de Referência',
      rights: '© 2026 Sabores do Mundo. Todos os direitos reservados.',
      backToSite: 'Voltar ao site',
    },
  },

  en: {
    meta: {
      title: 'Sabores do Mundo, Investment in Premium Dining & SaaS',
      description: 'Transform a corporate lunch into a reference-brand restaurant with SaaS recurring revenue, premium ticket, and Michelin pathway in 24 months.',
    },

    nav: {
      items: [
        { label: 'Diagnosis', href: '#diagnostico' },
        { label: 'Strategy', href: '#estrategia' },
        { label: 'Financials', href: '#numeros' },
        { label: 'Recurrence', href: '#recorrencia' },
        { label: 'Valuation', href: '#valuation' },
        { label: 'Roadmap', href: '#roadmap' },
      ],
      cta: 'Talk to an investor',
    },

    hero: {
      eyebrow: 'Premium Dining Investment',
      title: 'Sabores do Mundo, reference brand with predictable recurring revenue',
      highlight: 'From lunch-only restaurant to a platform of recurring culinary experiences',
      subtitle: 'Strategic repositioning, Costco-style SaaS model, and Michelin pathway in 24 months',
      ctaPrimary: 'Request presentation',
      ctaSecondary: 'Explore the thesis',
      metrics: [
        {
          label: 'Target Valuation',
          value: 'R$ 60 M to R$ 80 M (BRL)',
          caption: '5 year horizon',
        },
        {
          label: 'Year 2 ARR',
          value: 'R$ 2.35 M (BRL)',
          caption: '950 active members',
        },
        {
          label: 'Year 2 EBITDA',
          value: 'R$ 3.38 M (BRL)',
          caption: '37.1% margin',
        },
        {
          label: 'LTV/CAC',
          value: '29.8x',
          caption: 'vs 3x industry standard',
        },
      ],
    },

    disclaimer: {
      title: 'Integrity Notice',
      text: 'All figures presented are modeled scenarios, not audited accounting data. Before presenting to any investor, figures must be validated against the actual restaurant Income Statement (DRE).',
    },

    diagnosis: {
      eyebrow: 'Current Diagnosis',
      title: 'A solid business, but lacking innovation and financial predictability',
      intro: 'Sabores do Mundo is a profitable operation driven by corporate lunch. However, it lacks revenue diversification, competitive differentiation, and earnings governance. Clear opportunity for repositioning.',
      painPoints: [
        {
          title: '69% of revenue is lunch',
          description: 'Sunday and Monday evenings fracture revenue. Without recurring revenue, impossible to project cash flow.',
        },
        {
          title: 'Team with low innovation',
          description: 'Reliable operational profile, but rigid. Lacks strategic leadership for growth and market adaptation.',
        },
        {
          title: 'High turnover and low morale',
          description: 'No partner distributions, no performance bonuses, no career path. Climate of uncertainty impacts customer experience.',
        },
        {
          title: 'Reputation below competitors',
          description: 'Weak digital presence, no brand storytelling. Customers know the restaurant, but do not recommend it.',
        },
      ],
      competition: {
        title: 'Competitive Matrix',
        headers: ['Competitor', 'Strengths', 'Weaknesses'],
        rows: [
          {
            name: 'Sabor & Arte',
            strengths: 'Sustainability, dish quality',
            weaknesses: 'No notable weakness',
          },
          {
            name: 'Gourmet Urbano',
            strengths: 'Innovation, cultural events',
            weaknesses: 'High price, inconsistent customer experience',
          },
          {
            name: 'Bistrô Delícia',
            strengths: 'Ordering technology, profitability',
            weaknesses: 'Weak social media, limited innovation',
          },
          {
            name: 'Casa do Chef',
            strengths: 'Customer experience, large team',
            weaknesses: 'Inconsistent dish quality',
          },
          {
            name: 'Sabores do Mundo',
            strengths: 'Sustainability, culinary variety',
            weaknesses: 'Weak reputation, inconsistent customer experience',
            highlight: true,
          },
        ],
      },
    },

    strategy: {
      eyebrow: 'Transformation Strategy',
      title: 'Reposition as a gastronomic and cultural hub with result-driven management',
      intro: 'The strategy combines operational restructuring, product differentiation, and a new revenue model. Goal: enter the premium gastronomic market with predictable margins.',
      restructuring: {
        title: 'Personnel Restructuring',
        headers: ['Measure', 'Monthly Impact', 'Rationale'],
        rows: [
          {
            measure: 'Remove sommelier position',
            impact: '-R$ 3,750 (BRL)',
            rationale: 'Cost with no direct ROI in lunch-driven model. Cocktails have superior margin to wine.',
          },
          {
            measure: 'Remove disproportionately-paid server',
            impact: '-R$ 8,000 (BRL)',
            rationale: 'Salary skews payroll. Reduces wage floor, improves average compensation.',
          },
          {
            measure: 'Promote sous chef to Executive Chef',
            impact: '-R$ 6,000 (BRL)',
            rationale: 'Same technical quality, lower cost, continuity of culinary identity.',
          },
          {
            measure: 'Promote dining room manager to General Manager',
            impact: '+R$ 2,500 (BRL)',
            rationale: 'Reduces leadership cost by R$ 6,500 (BRL) net with strategic promotion.',
          },
          {
            measure: 'Suspend operating partner distribution',
            impact: '+R$ 15,000 (BRL) cash',
            rationale: 'Emergency measure until net margin ≥ 10%, formalized in partnership agreement.',
          },
        ],
        summary: 'Projected net savings of R$ 15,000 to R$ 20,000 (BRL) per month. Impact on EBITDA: +6 to 8 percentage points. Team reduced to 18 people, all with strategic profiles.',
      },
      experience: {
        title: 'Premium Product and Experience',
        items: [
          {
            title: 'Signature craft cocktails',
            description: 'Five signature cocktails in the "Sabores do Mundo in a Glass" line, margin above 70%, developed with an elite barman.',
          },
          {
            title: 'Narrative menu descriptions',
            description: 'Storytelling on each dish, refined tableware and presentation. Positioning: healthy international cuisine with sensory experience.',
          },
          {
            title: 'Elite service',
            description: 'Dining room team composed only of premium-level professionals. Daily checklist: welcome by name, plate delivery < 25 min, personalized farewell.',
          },
          {
            title: 'Technical recipe sheets and quality control',
            description: 'Technical standardization with Executive Chef, consistency across all periods, ingredient traceability.',
          },
        ],
      },
      revenueStreams: {
        title: 'New Revenue Streams',
        items: [
          {
            title: 'Themed monthly events',
            description: 'Flavors of Italy, Wine Festival, Oriental Night. Success metric: occupancy above 60% and positive operating profit.',
          },
          {
            title: 'Gourmet Happy Hour',
            description: 'Thursday and Friday evenings, live music, exclusive appetizers, signature cocktails. Target: executives in corporate happy hour.',
          },
          {
            title: 'Executive Breakfast',
            description: 'Friday 8 AM to 10 AM, partnership with corporations and nutritionists. Combines premium breakfast with nutritional consulting.',
          },
          {
            title: 'Monthly cultural evening',
            description: 'Jazz, tasting menu and signature cocktails. Attracts upper-middle-class audience, corporate dinners.',
          },
        ],
        projection: 'Event projection: 2 events per month x 100 people x R$ 180 (BRL) ticket = R$ 36,000 (BRL) per month in additional revenue.',
      },
    },

    financials: {
      eyebrow: 'Financial Analysis',
      title: 'Adjusted ticket and new customer flow generate sustainable growth',
      intro: 'The modeled scenarios compare current operations with the post-strategy state. Total 90-day investment of R$ 35,000 (BRL) generated ROI of 150% to 160%.',
      operational: {
        title: 'Operational Comparison, Current vs with Strategy',
        headers: ['Indicator', 'Current', 'With Strategy'],
        rows: [
          {
            indicator: 'Average ticket',
            current: 'R$ 75 (BRL)',
            projected: 'R$ 110 (BRL)',
          },
          {
            indicator: 'Customers per day',
            current: '120',
            projected: '150',
          },
          {
            indicator: 'Monthly revenue',
            current: 'R$ 270,000 (BRL)',
            projected: 'R$ 495,000 (BRL)',
          },
          {
            indicator: 'Operating cost',
            current: '78%',
            projected: '68%',
          },
          {
            indicator: 'Monthly net profit',
            current: 'R$ 59,400 (BRL)',
            projected: 'R$ 158,400 (BRL)',
          },
        ],
      },
      revenueChart: {
        title: 'Monthly Revenue Projection',
        caption: 'Conservative scenario with restructuring and new events',
        data: [
          { name: 'Month 1 (Soft Launch)', value: 270000, secondary: 310000 },
          { name: 'Month 2', value: 280000, secondary: 350000 },
          { name: 'Month 3', value: 295000, secondary: 390000 },
          { name: 'Month 4', value: 310000, secondary: 430000 },
          { name: 'Month 5', value: 330000, secondary: 460000 },
          { name: 'Month 6', value: 360000, secondary: 495000 },
        ],
      },
      investments: {
        title: 'Investments and Expected Return',
        headers: ['Action', 'Amount', 'Expected Return'],
        rows: [
          {
            action: 'Events and marketing',
            amount: 'R$ 20,000 (BRL)',
            expectedReturn: '+R$ 36,000 (BRL) per month',
          },
          {
            action: 'Training and incentives',
            amount: 'R$ 10,000 (BRL)',
            expectedReturn: 'Elite service and customer loyalty',
          },
          {
            action: 'Reservation and control technology',
            amount: 'R$ 5,000 (BRL)',
            expectedReturn: '+5% efficiency and occupancy',
          },
        ],
        roi: 'Projected average ROI of 150% to 160% in 3 months. 6-month target: stable net margin above 10%, total marketing and innovation ROI at 2.5x.',
      },
    },

    recurrence: {
      eyebrow: 'Recurrence Model',
      title: 'Core thesis: predictable revenue, Costco-style',
      intro: 'The subscription model transforms Sabores do Mundo from a transactional operation into a platform of recurring experiences. Reference: Costco, where 90% of profit comes from subscriptions representing only 2% of revenue, with P/E of 53x vs 15x to 20x for traditional retailers.',
      costcoReference: {
        title: 'Costco Lesson',
        points: [
          'About 90% of profit comes from subscriptions, which represent only 2% of revenue',
          'Global renewal rate around 90%',
          'P/E of 53x vs 15x to 20x for traditional retailers',
          'Model tested and scalable across multiple verticals',
        ],
      },
      plans: {
        title: 'Subscription Plans',
        caption: 'Four tiers, each with distinct audience and value. Subscription covers 12 lunches per month, open to guests.',
        items: [
          {
            name: 'Basic',
            price: 'R$ 149',
            period: 'month',
            audience: 'Professionals who dine out, freelancers',
          },
          {
            name: 'Premium',
            price: 'R$ 299',
            period: 'month',
            audience: 'Executives and gastronomy enthusiasts',
            featured: true,
          },
          {
            name: 'VIP',
            price: 'R$ 599',
            period: 'month',
            audience: 'High net worth, 18+ annual events, priority access',
          },
          {
            name: 'Corporate',
            price: 'R$ 249',
            period: 'month',
            audience: 'Companies with 5 or more employees',
          },
        ],
      },
      projection: {
        title: 'Multi-Year Projection',
        headers: ['Period', 'Members', 'ARR', 'EBITDA', 'Margin'],
        rows: [
          {
            year: 'Year 1',
            members: '555',
            arr: 'R$ 1.37 M (BRL)',
            ebitda: 'R$ 1.82 M (BRL)',
            margin: '30.6%',
          },
          {
            year: 'Year 2',
            members: '950',
            arr: 'R$ 2.35 M (BRL)',
            ebitda: 'R$ 3.38 M (BRL)',
            margin: '37.1%',
          },
          {
            year: 'Year 5',
            members: '3,500',
            arr: 'R$ 8.5 M (BRL)',
            ebitda: 'R$ 5.14 M (BRL)',
            margin: '40.0%',
          },
        ],
        chart: [
          { name: 'Year 1', value: 1370000, secondary: 1820000 },
          { name: 'Year 2', value: 2350000, secondary: 3380000 },
          { name: 'Year 3', value: 4100000, secondary: 4600000 },
          { name: 'Year 5', value: 8500000, secondary: 5140000 },
        ],
      },
      saasMetrics: {
        title: 'SaaS Metrics Applied',
        items: [
          {
            label: 'LTV over CAC',
            value: '29.8x',
            caption: 'vs market target above 3x',
          },
          {
            label: 'Acquisition Payback',
            value: '1.3 months',
            caption: 'Time to recover customer acquisition cost',
          },
          {
            label: 'Renewal Rate',
            value: '~90%',
            caption: 'Projected based on Costco and value model',
          },
        ],
      },
      supplyPower: {
        title: 'Negotiating Power with Suppliers',
        points: [
          'Guaranteed volume of subscribers enables annual contracts with approximately 20% savings',
          'COGS falls from 32% to 26% with volume-based negotiation',
          'Example: salmon from R$ 78 (BRL) to R$ 62 (BRL) per kilo with volume commitment',
          'Access to premium quality ingredients at competitive prices',
        ],
      },
    },

    valuation: {
      eyebrow: 'Projected Valuation',
      title: 'Traditional model vs recurrence: 687% to 733% uplift',
      intro: 'The same operation is worth dramatically more when cash flow is predictable and recurring. Comparison between traditional multiples (4x EBITDA) and hybrid SaaS multiples (12x to 15x on the recurring portion).',
      comparison: {
        headers: ['Metric', 'Traditional Model', 'Recurring Model'],
        rows: [
          {
            indicator: 'Annual revenue',
            current: 'R$ 3.2 M (BRL)',
            projected: 'R$ 5.94 M (BRL)',
          },
          {
            indicator: 'EBITDA',
            current: 'R$ 576K (BRL) (18%)',
            projected: 'R$ 1.82 M (BRL) (30.6%)',
          },
          {
            indicator: 'Multiple applied',
            current: '4x EBITDA',
            projected: 'Hybrid, 12x to 15x on recurring portion',
          },
          {
            indicator: 'Valuation',
            current: 'R$ 2.3 M to R$ 4.8 M (BRL)',
            projected: 'R$ 33 M to R$ 40 M (BRL)',
          },
        ],
      },
      uplift: {
        label: 'Projected Valuation Uplift',
        value: '687% to 733%',
        caption: '24-month horizon to stable recurring model',
      },
      exit: {
        title: 'Exit Strategy, 5-Year Horizon',
        points: [
          {
            title: 'Target valuation',
            description: 'R$ 60 M to R$ 80 M (BRL) with 3,500 active members and EBITDA of R$ 5.14 M (BRL).',
          },
          {
            title: 'Potential buyers',
            description: 'Large restaurant groups, private equity funds, foodtech platforms with M&A appetite.',
          },
          {
            title: 'Deal structure',
            description: '60% upfront, 30% earnout over 2 to 3 years, 10% equity rollover with new owner.',
          },
          {
            title: 'Potential payout per partner',
            description: 'R$ 22.5 M (BRL) in base scenario of R$ 60 M (BRL), with upside to R$ 30 M (BRL) in optimistic scenario.',
          },
        ],
      },
    },

    roadmap: {
      eyebrow: 'Execution Plan',
      title: '90-day plan and five steps to Michelin ready',
      intro: 'The roadmap divides into soft launch (30 days), official launch (60 days), and optimization (90 days), followed by Michelin pathway escalation in 12 to 24 months.',
      steps: [
        {
          phase: 'Soft Launch',
          period: '30 days',
          items: [
            'Execution of personnel cuts and payroll restructuring',
            'Development of five signature cocktails and margin validation',
            'Founders plan for first 100 members with launch discount',
            'Menu updates with narratives and technical recipe sheets',
          ],
        },
        {
          phase: 'Official Launch',
          period: '60 days',
          items: [
            'Activation of all four plans on subscription platform',
            'Corporate campaign targeting companies with 50+ employees',
            'First themed event executed and validated',
            'Press release distributed to GQ, Veja, Trip',
          ],
        },
        {
          phase: 'Optimization',
          period: '90 days',
          items: [
            'Analysis of churn, occupancy, and NPS of members',
            'Adjustment of pricing, beverage mix, and peak hours',
            'Escalation of events: target 2 per month with 80%+ occupancy',
            'Consolidated financial report with partners',
          ],
        },
      ],
      michelin: {
        title: 'Michelin Pathway, 12 to 24 Months',
        caption: 'Five stages of technical standardization to pre-validation for Michelin inspectors',
        steps: [
          {
            phase: '1. Technical Standardization',
            period: '90 days',
            items: [
              'Technical recipe sheet for each dish with photo, weight, temperature, premium ingredients',
              'Daily quality control with Executive Chef',
              'Kitchen training in high-end culinary techniques',
            ],
          },
          {
            phase: '2. Sensory Curation',
            period: '120 days',
            items: [
              'Signature cocktails and menus with clear, recognizable identity',
              'Flavor harmonization with documented conceptualization',
              'Narrative of each dish connected to sustainability and origin',
            ],
          },
          {
            phase: '3. Customer Experience',
            period: '150 days',
            items: [
              'Premium service with courtesy protocols',
              'Dish storytelling and printed menu narrative',
              'Target NPS 70+ and 4.7+ ratings on review platforms',
            ],
          },
          {
            phase: '4. PR and Public Relations',
            period: '180 days',
            items: [
              'Photographic and editorial dossier for gastronomic magazines',
              'Participation in culinary competitions and chef events',
              'Organic media in niche publications',
            ],
          },
          {
            phase: '5. Michelin Ready',
            period: '180 days +',
            items: [
              'Mentoring from award-winning chefs and external consultants',
              'Pre-validation dinners with informal inspectors',
              'Presence in recommendation guides and critical rankings',
            ],
          },
        ],
      },
    },

    governance: {
      eyebrow: 'Governance and Culture',
      title: 'Decision-making structure and operational values',
      points: [
        'Monthly cash flow review meeting with accounting and partners, with tracking of all cash in and out',
        'No distributions until net profit ≥ 10% of revenue, clear and objectively achievable criterion',
        'Performance bonus in place of fixed raises, linked to occupancy, NPS, and cost reduction',
        'Brand storytelling on menu and social media, weekly content creation',
        'Daily service checklist: welcome by name, plate delivery under 25 minutes, personalized farewell',
        'Operational values: excellence without waste, lean and valued team, sustainability and authenticity',
      ],
    },

    faq: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Questions every investor asks',
      items: [
        {
          question: 'Why will Sabores do Mundo reach 950 members in 2 years?',
          answer: 'Base case: 555 members in Year 1 (30 per month x 18 months, with 40% churn recovered). Year 2 scales to 950 through corporate acceleration (companies with 50+ employees) and 90% retention of existing base. Compared to Costco (120M members globally), Sabores is a vertical market (one-city restaurant) with conservative 3% penetration of corporate target audience.',
        },
        {
          question: 'What member volume do the EBITDA numbers assume? What if churn increases?',
          answer: 'Year 2 EBITDA projection (R$ 3.38 M / BRL) assumes 950 members with 10% monthly churn and 30% churn reactivation. Sensitivity: if churn rises to 15%, EBITDA falls to R$ 2.8 M (BRL), still 35% above traditional scenario. The critical metric is LTV/CAC of 29.8x, which provides safety margin even with 30% acquisition variance.',
        },
        {
          question: 'How do you ensure execution? The personnel restructuring is high risk.',
          answer: 'Clear risk acknowledged. Restructuring is executed in phases: soft launch reduces headcount by 25%, creates healthier payroll, before event escalation. Each step is measured (savings %, occupancy, NPS) to validate. Additionally, deal structure includes earnout, aligning operating partner incentives to execution.',
        },
        {
          question: 'How does this model not cannibalize your own subscribers during subscription hours?',
          answer: 'Subscription covers 12 lunches per month (1 per business day). Customer pays for price exclusivity (avoids R$ 75 / BRL per-meal cost) and access to premium drinks and events. Model does not prohibit non-subscribers, but offers better ROI to repeat customers. Comparable: Costco does not prohibit non-members, but 90% of profit is from membership.',
        },
        {
          question: 'What is the backup plan if the São Paulo market does not respond to craft cocktails and signature events?',
          answer: 'Pivot 1: increase weight of executive breakfast and happy hour (proven revenue from adjacent hours). Pivot 2: reduce event ticket from R$ 180 (BRL) to R$ 150 (BRL) and increase frequency to weekly. Pivot 3: develop recurring meal prep model (packaged meals) using the kitchen on slow days. Financial runway allows testing pivots for 6 months with safety margin.',
        },
        {
          question: 'How long until the model stabilizes and becomes predictable?',
          answer: 'Soft launch validates product in 30 days. Official launch brings 100+ members in 60 days. Normalization and predictability: 180 days, when subscriptions are 20% of revenue and events run 2x per month. Financial stability (margin > 10%, churn < 10%) projected in 12 months. Michelin ready: 24 months.',
        },
        {
          question: 'Who funds the initial R$ 35,000 (BRL) investment?',
          answer: 'Operating partner distribution suspension (R$ 15,000 / BRL in cash) covers 43%. Events and marketing (R$ 20,000 / BRL) are payable in 30 days by first event. Training and technology (R$ 10,000 / BRL) come from personnel savings in Year 1. Model is self-funded, no capital dilution or debt.',
        },
        {
          question: 'How do you validate that SaaS multiples (12x to 15x) apply to a restaurant?',
          answer: 'Hybrid multiple recognizes that part of revenue is operational (standard lunch) and part is SaaS (recurring members). Costco applies 53x because 90% is SaaS. Sabores applies 12x to 15x on recurring portion (ARR of R$ 2.35 M / BRL) because less stable than Costco. Sensitivity: at 10x, valuation is R$ 27 M (BRL); at 8x, R$ 21 M (BRL). Still delivers 440% uplift vs traditional model.',
        },
      ],
    },

    cta: {
      title: 'Ready to transform a lunch into a reference brand?',
      subtitle: 'Sabores do Mundo stops being a lunch-only restaurant and becomes a reference gastronomic brand. Our goal is not just to earn more, it is to enter the map of premium gastronomy in Brazil with predictable revenue.',
      quote: 'Sabores do Mundo stops being a lunch-only restaurant and becomes a reference gastronomic brand. Our goal is not just to earn more, it is to enter the map of premium gastronomy in Brazil with predictable revenue.',
      button: 'Request presentation',
      email: 'investidores@saboresdomundo.com.br',
    },

    footer: {
      tagline: 'Investment in Premium Gastronomy',
      rights: '© 2026 Sabores do Mundo. All rights reserved.',
      backToSite: 'Back to website',
    },
  },
};
