import { Calendar, Music, Users, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Events = () => {
  const events = [
    {
      title: 'Noites Temáticas',
      description: 'Toda semana um país diferente com menu e drinks especiais',
      icon: Utensils,
      schedule: 'Quintas-feiras',
    },
    {
      title: 'Live Music',
      description: 'Jazz ao vivo com os melhores músicos da cidade',
      icon: Music,
      schedule: 'Sextas e Sábados',
    },
    {
      title: 'Eventos Corporativos',
      description: 'Espaço exclusivo para eventos empresariais premium',
      icon: Users,
      schedule: 'Sob consulta',
    },
    {
      title: 'Degustações Especiais',
      description: 'Harmonização de drinks com pratos autorais do chef',
      icon: Calendar,
      schedule: 'Último sábado do mês',
    },
  ];

  return (
    <section id="eventos" className="py-20 lg:py-32 bg-gradient-to-b from-dark/95 to-dark relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-burgundy rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-cream mb-4">
            Eventos <span className="text-primary">Exclusivos</span>
          </h2>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Experiências gastronômicas únicas que vão além do cardápio
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <div
                key={event.title}
                className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 hover:border-primary/60 transition-all duration-500 hover:shadow-[var(--shadow-gold)] group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-cream mb-2 font-accent">
                      {event.title}
                    </h3>
                    <p className="text-cream/70 mb-3 leading-relaxed">
                      {event.description}
                    </p>
                    <div className="inline-block px-4 py-2 bg-primary/10 rounded-lg border border-primary/30">
                      <span className="text-primary font-semibold">{event.schedule}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Card */}
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-primary/20 to-burgundy/20 border border-primary/40 rounded-3xl p-8 lg:p-12 text-center backdrop-blur-sm animate-scale-in">
          <h3 className="text-3xl lg:text-4xl font-bold text-cream mb-4 font-heading">
            Reserve Seu Evento
          </h3>
          <p className="text-xl text-cream/80 mb-8">
            Entre em contato e crie uma experiência inesquecível para seus convidados
          </p>
          <Button 
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-6 text-lg font-semibold shadow-[var(--shadow-gold)] transition-all duration-300 hover:scale-105"
            onClick={() => {
              document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Fale Conosco
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Events;
