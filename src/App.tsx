import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';

export function App() {
  return (
    <div className="paper-grain min-h-screen bg-canvas text-ink">
      <Header />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <WorkSection />
        <CapabilitiesSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
