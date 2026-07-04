import React, { useState } from 'react';
import { Game } from '../types';
import { GAMES } from '../data';
import { Star, Gamepad, Sparkles, Filter, Shield } from 'lucide-react';

interface GameGridProps {
  onGameSelect: (game: Game) => void;
}

export default function GameGrid({ onGameSelect }: GameGridProps) {
  const [activeFilter, setActiveFilter] = useState('Semua');

  const filters = ['Semua', 'MOBA', 'FPS', 'RPG', 'Battle Royale'];

  const filteredGames = activeFilter === 'Semua'
    ? GAMES
    : GAMES.filter(game => game.category === activeFilter);

  return (
    <div className="w-full relative py-8">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-zinc-900">
          <div className="text-left">
            <h3 className="font-display font-black text-2xl text-zinc-100 uppercase tracking-widest flex items-center gap-2">
              🔥 GAME POPULER & PRODUK TERLARIS
            </h3>
            <p className="text-zinc-500 text-xs">Pilih game favorit Anda untuk mulai transaksi instan 24 Jam.</p>
          </div>

          {/* Genre Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-zinc-100 text-zinc-950 shadow-md scale-105'
                    : 'bg-zinc-900/60 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-zinc-800/40'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Game Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 pt-6">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              onClick={() => onGameSelect(game)}
              className="group cursor-pointer bg-zinc-950/80 border border-zinc-900 hover:border-brand-cyan/40 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between"
            >
              {/* Cover Image Container */}
              <div className="relative aspect-3/4 overflow-hidden bg-zinc-900">
                {/* Floating badge for popular game */}
                {game.popular && (
                  <div className="absolute top-2 right-2 z-10 flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-brand-cyan to-blue-600 rounded-md shadow-md">
                    <Star className="w-2.5 h-2.5 text-zinc-950 fill-zinc-950 animate-spin-slow" />
                    <span className="text-[8px] font-black text-zinc-950 uppercase tracking-wider">POPULER</span>
                  </div>
                )}

                {/* Cover Image */}
                <img
                  src={game.image}
                  alt={game.name}
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400';
                  }}
                  className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />

                {/* Dark Vignette Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 text-left">
                  <span className="text-[9px] text-brand-cyan font-bold uppercase tracking-widest leading-none">
                    {game.category}
                  </span>
                  <h4 className="font-display font-extrabold text-sm text-zinc-100 tracking-wide uppercase line-clamp-1 group-hover:text-brand-cyan transition-colors mt-0.5">
                    {game.name}
                  </h4>
                  <p className="text-[10px] text-zinc-500 leading-none truncate">
                    {game.developer}
                  </p>
                </div>

                {/* High Tech Hover Glow Trigger */}
                <div className="absolute inset-0 border border-transparent group-hover:border-brand-cyan/30 rounded-2xl pointer-events-none transition-all duration-300" />
              </div>

              {/* Card Footer Info */}
              <div className="p-3 bg-zinc-950 border-t border-zinc-900/60 text-left flex justify-between items-center group-hover:bg-zinc-900/30 transition-colors">
                <div className="flex flex-col">
                  <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-extrabold">PROSES</span>
                  <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
                    <Shield className="w-2.5 h-2.5" /> 1 Detik Instan
                  </span>
                </div>
                
                {/* Arrow indicator */}
                <div className="w-6 h-6 rounded-md bg-zinc-900 group-hover:bg-brand-cyan group-hover:text-zinc-950 flex items-center justify-center transition-all duration-300">
                  <Gamepad className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-950" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
