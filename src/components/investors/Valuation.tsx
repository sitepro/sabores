import SectionHeading from './SectionHeading';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { InvestorContent } from '@/content/investors.types';

interface ValuationProps {
  content: InvestorContent['valuation'];
}

const Valuation = ({ content }: ValuationProps) => {
  return (
    <section id="valuation" className="py-20 lg:py-32 bg-gradient-to-b from-dark/90 to-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          intro={content.intro}
        />

        {/* Comparison */}
        <div className="mb-16 lg:mb-24">
          <div className="overflow-x-auto">
            <Table className="animate-fade-in-up">
              <TableHeader>
                <TableRow className="border-primary/20 hover:bg-transparent">
                  {content.comparison.headers.map((header, index) => (
                    <TableHead
                      key={index}
                      className="text-primary font-semibold"
                    >
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {content.comparison.rows.map((row, index) => (
                  <TableRow
                    key={index}
                    className="border-primary/10 hover:bg-card/50 transition-all duration-300"
                  >
                    <TableCell className="font-semibold text-cream">
                      {row.indicator}
                    </TableCell>
                    <TableCell className="text-cream/80">
                      {row.current}
                    </TableCell>
                    <TableCell className="text-primary font-semibold">
                      {row.projected}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Uplift Highlight */}
        <div className="mb-16 lg:mb-24">
          <div className="bg-gradient-to-br from-primary/20 to-primary/10 border-2 border-primary rounded-lg p-8 lg:p-12 text-center animate-fade-in-up">
            <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-4 font-heading">
              {content.uplift.label}
            </h3>
            <div className="text-5xl lg:text-6xl font-bold text-primary mb-4 font-heading">
              {content.uplift.value}
            </div>
            {content.uplift.caption && (
              <p className="text-cream/80">
                {content.uplift.caption}
              </p>
            )}
          </div>
        </div>

        {/* Exit Strategy */}
        <div>
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-8 font-heading">
            {content.exit.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up">
            {content.exit.points.map((point, index) => (
              <div
                key={index}
                className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-lg p-6 hover:border-primary/40 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h4 className="text-lg font-bold text-cream mb-3 font-heading">
                  {point.title}
                </h4>
                <p className="text-cream/80 leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Valuation;
