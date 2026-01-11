
import React from 'react';
import { GALLERY } from '../constants';
import { Aperture, Expand } from 'lucide-react';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 text-[#ff007f] font-black uppercase tracking-[0.4em] text-[10px] mb-4">
            <Aperture size={16} /> Visual Diary
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-heading text-white leading-tight">Moments <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-[#ff007f]">Captured</span></h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[250px]">
          {GALLERY.map((item, i) => (
            <div 
              key={item.id}
              className={`group relative overflow-hidden rounded-[1.5rem] bg-slate-900 border border-white/5 transition-all duration-700 ${
                i === 0 ? 'sm:col-span-2 sm:row-span-2' : 
                i === 3 ? 'sm:col-span-2 sm:row-span-1' :
                i === 5 ? 'sm:col-span-2 sm:row-span-1' : 'col-span-1'
              }`}
            >
              <img 
                src={item.url} 
                alt={item.caption} 
                className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#ff007f]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-white font-black text-sm uppercase tracking-tighter truncate">{item.caption}</p>
                    <div className="w-6 h-0.5 bg-white rounded-full mt-1"></div>
                  </div>
                  <div className="w-8 h-8 bg-white rounded-lg shrink-0 flex items-center justify-center text-black">
                    <Expand size={14} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
