
import React, { useState } from 'react';
import { Mail, MessageSquare, Send, Zap, ChevronRight, Phone } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Booking',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp Message
    const text = encodeURIComponent(
      `*New Signal from Website*%0A%0A` +
      `*Identity:* ${formData.name}%0A` +
      `*Address:* ${formData.email}%0A` +
      `*Protocol:* ${formData.subject}%0A` +
      `*The Signal:* ${formData.message}`
    );
    
    // Redirect to WhatsApp
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
    
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
    setFormData({ name: '', email: '', subject: 'Booking', message: '' });
  };

  return (
    <section id="contact" className="py-32 relative scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="glass-dark rounded-[4rem] border border-white/10 overflow-hidden shadow-2xl relative">
          
          {/* Background Highlight */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#ff007f]/5 to-transparent pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row">
            
            {/* Sidebar Info */}
            <div className="w-full lg:w-1/3 p-12 md:p-20 bg-white/5 border-r border-white/5">
              <div className="inline-flex items-center gap-2 text-[#ff007f] font-black uppercase tracking-[0.4em] text-[10px] mb-10">
                <Zap size={14} className="animate-pulse" /> Signal
              </div>
              <h2 className="text-5xl md:text-7xl font-heading text-white mb-10 leading-none">Connect <br /> <span className="text-[#ff007f]">Direct.</span></h2>
              <p className="text-slate-400 text-xl font-medium mb-12">
                Ready to elevate your project? Send the signal. I'm always looking for the next sonic breakthrough.
              </p>

              <div className="space-y-8">
                <div className="group cursor-pointer">
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">WhatsApp Me</div>
                  <div className="text-xl font-bold text-white group-hover:text-[#ff007f] transition-colors flex items-center gap-2">
                    Direct Line <ChevronRight size={16} />
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Press Inquiries</div>
                  <div className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-2">
                    media@kobbyjayce.com <ChevronRight size={16} />
                  </div>
                </div>
              </div>
            </div>

            {/* Form Area */}
            <div className="w-full lg:w-2/3 p-12 md:p-20">
              {isSent ? (
                <div className="flex flex-col items-center justify-center py-20 text-center animate-in zoom-in duration-500">
                  <div className="w-24 h-24 bg-[#ff007f] text-white rounded-3xl flex items-center justify-center mb-8 neon-glow-pink rotate-12">
                    <Send size={40} />
                  </div>
                  <h3 className="text-4xl font-heading text-white mb-4">Message Broadcasted</h3>
                  <p className="text-slate-400 text-xl">Kobby Jayce will decrypt and respond shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Identity</label>
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="NAME / BRAND" 
                        className="w-full px-8 py-6 bg-white/5 rounded-2xl border border-white/5 focus:border-[#ff007f] outline-none transition-all text-white font-bold"
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Digital Address</label>
                      <input 
                        required
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="EMAIL@DOMAIN.COM" 
                        className="w-full px-8 py-6 bg-white/5 rounded-2xl border border-white/5 focus:border-[#ff007f] outline-none transition-all text-white font-bold"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Protocol</label>
                    <select 
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full px-8 py-6 bg-white/5 rounded-2xl border border-white/5 focus:border-[#ff007f] outline-none transition-all text-white font-bold appearance-none cursor-pointer"
                    >
                      <option className="bg-[#050510]" value="Booking">BOOKING / LIVE SHOW</option>
                      <option className="bg-[#050510]" value="Collab">SONIC COLLABORATION</option>
                      <option className="bg-[#050510]" value="Press">PRESS / INTERVIEW</option>
                    </select>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">The Signal</label>
                    <textarea 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      rows={4} 
                      placeholder="ENTER YOUR MESSAGE HERE..." 
                      className="w-full px-8 py-6 bg-white/5 rounded-2xl border border-white/5 focus:border-[#ff007f] outline-none transition-all text-white font-bold resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="group relative w-full md:w-auto px-16 py-8 bg-[#ff007f] text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-2xl hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-4 neon-glow-pink"
                  >
                    Transmit via WhatsApp
                    <Phone size={20} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;