import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: 'Como faço para reservar uma mesa?',
      answer: 'Você pode fazer sua reserva através do nosso formulário de contato, pelo WhatsApp ou ligando diretamente para o restaurante. Recomendamos reservas com antecedência, especialmente para finais de semana e eventos especiais.',
    },
    {
      question: 'Vocês oferecem opções vegetarianas e veganas?',
      answer: 'Sim! Nosso cardápio conta com diversas opções vegetarianas e veganas cuidadosamente elaboradas pelo nosso chef. Também podemos adaptar pratos mediante solicitação prévia.',
    },
    {
      question: 'Qual é o dress code do restaurante?',
      answer: 'Sugerimos traje esporte fino para proporcionar uma experiência mais elegante. No entanto, o mais importante é que você se sinta confortável durante sua visita.',
    },
    {
      question: 'Vocês aceitam eventos particulares?',
      answer: 'Sim! Temos espaços exclusivos para eventos corporativos, aniversários, jantares românticos e outras ocasiões especiais. Entre em contato para conhecer nossas opções e pacotes personalizados.',
    },
    {
      question: 'Os drinks autorais podem ser preparados sem álcool?',
      answer: 'Absolutamente! Nossos mixologistas podem criar versões mocktail de todos os nossos drinks autorais, mantendo a complexidade de sabores e apresentação premium.',
    },
    {
      question: 'Qual o horário de funcionamento?',
      answer: 'Estamos abertos de terça a domingo. Terça a quinta: 18h às 23h. Sexta e sábado: 18h à 01h. Domingo: 12h às 22h. Fechado às segundas-feiras.',
    },
    {
      question: 'Há opções de estacionamento?',
      answer: 'Sim, oferecemos serviço de valet parking gratuito para nossos clientes. Também há estacionamentos conveniados próximos ao restaurante.',
    },
    {
      question: 'Preciso fazer reserva para participar dos eventos temáticos?',
      answer: 'Sim, os eventos temáticos têm vagas limitadas e geralmente esgotam rapidamente. Recomendamos fazer sua reserva com pelo menos uma semana de antecedência.',
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-dark to-dark/90">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-cream mb-4">
            Perguntas <span className="text-primary">Frequentes</span>
          </h2>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Tire suas dúvidas sobre nossos serviços
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-xl px-6 hover:border-primary/60 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-cream hover:text-primary transition-colors py-6 font-accent hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-cream/80 leading-relaxed pb-6 text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Additional Help */}
        <div className="text-center mt-16 animate-fade-in">
          <p className="text-cream/70 mb-4">Não encontrou sua resposta?</p>
          <a
            href="#contato"
            className="inline-block text-lg text-primary hover:text-primary/80 font-semibold transition-colors group"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Entre em contato conosco
            <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
