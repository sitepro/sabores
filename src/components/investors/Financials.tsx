import SectionHeading from './SectionHeading';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { InvestorContent } from '@/content/investors.types';

interface FinancialsProps {
  content: InvestorContent['financials'];
}

const formatAxisLabel = (value: number) => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(0)}k`;
  }
  return value.toString();
};

const Financials = ({ content }: FinancialsProps) => {
  return (
    <section id="numeros" className="py-20 lg:py-32 bg-gradient-to-b from-dark/90 to-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          intro={content.intro}
        />

        {/* Operational Metrics */}
        <div className="mb-16 lg:mb-24">
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-8 font-heading">
            {content.operational.title}
          </h3>
          <div className="overflow-x-auto">
            <Table className="animate-fade-in-up">
              <TableHeader>
                <TableRow className="border-primary/20 hover:bg-transparent">
                  {content.operational.headers.map((header, index) => (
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
                {content.operational.rows.map((row, index) => (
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

        {/* Revenue Chart */}
        <div className="mb-16 lg:mb-24">
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-2 font-heading">
            {content.revenueChart.title}
          </h3>
          <p className="text-cream/80 mb-8">
            {content.revenueChart.caption}
          </p>
          <div className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-lg p-6 lg:p-8">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={content.revenueChart.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--primary)/.2)" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  tickFormatter={formatAxisLabel}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--primary))',
                    borderRadius: '0.5rem',
                  }}
                  formatter={(value: number) => formatAxisLabel(value)}
                />
                <Legend />
                <Bar dataKey="value" fill="hsl(var(--primary))" name="Receita" />
                {content.revenueChart.data[0]?.secondary !== undefined && (
                  <Bar dataKey="secondary" fill="hsl(var(--primary)/.6)" name="Projeção" />
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Investments */}
        <div>
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-8 font-heading">
            {content.investments.title}
          </h3>
          <div className="overflow-x-auto mb-6">
            <Table className="animate-fade-in-up">
              <TableHeader>
                <TableRow className="border-primary/20 hover:bg-transparent">
                  {content.investments.headers.map((header, index) => (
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
                {content.investments.rows.map((row, index) => (
                  <TableRow
                    key={index}
                    className="border-primary/10 hover:bg-card/50 transition-all duration-300"
                  >
                    <TableCell className="font-semibold text-cream">
                      {row.action}
                    </TableCell>
                    <TableCell className="text-cream/80">
                      {row.amount}
                    </TableCell>
                    <TableCell className="text-primary font-semibold">
                      {row.expectedReturn}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
            <p className="text-cream">
              <span className="font-semibold">ROI Esperado:</span>
              <span className="text-primary ml-2 font-bold">{content.investments.roi}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Financials;
