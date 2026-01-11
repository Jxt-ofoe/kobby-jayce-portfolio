
import React, { useState } from 'react';
import { Play, Pause, Radio, Volume2, Headphones, Activity, Download } from 'lucide-react';
import { TRACKS } from '../constants';
import { Track } from '../types';

interface MusicProps {
  activeTrack: string | null;
  onTrackSelect: (id: string) => void;
}

const AudioVisualizer: React.FC<{ active: boolean }> = ({ active }) => (
  <div className={`flex items-end gap-[3px] h-4 w-5 ${active ? 'opacity-100' : 'opacity-0'}`}>
    {[0.6, 1.1, 0.8, 1.3, 0.9].map((delay, i) => (
      <div 
        key={i}
        className={`w-1 bg-gradient-to-t from-blue-900 to-[#ff007f] rounded-full ${active ? 'animate-bounce' : ''}`}
        style={{ 
          animationDuration: `${delay}s`,
          animationIterationCount: 'infinite',
          height: active ? '100%' : '20%'
        }}
      ></div>
    ))}
  </div>
);

const Music: React.FC<MusicProps> = ({ activeTrack, onTrackSelect }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayToggle = (track: Track) => {
    if (activeTrack === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      onTrackSelect(track.id);
      setIsPlaying(true);
    }
  };

  const handleDownload = (e: React.MouseEvent, track: Track) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = track.audioUrl;
    link.download = `${track.title} - Kobby Jayce.mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const highlightedTracks = TRACKS.filter(t => t.highlighted);

  return (
    <section id="music" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between mb-16 gap-8">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-[#ff007f] font-black uppercase tracking-[0.3em] text-[10px] mb-4">
              <Activity size={14} className="animate-pulse" /> Signal Stream
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-heading text-white mb-6 leading-tight">Music <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-[#ff007f]">Inventory</span></h2>
          </div>
          <div className="glass-dark border border-white/5 p-6 rounded-3xl max-w-sm text-center lg:text-right">
            <p className="text-slate-400 text-base font-medium leading-relaxed">
              High-fidelity audio mastered for the neon age. Experience the sonic rebellion of Kobby Jayce.
            </p>
          </div>
        </div>

        {/* Highlighted Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {highlightedTracks.map((track, i) => {
            const isActive = activeTrack === track.id;
            const isActuallyPlaying = isActive && isPlaying;
            return (
              <div 
                key={track.id} 
                onClick={() => handlePlayToggle(track)}
                className={`group relative cursor-pointer glass-dark overflow-hidden rounded-[2rem] p-8 border transition-all duration-500 flex flex-col justify-between min-h-[400px] ${
                  isActuallyPlaying 
                    ? 'border-[#ff007f] shadow-[0_0_40px_rgba(255,0,127,0.2)]' 
                    : 'border-white/5 hover:border-[#ff007f]/30'
                } ${i === 0 ? 'lg:col-span-2' : 'lg:col-span-1'}`}
              >
                <div className="absolute inset-0 -z-10">
                  <img src={track.coverUrl} className="w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-all duration-1000" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/90 to-transparent"></div>
                </div>

                <div className="flex justify-between items-start relative z-10">
                  <div className={`px-4 py-1.5 rounded-full border text-[9px] font-black uppercase tracking-widest ${isActuallyPlaying ? 'bg-[#ff007f] border-[#ff007f]' : 'bg-white/5 border-white/10'}`}>
                     #0{i+1} Featured
                  </div>
                  <div className="flex gap-2">
                    <button onClick={(e) => handleDownload(e, track)} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-[#ff007f] transition-all">
                      <Download size={14} />
                    </button>
                    {isActuallyPlaying && <Volume2 size={16} className="text-[#ff007f] animate-pulse" />}
                  </div>
                </div>

                <div className="relative z-10 mt-12">
                  <div className="mb-6">
                    <h3 className={`text-4xl sm:text-5xl font-heading mb-2 transition-colors ${isActuallyPlaying ? 'text-[#ff007f]' : 'text-white'}`}>
                      {track.title}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-tight">
                      <Headphones size={12} /> Lossless Audio
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    <button className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-black text-[10px] tracking-widest transition-all ${
                      isActuallyPlaying ? 'bg-[#ff007f] text-white' : 'bg-white text-black hover:bg-[#ff007f] hover:text-white'
                    }`}>
                      {isActuallyPlaying ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
                      {isActuallyPlaying ? 'PAUSE' : 'STREAM'}
                    </button>
                    <button onClick={(e) => handleDownload(e, track)} className="px-5 py-3 glass-dark border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 flex items-center gap-2">
                      <Download size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* List View */}
        <div className="glass-dark rounded-[2rem] border border-white/5 overflow-hidden">
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
             <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-900 to-[#ff007f] flex items-center justify-center text-white">
                 <Radio size={20} />
               </div>
               <div>
                 <h3 className="font-heading text-lg text-white">Full Archive</h3>
                 <p className="text-[9px] font-black uppercase text-slate-500">Decrypted Signal</p>
               </div>
             </div>
          </div>

          <div className="divide-y divide-white/[0.02]">
            {TRACKS.map((track, index) => {
              const isActuallyPlayingNow = activeTrack === track.id && isPlaying;
              return (
                <div 
                  key={track.id}
                  onClick={() => handlePlayToggle(track)}
                  className={`group px-6 py-5 flex items-center justify-between transition-all cursor-pointer relative ${isActuallyPlayingNow ? 'bg-[#ff007f]/[0.05]' : 'hover:bg-white/[0.02]'}`}
                >
                  <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                    <div className="w-6 shrink-0 flex justify-center">
                      {isActuallyPlayingNow ? <AudioVisualizer active={true} /> : <span className="text-xs font-black text-white/20">{index+1}</span>}
                    </div>
                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-white/5">
                      <img src={track.coverUrl} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="min-w-0">
                      <h4 className={`text-sm sm:text-base font-bold truncate transition-colors ${isActuallyPlayingNow ? 'text-[#ff007f]' : 'text-white'}`}>{track.title}</h4>
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">KOBBY JAYCE • {track.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={(e) => handleDownload(e, track)} className="p-2.5 rounded-lg bg-white/5 text-slate-500 hover:text-white transition-all hidden sm:block"><Download size={14} /></button>
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${isActuallyPlayingNow ? 'bg-[#ff007f] text-white' : 'bg-white/5 text-white group-hover:bg-[#ff007f]'}`}>
                      {isActuallyPlayingNow ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Music;