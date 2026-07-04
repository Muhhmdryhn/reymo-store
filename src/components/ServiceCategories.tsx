import React from 'react';
import { Gamepad2, Sparkles, Tag, Gift, ArrowRight } from 'lucide-react';

interface ServiceCategoriesProps {
  onCategoryClick: (tabId: string) => void;
}

export default function ServiceCategories({ onCategoryClick }: ServiceCategoriesProps) {
  const CATEGORIES = [
    {
      id: 'topup',
      title: 'Top Up Game',
      desc: 'Top up otomatis diamonds, UC, VP, & koin game favorit Anda aman & legal 100%.',
      icon: <Gamepad2 className="w-8 h-8 text-brand-cyan" />,
      badge: 'PROMO AKTIF',
      color: 'from-brand-cyan/20 to-blue-900/10 hover:border-brand-cyan/40',
      glow: 'glow-cyan'
    },
    {
      id: 'joki',
      title: 'Jasa Joki Rank',
      desc: 'Push rank bintang MLBB, HOK, & Valorant oleh pro player berpengalaman, aman, & rahasia.',
      icon: <Sparkles className="w-8 h-8 text-brand-orange" />,
      badge: '99% WINRATE',
      color: 'from-brand-orange/20 to-amber-900/10 hover:border-brand-orange/40',
      glow: 'glow-orange'
    },
    {
      id: 'marketplace',
      title: 'Jual Beli Akun',
      desc: 'Marketplace terpercaya untuk akun game tier tinggi, skin collector, & full set aman bergaransi.',
      icon: <Tag className="w-8 h-8 text-brand-purple" />,
      badge: 'AKUN SULTAN',
      color: 'from-brand-purple/20 to-purple-950/10 hover:border-brand-purple/40',
      glow: 'shadow-[0_0_20px_rgba(157,0,255,0.15)]'
    },
    {
      id: 'marketplace', // We can route Gift Items to marketplace or trigger custom notification
      title: 'Gift Skin & Item',
      desc: 'Kirimkan skin, starlight pass, gift item, & voucher game langsung ke ID teman kesayangan.',
      icon: <Gift className="w-8 h-8 text-brand-magenta" />,
      badge: 'INSTAN',
      color: 'from-brand-magenta/20 to-pink-950/10 hover:border-brand-magenta/40',
      glow: 'shadow-[0_0_20px_rgba(255,0,127,0.15)]'
    }
  ];

  return (
    <div className="w-full relative py-8">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        
        {/* Section Title */}
        <div className="text-left pb-6">
          <h3 className="font-display font-black text-xl text-zinc-100 uppercase tracking-widest flex items-center gap-2">
            🛡️ LAYANAN UTAMA REYMO STORE
          </h3>
          <p className="text-zinc-500 text-xs">Pilih jenis layanan gaming profesional yang Anda inginkan.</p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <div
              key={cat.title + idx}
              onClick={() => onCategoryClick(cat.id)}
              className={`group cursor-pointer p-6 bg-gradient-to-b ${cat.color} bg-zinc-950/70 border border-zinc-900 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between text-left h-[220px] ${cat.glow}`}
            >
              <div className="space-y-4">
                {/* Header Row */}
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 group-hover:scale-110 transition-transform duration-300">
                    {cat.icon}
                  </div>
                  <span className="text-[9px] font-black tracking-wider px-2 py-0.5 bg-zinc-900/90 text-zinc-300 rounded border border-zinc-800">
                    {cat.badge}
                  </span>
                </div>

                {/* Info */}
                <div>
                  <h4 className="font-display font-bold text-lg text-zinc-100 tracking-wide uppercase">
                    {cat.title}
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2 mt-1">
                    {cat.desc}
                  </p>
                </div>
              </div>

              {/* Bottom Action Hint */}
              <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400 group-hover:text-zinc-100 transition-colors self-end pt-2">
                <span>Pilih Layanan</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
