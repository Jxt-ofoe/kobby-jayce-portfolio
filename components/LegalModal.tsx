
import React from 'react';
import { X, Shield, ScrollText } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  type: 'privacy' | 'terms';
}

const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, title, type }) => {
  if (!isOpen) return null;

  const content = {
    privacy: (
      <div className="space-y-6 text-slate-300">
        <p>Your privacy is paramount to the Kobby Jayce digital experience. This policy outlines how we handle your data.</p>
        <section>
          <h4 className="text-white font-bold mb-2 uppercase tracking-wider text-sm">1. Data Collection</h4>
          <p>We only collect information you voluntarily provide through our contact form, such as your name and email address, for the purpose of booking and communication.</p>
        </section>
        <section>
          <h4 className="text-white font-bold mb-2 uppercase tracking-wider text-sm">2. Cookies</h4>
          <p>This site may use basic session cookies to enhance your browsing experience and remember your preferences during your visit.</p>
        </section>
        <section>
          <h4 className="text-white font-bold mb-2 uppercase tracking-wider text-sm">3. Third Parties</h4>
          <p>We do not sell or trade your personal information. Links to external streaming platforms (Audiomack, TikTok, etc.) are subject to their own respective privacy policies.</p>
        </section>
      </div>
    ),
    terms: (
      <div className="space-y-6 text-slate-300">
        <p>By accessing the official Kobby Jayce portfolio, you agree to the following protocols.</p>
        <section>
          <h4 className="text-white font-bold mb-2 uppercase tracking-wider text-sm">1. Intellectual Property</h4>
          <p>All music, audio files, images, and branding on this site are the exclusive property of Kobby Jayce unless otherwise stated. Unauthorized commercial use is strictly prohibited.</p>
        </section>
        <section>
          <h4 className="text-white font-bold mb-2 uppercase tracking-wider text-sm">2. Downloads</h4>
          <p>Audio files provided via the 'Download' feature are for personal, non-commercial use only. Remixing or redistribution requires explicit written consent from the artist.</p>
        </section>
        <section>
          <h4 className="text-white font-bold mb-2 uppercase tracking-wider text-sm">3. Bookings</h4>
          <p>Submitting a booking request via the contact form does not constitute a binding contract. All engagements are subject to separate performance agreements.</p>
        </section>
      </div>
    )
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md animate-in fade-in duration-300" 
        onClick={onClose}
      ></div>
      
      {/* Modal Container */}
      <div className="relative w-full max-w-2xl glass-dark border border-blue-500/30 rounded-[3rem] shadow-[0_0_50px_rgba(0,102,255,0.2)] overflow-hidden animate-in zoom-in duration-300">
        <div className="p-8 md:p-12">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white neon-glow-blue">
                {type === 'privacy' ? <Shield size={24} /> : <ScrollText size={24} />}
              </div>
              <h2 className="text-3xl font-heading text-white">{title}</h2>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-pink-600 hover:border-pink-500 transition-all active:scale-95"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
            {content[type]}
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5">
            <button 
              onClick={onClose}
              className="w-full py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
            >
              Acknowledged
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;