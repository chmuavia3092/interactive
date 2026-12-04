import {useState} from 'react';
import {AgencySheet} from './components/AgencySheet';
import {Hero} from './components/Hero';
import {Navbar, type NavSection} from './components/Navbar';
import {ScrubVideo} from './components/ScrubVideo';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection | null>(null);
  const [heroKey, setHeroKey] = useState(0);

  return (
    <div id="top" className="relative min-h-screen w-full bg-white text-black">
      <ScrubVideo />

      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
        onSelectSection={(section) => setActiveSection(section)}
        onLogoClick={() => {
          setActiveSection(null);
          setHeroKey((prev) => prev + 1);
        }}
      />

      <Hero key={heroKey} />

      <AgencySheet
        section={activeSection}
        onClose={() => setActiveSection(null)}
      />
    </div>
  );
}

