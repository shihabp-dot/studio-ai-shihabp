import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BrandsMarquee } from './components/BrandsMarquee';
import { PartsCatalog } from './components/PartsCatalog';
import { SalesTeamSlider } from './components/SalesTeamSlider';
import { LocationSection } from './components/LocationSection';
import { MusicPlayer } from './components/MusicPlayer';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0C0909] text-[#FAF8F7]">
      <Header />
      <main>
        <HeroSection />
        <BrandsMarquee />
        <SalesTeamSlider />
        <PartsCatalog />
        <LocationSection />
      </main>
      <Footer />
      <MusicPlayer />
    </div>
  );
}
