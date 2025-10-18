import { Wine, Sparkles, Flame } from 'lucide-react';

const Drinks = () => {
  const drinks = [
    {
      name: 'Golden Sunset',
      description: 'Um coquetel premium com whisky envelhecido, bitter aromático e notas cítricas',
      icon: Sparkles,
      color: 'from-primary to-gold-light',
    },
    {
      name: 'Amazônia Tropical',
      description: 'Combinação exótica de cachaça artesanal, maracujá e especiarias amazônicas',
      icon: Flame,
      color: 'from-forest to-terracotta',
    },
    {
      name: 'Velvet Night',
      description: 'Drink sofisticado com vodka premium, frutas vermelhas e um toque de champagne',
      icon: Wine,
      color: 'from-burgundy to-primary',
    },
  ];

  return (
    <section id="drinks" className="py-20 lg:py-32 bg-gradient-to-b from-dark to-dark/95">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-cream mb-4">
            Drinks <span className="text-primary">Autorais</span>
          </h2>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Criações exclusivas de nossos mixologistas premiados
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {drinks.map((drink, index) => {
            const Icon = drink.icon;
            return (
              <div
                key={drink.name}
                className="group relative bg-card border border-primary/20 rounded-2xl p-8 hover:border-primary/60 transition-all duration-500 hover:scale-105 hover:shadow-[var(--shadow-gold)] animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Icon with Gradient */}
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${drink.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-10 h-10 text-cream" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-cream mb-4 font-accent">
                  {drink.name}
                </h3>
                <p className="text-cream/70 leading-relaxed">
                  {drink.description}
                </p>

                {/* Decorative Element */}
                <div className="absolute top-4 right-4 w-16 h-16 border-2 border-primary/20 rounded-full group-hover:scale-150 group-hover:opacity-0 transition-all duration-500" />
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#cardapio"
            className="inline-block text-lg text-primary hover:text-primary/80 font-semibold transition-colors group"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#cardapio')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Ver cardápio completo de drinks
            <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Drinks;
