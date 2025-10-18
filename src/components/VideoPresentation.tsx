const VideoPresentation = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-dark to-dark/95">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-gold mb-6">
            Sabores do Mundo: eficiência, autenticidade e excelência em cada detalhe — um passo firme rumo à estrela Michelin.
          </h2>
          <div className="max-w-4xl mx-auto space-y-4 text-cream/90 text-lg leading-relaxed">
            <p>
              Imagine investir em um conceito gastronômico que combina <span className="text-gold font-semibold">tradição culinária internacional</span> com <span className="text-gold font-semibold">inovação operacional</span>. O Sabores do Mundo não é apenas um restaurante — é uma experiência imersiva que transporta nossos clientes pelos cinco continentes através de sabores autênticos e técnicas refinadas.
            </p>
            <p>
              Nossa proposta de valor está ancorada em três pilares fundamentais: <span className="text-gold font-semibold">excelência gastronômica</span> com chefs especializados em culinárias regionais, <span className="text-gold font-semibold">eficiência operacional</span> com processos otimizados que garantem margem saudável, e <span className="text-gold font-semibold">experiência memorável</span> que fideliza clientes e gera ticket médio superior.
            </p>
            <p>
              Com um mercado em expansão de 12% ao ano no segmento premium, posicionamento estratégico e uma equipe com décadas de experiência, estamos prontos para escalar este conceito e conquistar não apenas o paladar dos nossos clientes, mas também o reconhecimento internacional — nossa jornada rumo à estrela Michelin já começou.
            </p>
          </div>
        </div>

        <div className="relative w-full max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/30 animate-scale-in">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/Iz4GKoaB-mA"
            title="Sabores do Mundo - Apresentação"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-dark-light/30 rounded-xl border border-gold/20 hover:border-gold/40 transition-all duration-300 hover-scale">
            <div className="text-4xl font-bold text-gold mb-2">12%</div>
            <div className="text-cream/80">Crescimento anual do mercado premium</div>
          </div>
          <div className="p-6 bg-dark-light/30 rounded-xl border border-gold/20 hover:border-gold/40 transition-all duration-300 hover-scale">
            <div className="text-4xl font-bold text-gold mb-2">5</div>
            <div className="text-cream/80">Continentes em um único menu</div>
          </div>
          <div className="p-6 bg-dark-light/30 rounded-xl border border-gold/20 hover:border-gold/40 transition-all duration-300 hover-scale">
            <div className="text-4xl font-bold text-gold mb-2">★</div>
            <div className="text-cream/80">Rumo à estrela Michelin</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoPresentation;
