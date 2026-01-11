
import React from 'react';
import { Target, Star, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="relative group max-w-sm mx-auto lg:max-w-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[#ff007f]/10 rounded-full blur-[80px]"></div>
            
            <div className="relative z-10 aspect-square rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="/pics/WhatsApp Image 2026-01-11 at 10.28.36_747af48f.jpg" 
                alt="Kobby Jayce" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-4 -left-4 z-20 glass-dark p-6 rounded-2xl border border-[#ff007f]/30 shadow-2xl rotate-[-3deg]">
              <div className="text-4xl font-heading text-white">#01</div>
              <div className="text-[9px] font-black text-[#ff007f] uppercase tracking-widest mt-1">Creative Force</div>
            </div>
          </div>

          <div className="text-left">
            <div className="inline-flex items-center gap-2 text-[#ff007f] font-black uppercase tracking-[0.4em] text-[10px] mb-6">
              <Target size={14} /> The Vision
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-heading text-white leading-tight mb-8">
              Breaking <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-[#ff007f]">Boundaries.</span>
            </h2>
            
            <div className="space-y-6">
              <p className="text-lg text-slate-400 font-medium leading-relaxed">
                Kobby Jayce isn't just an artist; he's a <span className="text-white">vibration</span>. Born in neon chaos, he translates street energy into high-definition soundscapes.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="glass-dark p-6 rounded-2xl border-l-2 border-[#ff007f]">
                  <Star className="text-[#ff007f] mb-3" size={20} fill="currentColor" />
                  <h4 className="text-base font-bold text-white mb-1 uppercase tracking-tight">Unmatched Craft</h4>
                  <p className="text-slate-500 text-[11px] leading-relaxed">Every drum hit is intentional. Every melody is a story of grit and glory.</p>
                </div>
                <div className="glass-dark p-6 rounded-2xl border-l-2 border-blue-600">
                  <Zap className="text-blue-500 mb-3" size={20} fill="currentColor" />
                  <h4 className="text-base font-bold text-white mb-1 uppercase tracking-tight">Sonic Rebellion</h4>
                  <p className="text-slate-500 text-[11px] leading-relaxed">Refusing genre boxes. Creating the sound of tomorrow, today.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;