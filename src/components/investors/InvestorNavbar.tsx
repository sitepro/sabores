import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LanguageToggle from './LanguageToggle';
import logo from '@/assets/logo.png';
import type { InvestorContent } from '@/content/investors.types';

interface InvestorNavbarProps {
  content: InvestorContent['nav'];
}

const InvestorNavbar = ({ content }: InvestorNavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
              {content.items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="text-cream hover:text-primary transition-colors duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Language Toggle + CTA Button Desktop */}
            <div className="hidden lg:flex items-center gap-6">
              <LanguageToggle />
              <Button
                variant="default"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-6 font-semibold shadow-[var(--shadow-gold)] transition-all duration-300 hover:scale-105"
                onClick={() => scrollToSection('#cta')}
              >
                {content.cta}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-cream hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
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
        <div className="flex flex-col items-center justify-center h-full space-y-8 px-4">
          {content.items.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              className="text-2xl text-cream hover:text-primary transition-colors duration-300 font-heading"
              style={{
                animation: isMobileMenuOpen ? `fade-in 0.5s ease-out ${index * 0.1}s both` : 'none',
              }}
            >
              {item.label}
            </a>
          ))}

          <div
            style={{
              animation: isMobileMenuOpen ? `fade-in 0.5s ease-out ${content.items.length * 0.1}s both` : 'none',
            }}
          >
            <LanguageToggle />
          </div>

          <Button
            variant="default"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold shadow-[var(--shadow-gold)] mt-4"
            onClick={() => scrollToSection('#cta')}
            style={{
              animation: isMobileMenuOpen ? `fade-in 0.5s ease-out ${(content.items.length + 1) * 0.1}s both` : 'none',
            }}
          >
            {content.cta}
          </Button>
        </div>
      </div>
    </>
  );
};

export default InvestorNavbar;
