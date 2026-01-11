
import React, { useState } from 'react';
import { Facebook, Music, Video, ArrowUp } from 'lucide-react';
import { SOCIALS } from '../constants';
import LegalModal from './LegalModal';

const Footer: React.FC = () => {
  const [modalType, setModalType] = useState<'privacy' | 'terms' | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'facebook': return <Facebook size={20} />;
      case 'video': return <Video size={20} />;
      case 'music': return <Music size={20} />;
      default: return null;
    }
  };

  return (
    <footer className="bg-[#020208] py-16 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_20px_rgba(0,102,255,0.5)]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-12">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="text-3xl font-heading text-white mb-3 tracking-tighter">KOBBY JAYCE</h2>
            <p className="text-slate-500 font-medium max-w-xs leading-relaxed">
              Redefining the digital soundscape. Thank you for being part of the journey.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {SOCIALS.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 glass-dark text-slate-400 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:text-white hover:-translate-y-1 transition-all duration-300 border border-white/5 hover:border-blue-400"
                title={social.platform}
              >
                {getIcon(social.iconName)}
              </a>
            ))}
          </div>

          <button 
            onClick={scrollToTop}
            className="w-12 h-12 bg-white text-black rounded-2xl flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all shadow-xl active:scale-95 group"
            title="Back to Top"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright notice aligned left on desktop */}
          <p className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest text-center md:text-left">
            © {new Date().getFullYear()} KOBBY JAYCE • ALL RIGHTS RESERVED
          </p>
          
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setModalType('privacy')}
              className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest hover:text-blue-500 transition-colors"
            >
              Privacy
            </button>
            <button 
              onClick={() => setModalType('terms')}
              className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest hover:text-blue-500 transition-colors"
            >
              Terms
            </button>
          </div>
        </div>
      </div>

      {/* Legal Modals */}
      <LegalModal 
        isOpen={modalType === 'privacy'} 
        onClose={() => setModalType(null)} 
        title="Privacy Protocol"
        type="privacy"
      />
      <LegalModal 
        isOpen={modalType === 'terms'} 
        onClose={() => setModalType(null)} 
        title="Terms of Engagement"
        type="terms"
      />
    </footer>
  );
};

export default Footer;