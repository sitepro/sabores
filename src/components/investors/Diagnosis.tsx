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

interface DiagnosisProps {
  content: InvestorContent['diagnosis'];
}

const Diagnosis = ({ content }: DiagnosisProps) => {
  return (
    <section id="diagnostico" className="py-20 lg:py-32 bg-gradient-to-b from-dark/90 to-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          intro={content.intro}
        />

        {/* Pain Points */}
        <div className="mb-16 lg:mb-24">
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-8 font-heading">
            Desafios Identificados
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
            {content.painPoints.map((point, index) => (
              <div
                key={index}
                className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-lg p-6 hover:border-primary/40 transition-all duration-300 hover:shadow-[var(--shadow-gold)]"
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

        {/* Competition Analysis */}
        <div>
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-8 font-heading">
            {content.competition.title}
          </h3>
          <div className="overflow-x-auto">
            <Table className="animate-fade-in-up">
              <TableHeader>
                <TableRow className="border-primary/20 hover:bg-transparent">
                  {content.competition.headers.map((header, index) => (
                    <TableHead
                      key={index}
                      className="text-primary font-semibold text-center"
                    >
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {content.competition.rows.map((row, index) => (
                  <TableRow
                    key={index}
                    className={`border-primary/10 transition-all duration-300 ${
                      row.highlight
                        ? 'bg-primary/10 hover:bg-primary/20'
                        : 'hover:bg-card/50'
                    }`}
                  >
                    <TableCell className="font-semibold text-cream text-left">
                      {row.name}
                    </TableCell>
                    <TableCell className="text-cream/80 text-center text-sm">
                      {row.strengths}
                    </TableCell>
                    <TableCell className="text-cream/80 text-center text-sm">
                      {row.weaknesses}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Diagnosis;
