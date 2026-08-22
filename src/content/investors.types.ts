/**
 * Contrato de conteúdo da página de investidores.
 * O mesmo objeto é preenchido em português e em inglês (ver investors.ts).
 */

export type Lang = 'pt' | 'en';

/** Cartão de métrica em destaque, ex: "ARR Ano 2" / "R$ 2,35 M" */
export interface Metric {
  label: string;
  value: string;
  caption?: string;
}

/** Linha genérica de tabela comparativa "antes vs depois" */
export interface ComparisonRow {
  indicator: string;
  current: string;
  projected: string;
}

/** Item com título e descrição, usado em listas de cards */
export interface CardItem {
  title: string;
  description: string;
}

/** Etapa numerada de roadmap ou processo */
export interface Step {
  phase: string;
  period: string;
  items: string[];
}

/** Plano de assinatura do modelo de recorrência */
export interface Plan {
  name: string;
  price: string;
  period: string;
  audience: string;
  featured?: boolean;
}

/** Ponto de dado para os gráficos (recharts) */
export interface ChartPoint {
  name: string;
  value: number;
  secondary?: number;
}

export interface InvestorContent {
  meta: {
    title: string;
    description: string;
  };

  nav: {
    items: { label: string; href: string }[];
    cta: string;
  };

  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metrics: Metric[];
  };

  /** Aviso de integridade: os números são cenários modelados, não auditados */
  disclaimer: {
    title: string;
    text: string;
  };

  diagnosis: {
    eyebrow: string;
    title: string;
    intro: string;
    painPoints: CardItem[];
    competition: {
      title: string;
      headers: [string, string, string];
      rows: { name: string; strengths: string; weaknesses: string; highlight?: boolean }[];
    };
  };

  strategy: {
    eyebrow: string;
    title: string;
    intro: string;
    restructuring: {
      title: string;
      headers: [string, string, string];
      rows: { measure: string; impact: string; rationale: string }[];
      summary: string;
    };
    experience: { title: string; items: CardItem[] };
    revenueStreams: { title: string; items: CardItem[]; projection: string };
  };

  financials: {
    eyebrow: string;
    title: string;
    intro: string;
    operational: {
      title: string;
      headers: [string, string, string];
      rows: ComparisonRow[];
    };
    revenueChart: { title: string; caption: string; data: ChartPoint[] };
    investments: {
      title: string;
      headers: [string, string, string];
      rows: { action: string; amount: string; expectedReturn: string }[];
      roi: string;
    };
  };

  recurrence: {
    eyebrow: string;
    title: string;
    intro: string;
    costcoReference: { title: string; points: string[] };
    plans: { title: string; caption: string; items: Plan[] };
    projection: {
      title: string;
      headers: [string, string, string, string, string];
      rows: { year: string; members: string; arr: string; ebitda: string; margin: string }[];
      chart: ChartPoint[];
    };
    saasMetrics: { title: string; items: Metric[] };
    supplyPower: { title: string; points: string[] };
  };

  valuation: {
    eyebrow: string;
    title: string;
    intro: string;
    comparison: {
      headers: [string, string, string];
      rows: ComparisonRow[];
    };
    uplift: Metric;
    exit: { title: string; points: CardItem[] };
  };

  roadmap: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: Step[];
    michelin: { title: string; caption: string; steps: Step[] };
  };

  governance: {
    eyebrow: string;
    title: string;
    points: string[];
  };

  faq: {
    eyebrow: string;
    title: string;
    items: { question: string; answer: string }[];
  };

  cta: {
    title: string;
    subtitle: string;
    quote: string;
    button: string;
    email: string;
  };

  footer: {
    tagline: string;
    rights: string;
    backToSite: string;
  };
}

export type InvestorContentByLang = Record<Lang, InvestorContent>;
