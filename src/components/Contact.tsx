import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone',
      content: '(11) 9999-9999',
      link: 'tel:+5511999999999',
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: 'contato@saboresmundo.com.br',
      link: 'mailto:contato@saboresmundo.com.br',
    },
    {
      icon: MapPin,
      title: 'Endereço',
      content: 'Rua Gourmet, 123 - Jardins, São Paulo - SP',
      link: 'https://maps.google.com',
    },
    {
      icon: Clock,
      title: 'Horário',
      content: 'Ter-Dom: 18h-01h | Seg: Fechado',
      link: null,
    },
  ];

  return (
    <section id="contato" className="py-20 lg:py-32 bg-gradient-to-b from-dark/90 to-dark relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-cream mb-4">
            Entre em <span className="text-primary">Contato</span>
          </h2>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Reserve sua mesa ou tire suas dúvidas
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="animate-fade-in-up">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-cream font-semibold mb-2">
                  Nome completo *
                </label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-card/50 border-primary/20 text-cream focus:border-primary h-12"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-cream font-semibold mb-2">
                  E-mail *
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-card/50 border-primary/20 text-cream focus:border-primary h-12"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-cream font-semibold mb-2">
                  Telefone *
                </label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-card/50 border-primary/20 text-cream focus:border-primary h-12"
                  placeholder="(11) 99999-9999"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-cream font-semibold mb-2">
                  Mensagem *
                </label>
                <Textarea
                  id="message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-card/50 border-primary/20 text-cream focus:border-primary min-h-32 resize-none"
                  placeholder="Conte-nos mais sobre sua reserva ou dúvida..."
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-semibold shadow-[var(--shadow-gold)] transition-all duration-300 hover:scale-105"
              >
                Enviar Mensagem
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const content = info.link ? (
                <a
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/80 hover:text-primary transition-colors"
                >
                  {info.content}
                </a>
              ) : (
                <p className="text-cream/80">{info.content}</p>
              );

              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-card/50 backdrop-blur-sm border border-primary/20 rounded-xl hover:border-primary/60 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-cream font-semibold mb-1 text-lg">{info.title}</h3>
                    {content}
                  </div>
                </div>
              );
            })}

            {/* Social Media */}
            <div className="p-6 bg-gradient-to-r from-primary/10 to-burgundy/10 border border-primary/30 rounded-xl">
              <h3 className="text-cream font-semibold mb-4 text-lg">Siga-nos</h3>
              <div className="flex gap-4">
                {['Instagram', 'Facebook', 'WhatsApp'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="px-4 py-2 bg-primary/20 hover:bg-primary hover:text-primary-foreground text-primary rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
