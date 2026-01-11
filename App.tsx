
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Music from './components/Music';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeTrack, setActiveTrack] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen selection:bg-[#ff007f] selection:text-white">
      {/* Background Layer - Optimized to prevent horizontal scroll */}
      <div className="fixed inset-0 -z-50 bg-[#020617] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[60vw] h-[60vw] bg-blue-900/10 rounded-full blur-[100px] animate-aurora"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-[#ff007f]/10 rounded-full blur-[100px] animate-aurora" style={{ animationDelay: '-5s' }}></div>
      </div>

      <Navbar />
      
      <main className="relative z-10 w-full overflow-x-hidden">
        <Hero />
        <About />
        <Music 
          activeTrack={activeTrack} 
          onTrackSelect={(id) => setActiveTrack(id)} 
        />
        <Gallery />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
