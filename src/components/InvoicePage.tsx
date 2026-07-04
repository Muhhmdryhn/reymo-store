import React, { useState } from 'react';
import { Transaction } from '../types';
import Logo from './Logo';
import { 
  CheckCircle2, 
  Copy, 
  Printer, 
  Download, 
  MessageSquare, 
  Home, 
  Share2, 
  ArrowRight, 
  Gamepad2, 
  ShieldCheck, 
  Check, 
  ExternalLink,
  Award,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';

interface InvoicePageProps {
  transaction: Transaction;
  onBackToHome: () => void;
  onViewTracker: () => void;
}

export default function InvoicePage({ transaction, onBackToHome, onViewTracker }: InvoicePageProps) {
  const [copied, setCopied] = useState(false);
  const [printing, setPrinting] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // Helper to copy invoice no
  const handleCopyInvoice = () => {
    navigator.clipboard.writeText(transaction.invoiceNo);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to trigger realistic printing
  const handlePrint = () => {
    setPrinting(true);
    setTimeout(() => {
      window.print();
      setPrinting(false);
    }, 500);
  };

  // Helper to simulate PDF download
  const handleDownloadPDF = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert(`Berhasil mengunduh struk resmi "${transaction.invoiceNo}.pdf" ke perangkat Anda!`);
    }, 1500);
  };

  // Dynamic template text for WhatsApp support
  const getWhatsAppLink = () => {
    const message = encodeURIComponent(
      `Halo Admin Reymo Store,\n\nSaya ingin menanyakan status transaksi saya:\n- Nomor Invoice: ${transaction.invoiceNo}\n- Layanan: ${transaction.productName}\n- Target Akun: ${transaction.targetId}${transaction.targetZone ? ` (Zone: ${transaction.targetZone})` : ''}\n- Jumlah Pembayaran: Rp ${transaction.amount.toLocaleString('id-ID')}\n\nTerima kasih.`
    );
    return `https://wa.me/628123456789?text=${message}`;
  };

  // Dynamic template text for Discord support
  const getDiscordLink = () => {
    return 'https://discord.gg/reymostore';
  };

  // Guess admin fee and discount based on total and typical items
  const adminFee = transaction.paymentMethod.toLowerCase().includes('qris') ? 0 : 1500;
  // Let's compute a subtotal and potential discount
  const subtotal = transaction.amount - adminFee;
  // Let's check if we had any coupons (let's assume any amount suffix over is subtotal)
  const discount = 0; 

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-left relative print:p-0 print:m-0 print:max-w-full">
      
      {/* Background neon orb effect (hidden in print) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none print:hidden" />

      {/* TOP FLOATING NOTIFICATION BANNER (hidden in print) */}
      <div className="mb-6 flex flex-col md:flex-row items-center justify-between p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-2xl gap-3 print:hidden animate-in fade-in slide-in-from-top-4 duration-300">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-zinc-200">Transaksi Telah Diverifikasi</h4>
            <p className="text-[10px] text-zinc-500">Sistem otomatis kami sedang memproses pesanan Anda langsung ke server game partner.</p>
          </div>
        </div>
        <button 
          onClick={onViewTracker}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-300 font-extrabold text-[11px] rounded-lg transition-all duration-300"
        >
          <span>Lacak Progress Layanan</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* RENDER INVOICE RECEIPT CARD CONTAINER */}
      <div id="invoice-receipt-card" className="bg-[#121216] border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl relative print:border-none print:shadow-none print:bg-white print:text-black">
        
        {/* Visual receipt notch design elements at the sides (creates physical receipt vibe) */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2.5 w-5 h-5 bg-[#09090b] border-r border-zinc-800 rounded-full print:hidden" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2.5 w-5 h-5 bg-[#09090b] border-l border-zinc-800 rounded-full print:hidden" />

        {/* Diagonal stamp "LUNAS / VERIFIED" watermark */}
        <div className="absolute top-[28%] right-[10%] rotate-12 border-4 border-emerald-500/25 px-5 py-2 rounded-xl text-emerald-500/25 font-display font-black text-2xl uppercase tracking-widest select-none pointer-events-none print:border-emerald-600 print:text-emerald-600">
          TERVERIFIKASI LUNAS
        </div>

        {/* 1. Header Invoice */}
        <div className="p-6 border-b border-zinc-800/80 bg-zinc-900/40 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 print:bg-zinc-50 print:border-zinc-300">
          <div className="flex items-center gap-4">
            <Logo size="md" />
          </div>

          <div className="text-left md:text-right space-y-1">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block print:text-zinc-600">Bukti Pembayaran</span>
            <div className="flex items-center gap-1.5 justify-start md:justify-end">
              <span className="font-mono text-xs font-black text-zinc-200 uppercase print:text-zinc-900">{transaction.invoiceNo}</span>
              <button 
                onClick={handleCopyInvoice}
                className="p-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 rounded transition-all cursor-pointer print:hidden"
                title="Salin nomor invoice"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <span className="text-[10px] text-zinc-500 block print:text-zinc-600">Tanggal: {transaction.date}</span>
          </div>
        </div>

        {/* Main receipt body */}
        <div className="p-6 md:p-8 space-y-8">
          
          {/* SUCCESS MESSAGE */}
          <div className="text-center py-4 space-y-3">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>
            <div>
              <h2 className="font-display font-black text-2xl text-zinc-100 uppercase tracking-widest print:text-black">
                PEMBAYARAN BERHASIL!
              </h2>
              <p className="text-zinc-400 text-xs mt-1 max-w-sm mx-auto print:text-zinc-700">
                Terima kasih, dana Anda aman dan pesanan sedang diselesaikan dalam waktu kurang dari 5 menit.
              </p>
            </div>
          </div>

          {/* TWO COLUMNS: DETAILS & SPECS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-zinc-800/60 print:border-zinc-300">
            
            {/* Left side: Item Game / Service */}
            <div className="space-y-4">
              <h3 className="text-[11px] font-black text-brand-cyan uppercase tracking-widest flex items-center gap-1.5 print:text-zinc-800">
                <Gamepad2 className="w-4 h-4 text-brand-cyan" /> Rincian Produk
              </h3>
              
              <div className="p-4 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl space-y-3 text-xs text-zinc-300 print:bg-zinc-50 print:border-zinc-300 print:text-black">
                <div className="flex justify-between pb-2 border-b border-zinc-800/40 print:border-zinc-300">
                  <span className="text-zinc-500 font-semibold uppercase">Nama Game</span>
                  <span className="font-bold text-zinc-100 print:text-black">{transaction.gameName}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-zinc-800/40 print:border-zinc-300">
                  <span className="text-zinc-500 font-semibold uppercase">Item Layanan</span>
                  <span className="font-bold text-brand-cyan print:text-black">{transaction.productName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 font-semibold uppercase">Jumlah (Qty)</span>
                  <span className="font-bold text-zinc-100 print:text-black">1x (Instan)</span>
                </div>
              </div>
            </div>

            {/* Right side: Target Account / Game Creds */}
            <div className="space-y-4">
              <h3 className="text-[11px] font-black text-brand-cyan uppercase tracking-widest flex items-center gap-1.5 print:text-zinc-800">
                <ShieldCheck className="w-4 h-4 text-brand-cyan" /> Data Tujuan Pengiriman
              </h3>

              <div className="p-4 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl space-y-3 text-xs text-zinc-300 print:bg-zinc-50 print:border-zinc-300 print:text-black">
                <div className="flex justify-between pb-2 border-b border-zinc-800/40 print:border-zinc-300">
                  <span className="text-zinc-500 font-semibold uppercase">ID Akun Gamer</span>
                  <span className="font-mono font-bold text-zinc-100 print:text-black">{transaction.targetId}</span>
                </div>
                
                {transaction.targetZone && (
                  <div className="flex justify-between pb-2 border-b border-zinc-800/40 print:border-zinc-300">
                    <span className="text-zinc-500 font-semibold uppercase">Zone / Server</span>
                    <span className="font-mono font-bold text-zinc-100 print:text-black">{transaction.targetZone}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-zinc-500 font-semibold uppercase">Nickname Terdeteksi</span>
                  <span className="font-bold text-zinc-100 flex items-center gap-1 print:text-black">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>ReymoGamer_ID</span>
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* FINANCIAL SUMMARY */}
          <div className="pt-6 border-t border-zinc-800/60 print:border-zinc-300">
            <h3 className="text-[11px] font-black text-brand-cyan uppercase tracking-widest mb-4 print:text-zinc-800">
              Rincian Pembayaran (Financial Summary)
            </h3>

            <div className="bg-zinc-900/20 border border-zinc-800/80 rounded-2xl overflow-hidden print:border-zinc-300">
              
              {/* Payment details item rows */}
              <div className="p-5 space-y-3 text-xs text-zinc-300 print:text-black">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal Item Game</span>
                  <span className="font-semibold text-zinc-200 print:text-black">Rp {subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Biaya Administrasi Gateway ({transaction.paymentMethod})</span>
                  <span className="font-semibold text-zinc-200 print:text-black">Rp {adminFee.toLocaleString('id-ID')}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Diskon Kupon</span>
                    <span className="font-semibold">-Rp {discount.toLocaleString('id-ID')}</span>
                  </div>
                )}
              </div>

              {/* Highlighted Total Row */}
              <div className="p-5 bg-zinc-900/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-zinc-850 print:bg-zinc-50 print:border-zinc-300">
                <div className="text-left">
                  <div className="text-[10px] text-zinc-500 font-black uppercase tracking-wider print:text-zinc-600">Total Pembayaran (Lunas)</div>
                  <div className="text-2xl font-display font-black text-emerald-400 print:text-emerald-700">
                    Rp {transaction.amount.toLocaleString('id-ID')}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-black text-xs rounded-xl uppercase tracking-wider print:border-emerald-600 print:text-emerald-700 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    Status: LUNAS
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* VISUAL ORDER PROCESS TRACKER BOX */}
          <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs print:hidden">
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-brand-cyan/5 border border-brand-cyan/20 text-brand-cyan rounded-xl mt-0.5">
                <Award className="w-4.5 h-4.5" />
              </div>
              <div className="text-left space-y-0.5">
                <h4 className="font-bold text-zinc-200">Sistem Top Up Otomatis 24 Jam</h4>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  Pesanan Anda diproses menggunakan antrean sistem API langsung. Jika item belum bertambah dalam 10 menit, segera klik tombol CS di bawah.
                </p>
              </div>
            </div>

            <div className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-[10px] text-zinc-400 font-black uppercase flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
              PROSES: OTOMATIS AKTIF
            </div>
          </div>

        </div>

      </div>

      {/* 4. ACTIONS / INTERACTIVE CONTROL BAR (hidden in print) */}
      <div className="mt-8 flex flex-wrap gap-4 justify-between items-center print:hidden">
        
        {/* Left cluster */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handlePrint}
            disabled={printing}
            className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-zinc-100 text-xs font-bold uppercase tracking-wider rounded-xl border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{printing ? 'Mempersiapkan...' : 'Cetak Struk'}</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-zinc-100 text-xs font-bold uppercase tracking-wider rounded-xl border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{downloading ? 'Mengunduh...' : 'Simpan PDF'}</span>
          </button>
        </div>

        {/* Right cluster */}
        <div className="flex flex-wrap gap-3">
          
          {/* Support Contacts */}
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-950/40 hover:bg-emerald-900 border border-emerald-800 hover:border-emerald-700 text-emerald-400 font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Hubungi CS</span>
          </a>

          {/* Core CTA Home */}
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-brand-cyan to-blue-600 hover:from-brand-cyan hover:to-blue-500 text-zinc-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-[1.02] cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>

        </div>

      </div>

    </div>
  );
}
