import { AlertCircle } from 'lucide-react';
import type { InvestorContent } from '@/content/investors.types';

interface DisclaimerProps {
  content: InvestorContent['disclaimer'];
}

const Disclaimer = ({ content }: DisclaimerProps) => {
  return (
    <section id="disclaimer" className="py-12 lg:py-16 bg-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex gap-4 lg:gap-6 max-w-4xl mx-auto">
          {/* Icon */}
          <div className="flex-shrink-0 pt-1">
            <AlertCircle className="w-6 h-6 lg:w-8 lg:h-8 text-primary" />
          </div>

          {/* Content */}
          <div className="flex-1 border-l-2 border-primary pl-4 lg:pl-6">
            <h3 className="text-lg lg:text-xl font-semibold text-cream mb-2 font-heading">
              {content.title}
            </h3>
            <p className="text-sm lg:text-base text-cream/80 leading-relaxed">
              {content.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Disclaimer;
