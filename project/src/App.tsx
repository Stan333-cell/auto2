import Navigation from './components/Navigation';
import Hero from './components/Hero';
import CompatibilitySection from './components/CompatibilitySection';
import ServicesOverview from './components/ServicesOverview';
import WhyChooseUs from './components/WhyChooseUs';
import FeaturedWork from './components/FeaturedWork';
import ProcessSection from './components/ProcessSection';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Location from './components/Location';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Navigation />
      <Hero />
      <CompatibilitySection />
      <ServicesOverview />
      <FeaturedWork />
      <WhyChooseUs />
      <ProcessSection />
      <Testimonials />
      <Location />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
