import { Button } from '@/components/ui/button';
import type { InvestorContent } from '@/content/investors.types';

interface InvestorCTAProps {
  content: InvestorContent['cta'];
}

const InvestorCTA = ({ content }: InvestorCTAProps) => {
  return (
    <section id="cta" className="py-20 lg:py-32 bg-gradient-to-b from-dark to-dark/90 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          {/* Quote */}
          <blockquote className="text-2xl lg:text-3xl text-cream/90 italic font-accent mb-8 lg:mb-12 leading-relaxed">
            "{content.quote}"
          </blockquote>

          {/* Main Title */}
          <h2 className="text-4xl lg:text-5xl font-bold text-cream mb-6 font-heading">
            {content.title}
          </h2>

          {/* Subtitle */}
          <p className="text-lg lg:text-xl text-cream/80 mb-10 lg:mb-12">
            {content.subtitle}
          </p>

          {/* Primary CTA */}
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 lg:px-10 py-6 lg:py-8 text-lg font-semibold shadow-[var(--shadow-gold)] transition-all duration-300 hover:scale-105 mb-6 lg:mb-8"
          >
            {content.button}
          </Button>

          {/* Email Contact */}
          <p className="text-cream/70">
            Ou envie um e-mail para{' '}
            <a
              href={`mailto:${content.email}`}
              className="text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              {content.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default InvestorCTA;
