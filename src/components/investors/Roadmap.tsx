import SectionHeading from './SectionHeading';
import type { InvestorContent, Step } from '@/content/investors.types';

interface RoadmapProps {
  content: InvestorContent['roadmap'];
}

const StepCard = ({ step, index }: { step: Step; index: number }) => (
  <div
    className="relative animate-fade-in-up"
    style={{ animationDelay: `${index * 0.1}s` }}
  >
    {/* Timeline connector */}
    {index < 3 && (
      <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-32 w-0.5 h-12 bg-gradient-to-b from-primary to-primary/30" />
    )}

    <div className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-lg p-6 lg:p-8 hover:border-primary/40 transition-all duration-300">
      {/* Phase number */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center flex-shrink-0">
          <span className="text-lg font-bold text-primary font-heading">
            {index + 1}
          </span>
        </div>
        <h4 className="text-xl font-bold text-cream font-heading">
          {step.phase}
        </h4>
      </div>

      {/* Period */}
      <p className="text-sm text-primary font-semibold mb-4">
        {step.period}
      </p>

      {/* Items */}
      <ul className="space-y-3">
        {step.items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className="text-primary text-lg font-bold mt-0.5">•</span>
            <span className="text-cream/90 leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Roadmap = ({ content }: RoadmapProps) => {
  return (
    <section id="roadmap" className="py-20 lg:py-32 bg-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          intro={content.intro}
        />

        {/* Main Roadmap */}
        <div className="mb-16 lg:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-4">
            {content.steps.map((step, index) => (
              <StepCard key={index} step={step} index={index} />
            ))}
          </div>
        </div>

        {/* Michelin Stars Strategy */}
        <div>
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-8 font-heading">
            {content.michelin.title}
          </h3>
          <p className="text-cream/80 mb-8">
            {content.michelin.caption}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {content.michelin.steps.map((step, index) => (
              <StepCard key={index} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
