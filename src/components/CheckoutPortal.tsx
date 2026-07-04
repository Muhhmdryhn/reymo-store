import React, { useState, useEffect } from 'react';
import { Transaction } from '../types';
import Logo from './Logo';
import { 
  CreditCard, 
  Clock, 
  QrCode, 
  ArrowLeft, 
  Copy, 
  Check, 
  ShieldCheck, 
  AlertCircle, 
  TrendingUp,
  Cpu,
  BadgeAlert,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';

interface CheckoutPortalProps {
  transaction: Transaction;
  onPaymentSuccess: (txn: Transaction) => void;
  onCancel: () => void;
}

export default function CheckoutPortal({ transaction, onPaymentSuccess, onCancel }: CheckoutPortalProps) {
  const [copiedVA, setCopiedVA] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes countdown
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Helper to copy VA No
  const handleCopyVA = () => {
    navigator.clipboard.writeText('8807908123456789');
    setCopiedVA(true);
    setTimeout(() => setCopiedVA(false), 2000);
  };

  // Simulate payment processing stages
  const triggerSimulation = () => {
    setIsProcessing(true);
    setProcessingStep(1); // "Verifikasi Rekening..."
    
    setTimeout(() => {
      setProcessingStep(2); // "Mengamankan kuota diamond/layanan..."
    }, 800);

    setTimeout(() => {
      setProcessingStep(3); // "Menyelesaikan transaksi otomatis..."
    }, 1600);

    setTimeout(() => {
      // Complete! Trigger payment success in parent state
      setIsProcessing(false);
      onPaymentSuccess(transaction);
    }, 2400);
  };

  const isQris = transaction.paymentMethod.toLowerCase().includes('qris');
  const isEwallet = transaction.paymentMethod.toLowerCase().includes('dana') || 
                    transaction.paymentMethod.toLowerCase().includes('gopay') || 
                    transaction.paymentMethod.toLowerCase().includes('shopeepay') || 
                    transaction.paymentMethod.toLowerCase().includes('wallet');

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 text-left relative">
      
      {/* Processing Animation Screen Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="text-center space-y-6 max-w-sm px-6">
            <Loader2 className="w-16 h-16 text-brand-cyan animate-spin mx-auto filter drop-shadow-[0_0_12px_rgba(0,240,255,0.4)]" />
            
            <div className="space-y-2">
              <h3 className="font-display font-black text-xl text-zinc-100 uppercase tracking-widest">
                MEMPROSES PEMBAYARAN
              </h3>
              
              <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden relative">
                <motion.div 
                  className="h-full bg-gradient-to-r from-brand-cyan to-blue-500 rounded-full"
                  initial={{ width: "10%" }}
                  animate={{ width: processingStep === 1 ? "35%" : processingStep === 2 ? "70%" : "95%" }}
                  transition={{ duration: 0.8 }}
                />
              </div>

              <p className="text-xs text-brand-cyan font-bold uppercase tracking-wider animate-pulse min-h-[16px]">
                {processingStep === 1 && '🔄 Menghubungkan ke API Gateway...'}
                {processingStep === 2 && '⏳ Memverifikasi Mutasi Dana...'}
                {processingStep === 3 && '🚀 Mengamankan Slot Layanan Instan...'}
              </p>
              
              <p className="text-[11px] text-zinc-500">
                Mohon jangan menutup halaman ini agar status transaksi terupdate seketika.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Portal Header */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900/60 hover:bg-zinc-850 text-zinc-400 hover:text-zinc-100 text-xs font-bold uppercase tracking-wider rounded-xl border border-zinc-800 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali / Batalkan</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-bold text-zinc-500">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          <span>PORTAL PEMBAYARAN REYMO</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Payment details & scan (7 Columns) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Checkout instructions */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-[40px] pointer-events-none" />
            
            <div className="flex items-center justify-between pb-4 border-b border-zinc-900 mb-6">
              <div className="text-left">
                <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest block">Metode Pembayaran</span>
                <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wider mt-0.5">
                  {transaction.paymentMethod}
                </h3>
              </div>

              <div className="text-right flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-500 px-3 py-1.5 rounded-xl text-xs font-extrabold">
                <Clock className="w-4 h-4" />
                <span>{formatTime(timeLeft)}</span>
              </div>
            </div>

            {/* CONDITIONAL RENDER PAYMENT BOX */}
            <div className="space-y-6">
              
              {isQris ? (
                /* QRIS INTERFACE */
                <div className="flex flex-col items-center text-center space-y-4">
                  <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
                    Silakan buka aplikasi e-wallet Anda (DANA, OVO, GoPay, ShopeePay) atau Mobile Banking, lalu scan kode QRIS resmi Reymo Store di bawah ini.
                  </p>
                  
                  {/* High fidelity mock QRIS box */}
                  <div className="p-4 bg-white rounded-3xl relative shadow-[0_0_25px_rgba(0,240,255,0.05)] border border-zinc-200">
                    {/* QRIS logo overlay */}
                    <div className="bg-[#121216] text-[10px] text-white font-black px-4 py-1.5 rounded-lg border border-zinc-800 uppercase tracking-widest select-none mb-3">
                      QRIS REYMO STORE
                    </div>
                    
                    {/* Realistic generated-style QR vector */}
                    <div className="relative w-48 h-48 bg-white flex items-center justify-center p-2 rounded-2xl border border-zinc-150">
                      <svg viewBox="0 0 100 100" className="w-full h-full text-black" fill="currentColor">
                        {/* Outer corners */}
                        <path d="M0,0 h30 v10 h-20 v20 h-10 z" />
                        <path d="M70,0 h30 v30 h-10 v-20 h-20 z" />
                        <path d="M0,70 h10 v20 h20 v10 h-30 z" />
                        <path d="M90,70 h10 v30 h-30 v-10 h20 z" />
                        {/* Inner random blocks */}
                        <rect x="15" y="15" width="15" height="15" />
                        <rect x="70" y="15" width="15" height="15" />
                        <rect x="15" y="70" width="15" height="15" />
                        <rect x="45" y="45" width="10" height="10" />
                        {/* More blocks to simulate realistic QR */}
                        <rect x="35" y="20" width="10" height="5" />
                        <rect x="40" y="30" width="20" height="10" />
                        <rect x="55" y="15" width="10" height="10" />
                        <rect x="70" y="40" width="15" height="5" />
                        <rect x="15" y="45" width="5" height="15" />
                        <rect x="35" y="55" width="25" height="10" />
                        <rect x="75" y="65" width="10" height="20" />
                        <rect x="45" y="75" width="15" height="10" />
                        {/* Small center logo */}
                        <rect x="44" y="44" width="12" height="12" fill="white" />
                        <path d="M46,46 h8 v8 h-8 z" fill="#00f0ff" />
                      </svg>
                      {/* Scanning visual overlay */}
                      <div className="absolute inset-x-4 top-4 h-0.5 bg-brand-cyan/80 blur-xs animate-[bounce_3s_ease-in-out_infinite]" />
                    </div>

                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-3">
                      NMID: ID102432098021
                    </div>
                  </div>
                  
                  <div className="text-[10px] text-zinc-500 font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Nego & Transaksi Aman via QRIS Berizin BI (Bank Indonesia)</span>
                  </div>

                </div>
              ) : isEwallet ? (
                /* E-WALLET MOBILE NUMBER INPUT / INSTRUCTIONS */
                <div className="space-y-4">
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Sistem telah mengirimkan notifikasi penarikan saldo (Push Payment) langsung ke aplikasi <strong className="text-zinc-100">{transaction.paymentMethod}</strong> yang terdaftar pada nomor HP Anda.
                  </p>

                  <div className="p-4 bg-zinc-900/60 border border-zinc-850 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-bold uppercase">Instruksi Pembayaran</span>
                      <span className="text-brand-cyan font-bold">1 Menit</span>
                    </div>
                    <ul className="text-[11px] text-zinc-400 space-y-1.5 pl-4 list-decimal text-left">
                      <li>Buka aplikasi <strong className="text-zinc-200">{transaction.paymentMethod}</strong> di smartphone Anda.</li>
                      <li>Periksa menu Notifikasi / Inbox / Pay Request.</li>
                      <li>Konfirmasi nominal tagihan senilai <strong className="text-brand-cyan font-semibold">Rp {transaction.amount.toLocaleString('id-ID')}</strong> dan masukkan PIN Anda.</li>
                      <li>Status pembayaran di halaman ini akan otomatis berubah menjadi LUNAS setelah PIN berhasil dimasukkan.</li>
                    </ul>
                  </div>
                </div>
              ) : (
                /* VIRTUAL ACCOUNT TRANSFER INFO */
                <div className="space-y-4">
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Silakan transfer pembayaran Anda ke nomor Virtual Account bank resmi Reymo Store berikut ini melalui Mobile Banking atau ATM terdekat.
                  </p>

                  <div className="p-5 bg-zinc-900/80 border border-zinc-800 rounded-2xl space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="text-left">
                        <span className="text-[10px] text-zinc-500 font-bold uppercase block">Bank Vendor</span>
                        <span className="text-xs font-black text-zinc-100">{transaction.paymentMethod}</span>
                      </div>
                      <span className="text-[10px] bg-zinc-950 border border-zinc-800 text-zinc-400 font-bold px-2 py-1 rounded-md uppercase">
                        VA AKTIF
                      </span>
                    </div>

                    <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-850/80 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-zinc-500 font-black uppercase tracking-widest block">Nomor Virtual Account</span>
                        <span className="font-mono text-sm font-black text-brand-orange tracking-widest">8807908123456789</span>
                      </div>
                      
                      <button 
                        onClick={handleCopyVA}
                        className="flex items-center gap-1 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-bold text-[10px] rounded-lg border border-zinc-800 cursor-pointer transition-colors"
                      >
                        {copiedVA ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin No VA</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex justify-between text-xs text-zinc-400 border-t border-zinc-800/40 pt-3">
                      <span>Atas Nama Rekening</span>
                      <span className="font-bold text-zinc-200 uppercase">REYMO STORE CO-OP</span>
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* Quick Security Trust Badges */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 flex-shrink-0">
                <ShieldCheck className="w-4.5 h-4.5" />
              </div>
              <div className="text-left">
                <h4 className="text-[10px] font-black text-zinc-200 uppercase tracking-wider">Garansi Keamanan</h4>
                <p className="text-[9px] text-zinc-500">100% Secure SSL Escrow Gateway</p>
              </div>
            </div>

            <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-cyan/10 flex items-center justify-center text-brand-cyan flex-shrink-0">
                <Cpu className="w-4.5 h-4.5" />
              </div>
              <div className="text-left">
                <h4 className="text-[10px] font-black text-zinc-200 uppercase tracking-wider">Instant Injection</h4>
                <p className="text-[9px] text-zinc-500">Auto-inject via API game server</p>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Order Summary & Simulator checkout (5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="sticky top-20 bg-zinc-950 border border-zinc-900 rounded-3xl p-5 space-y-5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/5 rounded-full blur-[40px] pointer-events-none" />
            
            <div className="flex items-center gap-2 pb-4 border-b border-zinc-900">
              <CreditCard className="w-4.5 h-4.5 text-brand-cyan" />
              <h3 className="font-display font-black text-base text-zinc-100 uppercase tracking-widest">
                RINGKASAN TAGIHAN
              </h3>
            </div>

            {/* Price detail values */}
            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between text-zinc-400 text-left">
                <span>Invoice / ID Pesanan</span>
                <span className="font-mono font-bold text-zinc-200">{transaction.invoiceNo}</span>
              </div>
              <div className="flex justify-between text-zinc-400 text-left">
                <span>Layanan Game</span>
                <span className="font-bold text-zinc-200">{transaction.gameName}</span>
              </div>
              <div className="flex justify-between text-zinc-400 text-left">
                <span>Varian Item</span>
                <span className="font-bold text-brand-cyan text-right max-w-[200px]">{transaction.productName}</span>
              </div>
              <div className="flex justify-between text-zinc-400 text-left">
                <span>ID Akun Penerima</span>
                <span className="font-mono font-bold text-zinc-200">
                  {transaction.targetId}{transaction.targetZone ? ` (${transaction.targetZone})` : ''}
                </span>
              </div>

              <div className="pt-3 border-t border-zinc-900 text-left space-y-2">
                <span className="text-[10px] text-zinc-500 font-bold block uppercase">Biaya Pembayaran</span>
                <div className="flex justify-between text-[11px] text-zinc-400">
                  <span>Harga Layanan</span>
                  <span>Rp {(transaction.amount - (isQris ? 0 : 1500)).toLocaleString('id-ID')}</span>
                </div>
                {!isQris && (
                  <div className="flex justify-between text-[11px] text-zinc-400">
                    <span>Biaya Admin Gateway</span>
                    <span>Rp 1.500</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-zinc-900 flex justify-between items-baseline text-left">
                <span className="font-bold text-zinc-100 uppercase text-xs">Wajib Ditransfer</span>
                <span className="text-xl font-extrabold text-brand-cyan">
                  Rp {transaction.amount.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {/* SIMULATOR TRIGGER GATEWAY BUTTON */}
            <div className="pt-4 border-t border-zinc-900 space-y-3">
              <div className="p-3 bg-zinc-900/60 border border-zinc-850 rounded-2xl text-[10px] text-zinc-400 leading-normal flex items-start gap-2 text-left">
                <AlertCircle className="w-4.5 h-4.5 text-brand-cyan flex-shrink-0 mt-0.5" />
                <span>
                  <strong>REKOMENDASI SIMULASI:</strong> Karena ini adalah lingkungan demo/preview, Anda tidak perlu mentransfer uang sungguhan. Cukup klik tombol di bawah untuk menyimulasikan transaksi berhasil lunas!
                </span>
              </div>

              <button
                onClick={triggerSimulation}
                className="w-full py-4 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600 hover:from-emerald-300 hover:to-teal-400 text-zinc-950 font-black text-xs uppercase tracking-wider rounded-2xl transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] cursor-pointer hover:scale-[1.01]"
              >
                ⚡ SIMULASI BAYAR LUNAS (SUKSES)
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
