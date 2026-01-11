
import React, { useState, useEffect } from 'react';
import { Menu, X, Disc } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Music', href: '#music', id: 'music' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = [...navLinks.map(link => link.id), 'contact'];
      let currentSection = 'hero';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120) currentSection = section;
        }
      }
      setActiveSection(currentSection);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-6`}>
      <div className="max-w-5xl mx-auto">
        <div className={`flex items-center justify-between h-16 sm:h-20 px-6 sm:px-8 transition-all duration-500 rounded-2xl border ${
          scrolled || isOpen ? 'glass-dark border-[#ff007f]/30' : 'bg-transparent border-white/5'
        }`}>
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({top: 0})}>
            <div className="w-8 h-8 bg-[#ff007f] rounded-full flex items-center justify-center text-white group-hover:rotate-180 transition-transform duration-700">
              <Disc size={18} />
            </div>
            <span className="text-lg font-heading tracking-tighter text-white">KOBBY JAYCE</span>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-2 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all ${
                  activeSection === link.id ? 'text-white bg-[#ff007f]/20' : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="w-px h-4 mx-4 bg-white/10"></div>
            <a href="#contact" className="px-5 py-2.5 bg-[#ff007f] text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all shadow-lg shadow-[#ff007f]/20">
              Contact
            </a>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-white">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-24 left-6 right-6 glass-dark rounded-2xl border border-[#ff007f]/30 transition-all duration-500 overflow-hidden ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
        <div className="flex flex-col p-6 space-y-2">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className={`p-4 text-xl font-heading rounded-xl ${activeSection === link.id ? 'text-[#ff007f] bg-[#ff007f]/10' : 'text-slate-300'}`}>
              {link.name}
            </a>
          ))}
          <a href="#contact" onClick={() => setIsOpen(false)} className="p-4 text-xl font-heading text-white bg-[#ff007f] rounded-xl text-center">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;