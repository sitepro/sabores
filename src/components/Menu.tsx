import { Button } from '@/components/ui/button';

const Menu = () => {
  const menuCategories = [
    {
      title: 'Entradas',
      items: [
        { name: 'Carpaccio de Polvo', description: 'Com azeite de ervas e chips de batata-doce', price: 'R$ 68' },
        { name: 'Burrata Trufada', description: 'Acompanha pães artesanais e geleia de figo', price: 'R$ 58' },
        { name: 'Tartar de Salmão', description: 'Marinado no shoyu e gergelim tostado', price: 'R$ 72' },
      ],
    },
    {
      title: 'Pratos Principais',
      items: [
        { name: 'Cordeiro ao Molho de Hortelã', description: 'Servido com batatas fondant e aspargos', price: 'R$ 145' },
        { name: 'Risoto de Funghi Porcini', description: 'Com lascas de parmesão e trufa negra', price: 'R$ 98' },
        { name: 'Peixe do Dia', description: 'Preparado segundo escolha do chef', price: 'R$ 135' },
      ],
    },
    {
      title: 'Sobremesas',
      items: [
        { name: 'Petit Gateau', description: 'Com sorvete de baunilha e calda de frutas vermelhas', price: 'R$ 42' },
        { name: 'Tiramisù Clássico', description: 'Receita tradicional italiana', price: 'R$ 38' },
        { name: 'Torta de Limão Siciliano', description: 'Com merengue italiano queimado', price: 'R$ 36' },
      ],
    },
  ];

  return (
    <section id="cardapio" className="py-20 lg:py-32 bg-gradient-to-b from-dark/90 to-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-cream mb-4">
            Nosso <span className="text-primary">Cardápio</span>
          </h2>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Pratos cuidadosamente selecionados que celebram sabores do mundo inteiro
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-16">
          {menuCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className="animate-fade-in-up"
              style={{ animationDelay: `${catIndex * 0.2}s` }}
            >
              <h3 className="text-3xl font-bold text-primary mb-8 text-center font-accent border-b border-primary/30 pb-4">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="group bg-card/30 backdrop-blur-sm border border-primary/10 rounded-xl p-6 hover:border-primary/40 hover:bg-card/50 transition-all duration-300"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold text-cream mb-2 group-hover:text-primary transition-colors">
                          {item.name}
                        </h4>
                        <p className="text-cream/70 leading-relaxed">{item.description}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <span className="text-2xl font-bold text-primary font-accent">{item.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Download Menu CTA */}
        <div className="text-center mt-16 animate-scale-in">
          <div className="inline-block bg-gradient-to-r from-primary/10 to-burgundy/10 border border-primary/30 rounded-2xl p-8">
            <p className="text-cream/80 mb-4 text-lg">Deseja ver o cardápio completo?</p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold shadow-[var(--shadow-gold)] transition-all duration-300 hover:scale-105"
            >
              Baixar Cardápio Completo (PDF)
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
