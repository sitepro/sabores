import SectionHeading from './SectionHeading';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { InvestorContent } from '@/content/investors.types';

interface RecurrenceProps {
  content: InvestorContent['recurrence'];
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

const Recurrence = ({ content }: RecurrenceProps) => {
  return (
    <section id="recorrencia" className="py-20 lg:py-32 bg-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          intro={content.intro}
        />

        {/* Costco Reference */}
        <div className="mb-16 lg:mb-24 bg-card/30 backdrop-blur-sm border border-primary/20 rounded-lg p-8 lg:p-12">
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-6 font-heading">
            {content.costcoReference.title}
          </h3>
          <ul className="space-y-4">
            {content.costcoReference.points.map((point, index) => (
              <li key={index} className="flex items-start gap-4 animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <span className="text-primary text-xl font-bold mt-1">•</span>
                <span className="text-cream/90 leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Plans */}
        <div className="mb-16 lg:mb-24">
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-2 font-heading">
            {content.plans.title}
          </h3>
          <p className="text-cream/80 mb-8">
            {content.plans.caption}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.plans.items.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-lg overflow-hidden animate-fade-in-up ${
                  plan.featured
                    ? 'bg-gradient-to-br from-primary/20 to-primary/10 border-2 border-primary shadow-[var(--shadow-gold)] lg:scale-105'
                    : 'bg-card/30 border border-primary/20'
                } p-6 lg:p-8 hover:border-primary/60 transition-all duration-300`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.featured && (
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                    Destaque
                  </Badge>
                )}
                <h4 className="text-xl font-bold text-cream mb-2 font-heading">
                  {plan.name}
                </h4>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary font-heading">
                    {plan.price}
                  </div>
                  <div className="text-sm text-cream/70">
                    {plan.period}
                  </div>
                </div>
                <p className="text-cream/80">
                  {plan.audience}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Projection */}
        <div className="mb-16 lg:mb-24">
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-2 font-heading">
            {content.projection.title}
          </h3>
          <div className="overflow-x-auto mb-8">
            <Table className="animate-fade-in-up">
              <TableHeader>
                <TableRow className="border-primary/20 hover:bg-transparent">
                  {content.projection.headers.map((header, index) => (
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
                {content.projection.rows.map((row, index) => (
                  <TableRow
                    key={index}
                    className="border-primary/10 hover:bg-card/50 transition-all duration-300"
                  >
                    <TableCell className="font-semibold text-cream">
                      {row.year}
                    </TableCell>
                    <TableCell className="text-cream/80 text-center">
                      {row.members}
                    </TableCell>
                    <TableCell className="text-primary font-semibold text-center">
                      {row.arr}
                    </TableCell>
                    <TableCell className="text-cream/80 text-center">
                      {row.ebitda}
                    </TableCell>
                    <TableCell className="text-cream/80 text-center">
                      {row.margin}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Chart */}
          <div className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-lg p-6 lg:p-8">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={content.projection.chart}>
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
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  name="Projeção ARR"
                  dot={false}
                />
                {content.projection.chart[0]?.secondary !== undefined && (
                  <Line
                    type="monotone"
                    dataKey="secondary"
                    stroke="hsl(var(--primary)/.5)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Cenário Otimista"
                    dot={false}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SaaS Metrics */}
        <div className="mb-16 lg:mb-24">
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-8 font-heading">
            {content.saasMetrics.title}
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {content.saasMetrics.items.map((metric, index) => (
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

        {/* Supply Power */}
        <div className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-lg p-8 lg:p-12">
          <h3 className="text-2xl lg:text-3xl font-bold text-cream mb-6 font-heading">
            {content.supplyPower.title}
          </h3>
          <ul className="space-y-4">
            {content.supplyPower.points.map((point, index) => (
              <li key={index} className="flex items-start gap-4 animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <span className="text-primary text-xl font-bold mt-1">•</span>
                <span className="text-cream/90 leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Recurrence;
