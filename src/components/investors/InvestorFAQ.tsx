import SectionHeading from './SectionHeading';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { InvestorContent } from '@/content/investors.types';

interface InvestorFAQProps {
  content: InvestorContent['faq'];
}

const InvestorFAQ = ({ content }: InvestorFAQProps) => {
  return (
    <section id="faq" className="py-20 lg:py-32 bg-gradient-to-b from-dark/90 to-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
        />

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {content.items.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-xl px-6 hover:border-primary/60 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-cream hover:text-primary transition-colors py-6 font-accent hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-cream/80 leading-relaxed pb-6 text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default InvestorFAQ;
