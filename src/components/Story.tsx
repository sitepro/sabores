const Story = () => {
  return (
    <section id="historia" className="py-20 lg:py-32 bg-gradient-to-b from-dark to-dark/95 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-10 w-80 h-80 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-burgundy rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-cream mb-4">
              Nossa <span className="text-primary">História</span>
            </h2>
          </div>

          <div className="space-y-8 animate-fade-in-up">
            {/* Story Content */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 lg:p-12">
              <p className="text-lg lg:text-xl text-cream/90 leading-relaxed mb-6 font-accent italic">
                "A paixão pela gastronomia transcende fronteiras e culturas. No Sabores do Mundo, 
                acreditamos que cada prato conta uma história, cada drink revela uma tradição."
              </p>
              
              <div className="space-y-6 text-cream/80 leading-relaxed">
                <p>
                  Fundado em 2020, o Sabores do Mundo nasceu do sonho de criar um espaço onde 
                  a alta gastronomia internacional se encontra com a hospitalidade brasileira. 
                  Nossa jornada começou com uma visão simples: celebrar a diversidade culinária 
                  do planeta em um ambiente sofisticado e acolhedor.
                </p>
                
                <p>
                  Nosso chef executivo, com mais de 20 anos de experiência em restaurantes 
                  estrelados ao redor do mundo, lidera uma equipe apaixonada por inovação e 
                  excelência. Cada prato em nosso menu é uma obra de arte cuidadosamente 
                  elaborada, combinando técnicas tradicionais com toques contemporâneos.
                </p>
                
                <p>
                  A coquetelaria autoral é uma das nossas marcas registradas. Nossos mixologistas 
                  criaram uma carta de drinks exclusivos que harmonizam perfeitamente com nosso 
                  cardápio, proporcionando uma experiência sensorial completa.
                </p>
                
                <p>
                  Hoje, somos referência em gastronomia premium na cidade, reconhecidos não 
                  apenas pela qualidade incomparável de nossos pratos, mas pela experiência 
                  única que proporcionamos a cada visitante. Aqui, cada refeição é uma 
                  celebração, cada momento é especial.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Excelência', description: 'Ingredientes premium e técnicas refinadas' },
                { title: 'Inovação', description: 'Sempre explorando novos sabores e texturas' },
                { title: 'Experiência', description: 'Cada detalhe pensado para seu prazer' },
              ].map((value, index) => (
                <div
                  key={value.title}
                  className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-xl p-6 text-center hover:border-primary/60 transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <h3 className="text-2xl font-bold text-primary mb-2 font-heading">{value.title}</h3>
                  <p className="text-cream/70">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
