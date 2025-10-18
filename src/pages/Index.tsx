import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import VideoPresentation from '@/components/VideoPresentation';
import Drinks from '@/components/Drinks';
import Events from '@/components/Events';
import Menu from '@/components/Menu';
import Story from '@/components/Story';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <VideoPresentation />
      <Drinks />
      <Events />
      <Menu />
      <Story />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
