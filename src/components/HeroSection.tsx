import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, Award, Flame, ArrowRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroSectionProps {
  onTopUpClick: () => void;
  onExploreServices: () => void;
}

const HERO_SLIDES = [
  {
    tag: 'MLBB SPECIAL PROMO',
    title: 'WEEKLY DIAMOND PASS TERMURAH',
    desc: 'Dapatkan 210 Diamonds hanya dengan Rp 27.900! Pengisian otomatis 1 detik langsung masuk ke akun Anda.',
    image: '/images/mlbb top up.jpeg',
    accentColor: 'from-brand-cyan to-blue-600',
    badgeText: 'HOT DEAL'
  },
  {
    tag: 'RIOT VALORANT GLOBAL',
    title: 'VALORANT POINTS CASHBACK 15%',
    desc: 'Rayakan rilis skin bundle terbaru dengan top-up VP di Reymo Store. Bonus koin voucher & proses aman legal 100%.',
    image: '/images/valobaner.jpeg',
    accentColor: 'from-red-500 to-brand-orange',
    badgeText: 'RECOMMENDED'
  },
  {
    tag: 'HONOR OF KINGS TOURNAMENT',
    title: 'TOP UP TOKENS INSTAN 24/7',
    desc: 'Push rank Honor of Kings tanpa lag skin! Bayar instan pakai QRIS atau E-Wallet apa saja tanpa repot.',
    image: '/images/hokbaner.jpeg',
    accentColor: 'from-brand-orange to-amber-500',
    badgeText: 'SPECIAL VALUE'
  }
];

export default function HeroSection({ onTopUpClick, onExploreServices }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden pt-6 pb-12">
      {/* Background Neon Blur Ambient Effects */}
      <div className="absolute top-1/4 -left-36 w-96 h-96 bg-brand-cyan/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-36 w-96 h-96 bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Brand Mission & Value Prop */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          
          {/* Accent Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit">
            <Flame className="w-4 h-4 text-brand-orange animate-pulse" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-300">
              ⚡ PLATFORM TOP-UP TERCEPAT DI INDONESIA
            </span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-5xl xl:text-6xl text-zinc-100 uppercase tracking-tight leading-none">
            LEVEL UP YOUR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-blue-500 to-brand-orange">
              GAMING EXPERIENCE
            </span>
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl">
            Solusi satu pintu (One-Stop) untuk segala kebutuhan gaming Anda. Layanan top-up diamonds otomatis, 
            jasa joki rank bintang kilat oleh Pro Player berlisensi, marketplace jual-beli akun game aman 100%, 
            dan gift item game terpercaya.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={onTopUpClick}
              className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-brand-cyan to-blue-500 text-zinc-950 font-bold text-sm uppercase tracking-wider rounded-xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:scale-[1.02] cursor-pointer"
            >
              <span>Top Up Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onExploreServices}
              className="px-6 py-3.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-zinc-100 font-bold text-sm uppercase tracking-wider rounded-xl border border-zinc-800 transition-all duration-300 cursor-pointer"
            >
              Lihat Semua Layanan
            </button>
          </div>

          {/* Quick Value Badges */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-zinc-900">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-brand-cyan/10 rounded-lg text-brand-cyan">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-zinc-200">1 Detik Instan</h4>
                <p className="text-[10px] text-zinc-500">Otomatisasi sistem API 24 jam</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-brand-orange/10 rounded-lg text-brand-orange">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-zinc-200">Garansi 100%</h4>
                <p className="text-[10px] text-zinc-500">Legal, aman dari ban, & tepercaya</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-zinc-200">Customer Support</h4>
                <p className="text-[10px] text-zinc-500">Layanan ramah siap bantu 24/7</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: High-Fidelity Promotion Slides Card */}
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-5/4 sm:aspect-16/10 lg:aspect-square rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 p-1 flex flex-col justify-between group">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 w-full h-full"
              >
                {/* Background Artwork */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent z-10" />
                <img
                  src={HERO_SLIDES[currentSlide].image}
                  alt={HERO_SLIDES[currentSlide].title}
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800';
                  }}
                  className="w-full h-full object-cover opacity-60 scale-105 group-hover:scale-100 transition-transform duration-700"
                />

                {/* Left Gradient Overlay Accent */}
                <div className={`absolute inset-0 bg-gradient-to-r ${HERO_SLIDES[currentSlide].accentColor} opacity-20 mix-blend-color z-10`} />

                {/* Banner Content Container */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col space-y-2 text-left">
                  
                  {/* Floating badge */}
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 bg-zinc-900/90 border border-zinc-700 rounded text-[9px] font-extrabold text-brand-cyan tracking-wider uppercase">
                      {HERO_SLIDES[currentSlide].tag}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-bold text-brand-orange">
                      <Star className="w-3 h-3 fill-current" /> {HERO_SLIDES[currentSlide].badgeText}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-zinc-100 tracking-wide uppercase leading-tight">
                    {HERO_SLIDES[currentSlide].title}
                  </h3>

                  <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2">
                    {HERO_SLIDES[currentSlide].desc}
                  </p>

                  {/* Carousel navigation dots */}
                  <div className="flex gap-1.5 pt-3">
                    {HERO_SLIDES.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentSlide(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          currentSlide === i ? 'w-6 bg-brand-cyan' : 'w-1.5 bg-zinc-800 hover:bg-zinc-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
