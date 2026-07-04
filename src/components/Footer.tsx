import React from 'react';
import { MessageSquare, ShieldAlert, Award, Headphones, ShieldCheck, Github, MessageCircle } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const paymentLogos = [
    { name: 'QRIS', color: 'bg-zinc-900 border border-brand-cyan/20 text-brand-cyan' },
    { name: 'GOPAY', color: 'bg-zinc-900 border border-blue-500/20 text-blue-400' },
    { name: 'DANA', color: 'bg-zinc-900 border border-sky-500/20 text-sky-400' },
    { name: 'OVO', color: 'bg-zinc-900 border border-purple-500/20 text-purple-400' },
    { name: 'SHOPEEPAY', color: 'bg-zinc-900 border border-orange-500/20 text-orange-400' },
    { name: 'BCA VA', color: 'bg-zinc-900 border border-blue-600/20 text-blue-300' },
    { name: 'MANDIRI VA', color: 'bg-zinc-900 border border-amber-500/20 text-amber-300' },
    { name: 'BRI VA', color: 'bg-zinc-900 border border-blue-500/20 text-blue-300' }
  ];

  return (
    <footer className="w-full relative mt-16 bg-zinc-950 border-t border-zinc-900 text-left overflow-hidden">
      
      {/* Footer Top Decoration Wave */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
        
        {/* Column 1: Brand Info */}
        <div className="lg:col-span-4 space-y-4">
          <Logo size="md" />
          <p className="text-zinc-400 text-xs leading-relaxed">
            REYMO STORE adalah platform One-Stop Gaming Services terpercaya di Indonesia. Kami menyediakan layanan top-up game otomatis, joki rank game profesional, marketplace jual-beli akun game aman bergaransi, dan gift item game dengan sistem digital super cepat 24 jam non-stop.
          </p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full w-fit">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Sertifikat Keamanan SSL</span>
            </div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="font-display font-extrabold text-sm text-zinc-200 uppercase tracking-widest">PETA NAVIGASI</h4>
          <ul className="space-y-2 text-xs font-semibold text-zinc-400">
            <li><a href="#" className="hover:text-brand-cyan transition-colors">Beranda Utama</a></li>
            <li><a href="#" className="hover:text-brand-cyan transition-colors">Top Up Diamonds</a></li>
            <li><a href="#" className="hover:text-brand-cyan transition-colors">Jasa Joki Rank</a></li>
            <li><a href="#" className="hover:text-brand-cyan transition-colors">Marketplace Akun</a></li>
            <li><a href="#" className="hover:text-brand-cyan transition-colors">Cek Status Pesanan</a></li>
          </ul>
        </div>

        {/* Column 3: Customer Service Channels */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="font-display font-extrabold text-sm text-zinc-200 uppercase tracking-widest">SALURAN DUKUNGAN</h4>
          <p className="text-zinc-500 text-xs">Customer Service kami siap membantu Anda menyelesaikan kendala transaksi Anda setiap hari.</p>
          
          <div className="space-y-2 pt-1">
            <a
              href="https://wa.me/reymo"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-3 py-2 bg-zinc-900 hover:bg-emerald-500/20 border border-zinc-800 hover:border-emerald-500/30 rounded-xl transition-all duration-300 text-xs font-bold text-zinc-300"
            >
              <MessageCircle className="w-4.5 h-4.5 text-emerald-400" />
              <span>WhatsApp: +62 812-3456-7890</span>
            </a>

            <a
              href="https://discord.gg/reymo"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-3 py-2 bg-zinc-900 hover:bg-indigo-500/20 border border-zinc-800 hover:border-indigo-500/30 rounded-xl transition-all duration-300 text-xs font-bold text-zinc-300"
            >
              <MessageSquare className="w-4.5 h-4.5 text-indigo-400" />
              <span>Discord: REYMO Community</span>
            </a>
          </div>
        </div>

        {/* Column 4: Payment Methods */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="font-display font-extrabold text-sm text-zinc-200 uppercase tracking-widest">METODE PEMBAYARAN</h4>
          <p className="text-zinc-500 text-xs">Sistem kami terhubung otomatis dengan gateway pembayaran terlengkap & aman.</p>
          
          <div className="grid grid-cols-3 gap-2 pt-1">
            {paymentLogos.map((pay) => (
              <div
                key={pay.name}
                className={`px-1 py-1.5 rounded-lg text-center font-mono font-black text-[9px] uppercase select-none transition-all duration-300 ${pay.color}`}
              >
                {pay.name}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="w-full bg-zinc-950/80 py-4 border-t border-zinc-900/60">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-zinc-500 text-center md:text-left">
          <span>
            © 2026 <span className="text-brand-cyan">REYMO STORE</span>. All Rights Reserved. Level Up Your Gaming Experience.
          </span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-zinc-300">Terms of Use</a>
            <span className="text-zinc-800">•</span>
            <a href="#" className="hover:text-zinc-300">Privacy Policy</a>
            <span className="text-zinc-800">•</span>
            <a href="#" className="hover:text-zinc-300">SLA Guarantee</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
