import type { InvestorContent } from '@/content/investors.types';

interface InvestorFooterProps {
  content: InvestorContent['footer'];
}

const InvestorFooter = ({ content }: InvestorFooterProps) => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-dark/50 backdrop-blur-md border-t border-primary/20">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-8 lg:mb-12">
          {/* Tagline */}
          <div>
            <h3 className="text-lg font-semibold text-cream mb-3 font-heading">
              Sabores do Mundo
            </h3>
            <p className="text-cream/70 leading-relaxed">
              {content.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
              Navegação
            </h4>
            <nav className="space-y-3">
              <a
                href="#inicio"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#inicio');
                }}
                className="block text-cream/70 hover:text-primary transition-colors"
              >
                Início
              </a>
              <a
                href="#diagnosis"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#diagnostico');
                }}
                className="block text-cream/70 hover:text-primary transition-colors"
              >
                Diagnóstico
              </a>
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#faq');
                }}
                className="block text-cream/70 hover:text-primary transition-colors"
              >
                Perguntas
              </a>
              <a
                href="#cta"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#cta');
                }}
                className="block text-cream/70 hover:text-primary transition-colors"
              >
                Contato
              </a>
            </nav>
          </div>

          {/* Back to Main Site */}
          <div>
            <h4 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
              Voltar
            </h4>
            <a
              href="/"
              className="inline-block text-cream/70 hover:text-primary transition-colors font-semibold"
            >
              {content.backToSite}
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary/20 pt-8 lg:pt-12">
          <p className="text-center text-cream/60 text-sm">
            {content.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default InvestorFooter;
