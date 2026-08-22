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

interface StrategyProps {
  content: InvestorContent['strategy'];
}

const Strategy = ({ content }: StrategyProps) => {
  return (
    <section id="estrategia" className="py-20 lg:py-32 bg-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          intro={content.intro}
        />

        {/* Restructuring */}
        <div className="mb-16 lg:mb-24">
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-8 font-heading">
            {content.restructuring.title}
          </h3>
          <div className="overflow-x-auto mb-6">
            <Table className="animate-fade-in-up">
              <TableHeader>
                <TableRow className="border-primary/20 hover:bg-transparent">
                  {content.restructuring.headers.map((header, index) => (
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
                {content.restructuring.rows.map((row, index) => (
                  <TableRow
                    key={index}
                    className="border-primary/10 hover:bg-card/50 transition-all duration-300"
                  >
                    <TableCell className="font-semibold text-cream">
                      {row.measure}
                    </TableCell>
                    <TableCell className="text-primary font-semibold">
                      {row.impact}
                    </TableCell>
                    <TableCell className="text-cream/80 text-sm">
                      {row.rationale}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="text-cream/80 italic bg-card/20 border-l-2 border-primary pl-6 py-4 rounded">
            {content.restructuring.summary}
          </p>
        </div>

        {/* Experience */}
        <div className="mb-16 lg:mb-24">
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-8 font-heading">
            {content.experience.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
            {content.experience.items.map((item, index) => (
              <div
                key={index}
                className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-lg p-6 hover:border-primary/40 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h4 className="text-lg font-bold text-cream mb-3 font-heading">
                  {item.title}
                </h4>
                <p className="text-cream/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Streams */}
        <div>
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-8 font-heading">
            {content.revenueStreams.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6 animate-fade-in-up">
            {content.revenueStreams.items.map((item, index) => (
              <div
                key={index}
                className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-lg p-6 hover:border-primary/40 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h4 className="text-lg font-bold text-cream mb-3 font-heading">
                  {item.title}
                </h4>
                <p className="text-cream/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <p className="text-cream/80 italic bg-card/20 border-l-2 border-primary pl-6 py-4 rounded">
            {content.revenueStreams.projection}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Strategy;
