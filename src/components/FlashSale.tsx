import React, { useState, useEffect } from 'react';
import { Flame, Clock, Zap, Percent, ShoppingCart } from 'lucide-react';
import { ProductPack, Game } from '../types';
import { GAMES } from '../data';

interface FlashSaleProps {
  onDealSelect: (gameId: string, packId: string) => void;
}

const FLASH_DEALS = [
  {
    gameId: 'mlbb',
    gameName: 'Mobile Legends',
    packId: 'ml_wdp',
    name: 'Weekly Diamond Pass',
    originalPrice: 35000,
    price: 27900,
    discountLabel: '20% OFF',
    soldPercentage: 82,
    stockLeft: 14,
    badge: 'Paling Laris'
  },
  {
    gameId: 'valorant',
    gameName: 'Valorant',
    packId: 'val_2050',
    name: '2050 Valorant Points',
    originalPrice: 220000,
    price: 189000,
    discountLabel: '14% OFF',
    soldPercentage: 65,
    stockLeft: 22,
    badge: 'Esports Pack'
  },
  {
    gameId: 'mlbb',
    gameName: 'Mobile Legends',
    packId: 'ml_706',
    name: '706 Diamonds (616+90 Bonus)',
    originalPrice: 200000,
    price: 171000,
    discountLabel: '15% OFF',
    soldPercentage: 91,
    stockLeft: 5,
    badge: 'Hampir Habis!'
  },
  {
    gameId: 'hok',
    gameName: 'Honor of Kings',
    packId: 'hok_weekly',
    name: 'Weekly Card (Bonus 280 Tokens)',
    originalPrice: 25000,
    price: 15000,
    discountLabel: '40% OFF',
    soldPercentage: 45,
    stockLeft: 35,
    badge: 'Promo Baru'
  }
];

export default function FlashSale({ onDealSelect }: FlashSaleProps) {
  // Timer countdown: 02 Jam 14 Menit 45 Detik
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 42,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset timer to keep the preview live and exciting!
          return { hours: 3, minutes: 12, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNum = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="w-full relative py-6">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        
        {/* Flash Sale Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-zinc-900/60">
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-brand-orange to-red-600 rounded-xl text-zinc-950 animate-pulse">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <div className="text-left">
              <h2 className="font-display font-black text-2xl text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                Reymo Flash Sale <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded-full font-sans tracking-normal font-bold">LIVE</span>
              </h2>
              <p className="text-zinc-500 text-xs">Penawaran terbatas dengan diskon game terbesar hari ini.</p>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-3 bg-zinc-950 border border-zinc-900 px-4 py-2 rounded-xl">
            <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-semibold mr-1">
              <Clock className="w-4 h-4 text-brand-orange" />
              <span>BERAKHIR DALAM:</span>
            </div>
            
            <div className="flex items-center gap-1 font-mono text-sm font-black">
              <span className="w-8 h-8 flex items-center justify-center bg-zinc-900 text-brand-cyan rounded-lg border border-zinc-800">
                {formatNum(timeLeft.hours)}
              </span>
              <span className="text-zinc-600 animate-pulse">:</span>
              <span className="w-8 h-8 flex items-center justify-center bg-zinc-900 text-brand-cyan rounded-lg border border-zinc-800">
                {formatNum(timeLeft.minutes)}
              </span>
              <span className="text-zinc-600 animate-pulse">:</span>
              <span className="w-8 h-8 flex items-center justify-center bg-zinc-900 text-brand-orange rounded-lg border border-zinc-800">
                {formatNum(timeLeft.seconds)}
              </span>
            </div>
          </div>
        </div>

        {/* Carousel Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          {FLASH_DEALS.map((deal) => {
            const gameObj = GAMES.find((g) => g.id === deal.gameId);
            return (
              <div
                key={deal.packId}
                className="group relative bg-zinc-950/80 hover:bg-brand-card-hover border border-zinc-900 hover:border-brand-orange/40 rounded-2xl p-4 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Sale Tag */}
                <div className="absolute top-3 left-3 z-10 flex gap-1">
                  <span className="px-2 py-0.5 bg-brand-orange text-zinc-950 font-black text-[9px] rounded-md uppercase tracking-wider">
                    {deal.discountLabel}
                  </span>
                  <span className="px-2 py-0.5 bg-zinc-900 text-brand-cyan border border-zinc-800 font-bold text-[9px] rounded-md uppercase tracking-wider">
                    {deal.badge}
                  </span>
                </div>

                {/* Cover Game Backdrop */}
                <div className="h-28 w-full rounded-xl overflow-hidden relative mb-4">
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent z-10" />
                  <img
                    src={gameObj?.image || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=300'}
                    alt={deal.gameName}
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=300';
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60"
                  />
                  <div className="absolute bottom-2 left-2 z-20 text-left">
                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">{deal.gameName}</span>
                  </div>
                </div>

                {/* Details */}
                <div className="text-left space-y-1.5">
                  <h4 className="font-bold text-sm text-zinc-100 group-hover:text-brand-orange transition-colors truncate">
                    {deal.name}
                  </h4>
                  
                  {/* Prices */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-extrabold text-brand-cyan">
                      Rp {deal.price.toLocaleString('id-ID')}
                    </span>
                    <span className="text-xs text-zinc-500 line-through">
                      Rp {deal.originalPrice.toLocaleString('id-ID')}
                    </span>
                  </div>

                  {/* Stock Progress Bar */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-[10px] font-bold text-zinc-500">
                      <span>TERJUAL {deal.soldPercentage}%</span>
                      <span className="text-brand-orange">SISA {deal.stockLeft} SLOT</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/40">
                      <div
                        className="h-full bg-gradient-to-r from-brand-orange to-red-500 rounded-full"
                        style={{ width: `${deal.soldPercentage}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Action CTA Button */}
                <button
                  onClick={() => onDealSelect(deal.gameId, deal.packId)}
                  className="mt-4 w-full flex items-center justify-center gap-2 py-2 bg-zinc-900 hover:bg-brand-orange hover:text-zinc-950 text-zinc-300 font-bold text-xs uppercase tracking-wider rounded-lg border border-zinc-800 hover:border-transparent transition-all duration-300 cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Ambil Promo</span>
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
