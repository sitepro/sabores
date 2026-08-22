import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import type { InvestorContent } from '@/content/investors.types';

interface InvestorHeroProps {
  content: InvestorContent['hero'];
}

const InvestorHero = ({ content }: InvestorHeroProps) => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen w-full overflow-hidden pt-24">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/95 to-dark/90" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 py-20 lg:py-32 flex flex-col items-center justify-center text-center min-h-[calc(100vh-96px)]">
        <div className="max-w-4xl space-y-6 lg:space-y-8 animate-fade-in-up">
          {/* Eyebrow */}
          <p className="text-primary font-semibold uppercase tracking-widest text-sm lg:text-base">
            {content.eyebrow}
          </p>

          {/* Main Title */}
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight font-heading">
              {content.title}
            </h1>
            <p className="text-3xl md:text-4xl lg:text-5xl text-primary mt-4 font-accent italic">
              {content.highlight}
            </p>
          </div>

          {/* Subtitle */}
          <p className="text-lg md:text-xl lg:text-2xl text-cream/90 font-light max-w-3xl mx-auto leading-relaxed">
            {content.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold shadow-[var(--shadow-gold)] transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              onClick={() => scrollToSection('#cta')}
            >
              {content.ctaPrimary}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              onClick={() => scrollToSection('#diagnostico')}
            >
              {content.ctaSecondary}
            </Button>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 pt-12 lg:pt-16">
            {content.metrics.map((metric, index) => (
              <div
                key={index}
                className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-lg p-4 lg:p-6 hover:border-primary/40 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-2xl lg:text-3xl font-bold text-primary font-heading mb-2">
                  {metric.value}
                </div>
                <div className="text-sm lg:text-base text-cream/80">
                  {metric.label}
                </div>
                {metric.caption && (
                  <div className="text-xs text-cream/60 mt-2">
                    {metric.caption}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection('#disclaimer')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-primary hover:text-primary/80 transition-colors"
          aria-label="Rolar para baixo"
        >
          <ChevronDown size={40} />
        </button>
      </div>
    </section>
  );
};

export default InvestorHero;
