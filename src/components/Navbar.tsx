import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import logo from '@/assets/logo.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems: { label: string; href?: string; to?: string }[] = [
    { label: 'Início', href: '#inicio' },
    { label: 'Drinks Autorais', href: '#drinks' },
    { label: 'Eventos', href: '#eventos' },
    { label: 'Cardápio', href: '#cardapio' },
    { label: 'Nossa História', href: '#historia' },
    { label: 'Contato', href: '#contato' },
    { label: 'Investidores', to: '/investors' },
  ];

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-dark/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <a href="#inicio" onClick={(e) => { e.preventDefault(); scrollToSection('#inicio'); }}>
              <img 
                src={logo} 
                alt="Sabores do Mundo" 
                className="h-16 lg:h-20 w-auto transition-transform hover:scale-105"
              />
            </a>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item) => {
                const linkClass =
                  'text-cream hover:text-primary transition-colors duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100';

                if (item.to) {
                  return (
                    <Link key={item.to} to={item.to} className={linkClass}>
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href!);
                    }}
                    className={linkClass}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* CTA Button Desktop */}
            <Button 
              variant="default"
              className="hidden lg:block bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-6 font-semibold shadow-[var(--shadow-gold)] transition-all duration-300 hover:scale-105"
              onClick={() => scrollToSection('#contato')}
            >
              Reserve Sua Mesa
            </Button>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-cream hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-dark/98 backdrop-blur-lg z-40 lg:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {menuItems.map((item, index) => {
            const mobileClass =
              'text-2xl text-cream hover:text-primary transition-colors duration-300 font-heading';
            const style = {
              animation: isMobileMenuOpen ? `fade-in 0.5s ease-out ${index * 0.1}s both` : 'none',
            };

            if (item.to) {
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={mobileClass}
                  style={style}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href!);
                }}
                className={mobileClass}
                style={style}
              >
                {item.label}
              </a>
            );
          })}
          <Button 
            variant="default"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold shadow-[var(--shadow-gold)] mt-4"
            onClick={() => scrollToSection('#contato')}
            style={{
              animation: isMobileMenuOpen ? `fade-in 0.5s ease-out ${menuItems.length * 0.1}s both` : 'none',
            }}
          >
            Reserve Sua Mesa
          </Button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
