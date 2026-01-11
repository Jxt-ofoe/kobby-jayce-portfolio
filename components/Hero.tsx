
import React from 'react';
import { Play, Zap, Radio, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-32 pb-16 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-20">
          
          {/* Main Visual */}
          <div className="w-full lg:w-1/2 relative order-2 lg:order-1 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[320px] sm:max-w-[400px] aspect-[4/5] group">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#ff007f] to-blue-900 blur-[60px] opacity-30 group-hover:opacity-50 transition-opacity duration-700"></div>
              
              <div className="relative w-full h-full rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl z-10">
                <img 
                  src="/pics/WhatsApp Image 2026-01-11 at 10.28.37_dd97c5f8.jpg" 
                  alt="Kobby Jayce" 
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#ff007f] px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest animate-pulse">
                  <Radio size={10} /> Live Online
                </div>
              </div>

              {/* Overlapping Info Card - Responsive adjustment */}
              <div className="absolute -bottom-4 -right-4 sm:-bottom-8 sm:-right-8 z-20 glass-dark p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#ff007f]/30 shadow-2xl max-w-[180px] sm:max-w-[220px] hidden sm:block">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-[#ff007f] rounded-lg flex items-center justify-center neon-glow-pink">
                    <Zap size={16} fill="white" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] font-bold text-slate-400 uppercase truncate">Trending</div>
                    <div className="text-xs font-black text-white truncate">Anniversary Show</div>
                  </div>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-gradient-to-r from-blue-400 to-[#ff007f]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Typography Content */}
          <div className="w-full lg:w-1/2 text-left order-1 lg:order-2">
            <div className="mb-6 inline-block bg-white/5 px-4 py-1.5 rounded-full border border-[#ff007f]/30 text-[#ff007f] font-bold text-[10px] uppercase tracking-widest">
              Digital Rebel • Sound Architect
            </div>
            
            <h1 className="text-7xl sm:text-8xl lg:text-[8rem] xl:text-[9.5rem] font-heading leading-[0.85] text-white mb-8 tracking-tighter">
              Kobby <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-[#ff007f] to-purple-500 inline-block drop-shadow-[0_0_20px_rgba(255,0,127,0.3)]">Jayce</span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-slate-400 max-w-lg mb-10 font-medium leading-relaxed">
              Pushing boundaries of the sonic spectrum. We don't just play music, we <span className="text-white">create atmospheres.</span>
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a 
                href="#music"
                className="group relative flex items-center justify-center gap-3 px-8 py-4 bg-white text-black rounded-xl font-black transition-all duration-300 hover:bg-[#ff007f] hover:text-white hover:scale-105 active:scale-95 shadow-xl"
              >
                Stream Now
                <Play size={18} fill="currentColor" />
              </a>
              <a 
                href="#about"
                className="flex items-center justify-center gap-3 px-8 py-4 glass-dark border border-white/10 text-white rounded-xl font-black hover:border-[#ff007f] transition-all group"
              >
                Explore
                <ChevronRight size={18} className="text-[#ff007f] group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Decorative Text - Hidden on small screens or moved safely */}
      <div className="absolute bottom-0 right-0 opacity-[0.02] select-none pointer-events-none translate-x-1/4 hidden xl:block">
        <span className="text-[20rem] font-black tracking-tighter leading-none whitespace-nowrap">JAYCE</span>
      </div>
    </section>
  );
};

export default Hero;