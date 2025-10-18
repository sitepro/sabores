import logo from '@/assets/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark/95 border-t border-primary/20 py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <img src={logo} alt="Sabores do Mundo" className="h-16 w-auto" />
            <p className="text-cream/70 leading-relaxed">
              Uma experiência gastronômica premium que transcende fronteiras e culturas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-cream font-semibold text-lg mb-4 font-heading">Links Rápidos</h3>
            <ul className="space-y-2">
              {['Início', 'Drinks Autorais', 'Eventos', 'Cardápio', 'Nossa História', 'Contato'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-cream/70 hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-cream font-semibold text-lg mb-4 font-heading">Horário de Funcionamento</h3>
            <ul className="space-y-2 text-cream/70">
              <li>Terça a Quinta: 18h - 23h</li>
              <li>Sexta e Sábado: 18h - 01h</li>
              <li>Domingo: 12h - 22h</li>
              <li className="text-primary font-semibold">Segunda: Fechado</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/20 text-center">
          <p className="text-cream/60">
            © {currentYear} Sabores do Mundo. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
