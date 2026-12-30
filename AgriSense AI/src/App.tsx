import { useState } from 'react';
import './i18n';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { CropRecommendationSection } from './components/CropRecommendation';
import { ClimateAnalysis } from './components/ClimateAnalysis';
import { MarketIntelligence } from './components/MarketIntelligence';
import { AlertSystem } from './components/AlertSystem';
import { Dashboard } from './components/Dashboard';
import { FarmMap } from './components/FarmMap';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import type { GeoLocation } from './hooks/useWeather';

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

function App() {
  const [location, setLocation] = useState<GeoLocation | null>(null);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar onStart={() => scrollTo('crop')} />
      <main>
        <Hero onStart={() => scrollTo('crop')} onExplore={() => scrollTo('features')} />
        <Features onTry={(id) => scrollTo(id)} />
        <CropRecommendationSection
          weatherTemp={undefined}
          weatherRain={undefined}
        />
        <ClimateAnalysis location={location} setLocation={setLocation} />
        <MarketIntelligence />
        <AlertSystem location={location} />
        <Dashboard location={location} />
        <FarmMap location={location} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
