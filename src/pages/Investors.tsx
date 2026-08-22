import { useEffect } from 'react';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import { investorContent } from '@/content/investors';
import InvestorNavbar from '@/components/investors/InvestorNavbar';
import InvestorHero from '@/components/investors/InvestorHero';
import Disclaimer from '@/components/investors/Disclaimer';
import Diagnosis from '@/components/investors/Diagnosis';
import Strategy from '@/components/investors/Strategy';
import Financials from '@/components/investors/Financials';
import Recurrence from '@/components/investors/Recurrence';
import Valuation from '@/components/investors/Valuation';
import Roadmap from '@/components/investors/Roadmap';
import InvestorFAQ from '@/components/investors/InvestorFAQ';
import InvestorCTA from '@/components/investors/InvestorCTA';
import InvestorFooter from '@/components/investors/InvestorFooter';

const InvestorsContent = () => {
  const { lang } = useLanguage();
  const content = investorContent[lang];

  // React 18 nao faz hoisting de <title>/<meta>, entao aplicamos no head manualmente
  useEffect(() => {
    document.title = content.meta.title;
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    tag.content = content.meta.description;
  }, [content.meta.title, content.meta.description]);

  return (
    <main>
      <InvestorNavbar content={content.nav} />
      <InvestorHero content={content.hero} />
      <Disclaimer content={content.disclaimer} />
      <Diagnosis content={content.diagnosis} />
      <Strategy content={content.strategy} />
      <Financials content={content.financials} />
      <Recurrence content={content.recurrence} />
      <Valuation content={content.valuation} />
      <Roadmap content={content.roadmap} />
      <InvestorFAQ content={content.faq} />
      <InvestorCTA content={content.cta} />
      <InvestorFooter content={content.footer} />
    </main>
  );
};

export default function Investors() {
  return (
    <LanguageProvider>
      <InvestorsContent />
    </LanguageProvider>
  );
}
