import React, { useState } from 'react';
import { Transaction } from '../types';
import { Search, ChevronRight, CheckCircle2, Circle, Clock, Receipt, HelpCircle, User, ShieldAlert, Award, ArrowUpRight } from 'lucide-react';

interface DashboardPageProps {
  transactions: Transaction[];
  onUpdateTransactionStatus: (id: string, status: Transaction['status'], steps: Transaction['steps']) => void;
  username: string;
  onViewInvoice: (txn: Transaction) => void;
}

export default function DashboardPage({
  transactions,
  onUpdateTransactionStatus,
  username,
  onViewInvoice
}: DashboardPageProps) {
  // Navigation tabs in dashboard
  const [activeSubTab, setActiveSubTab] = useState<'history' | 'voucher' | 'settings'>('history');

  // Searched Invoice
  const [searchInvoice, setSearchInvoice] = useState('');
  const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(
    transactions.length > 0 ? transactions[transactions.length - 1] : null
  );
  const [trackError, setTrackError] = useState('');

  const handleTrackInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError('');
    const target = searchInvoice.trim().toUpperCase();

    if (!target) {
      setTrackError('Silakan masukkan nomor invoice!');
      return;
    }

    const found = transactions.find(t => t.invoiceNo.toUpperCase() === target);
    if (found) {
      setSelectedTxn(found);
    } else {
      setTrackError(`Invoice "${target}" tidak ditemukan.`);
    }
  };

  const handleRowClick = (txn: Transaction) => {
    setSelectedTxn(txn);
    setSearchInvoice(txn.invoiceNo);
    // Scroll smoothly to tracking area
    const trackingEl = document.getElementById('tracking-stepper-panel');
    if (trackingEl) {
      trackingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Simulation controls to advance progress
  const simulatePaymentSuccess = (txn: Transaction) => {
    const updatedSteps = [...txn.steps];
    
    // Set Step 1 to completed
    updatedSteps[0] = { ...updatedSteps[0], status: 'completed' };
    
    // Set Step 2 to current/completed
    updatedSteps[1] = {
      ...updatedSteps[1],
      title: 'Pembayaran Terverifikasi',
      description: 'Diterima otomatis dari sistem simulator Reymo Store.',
      time: new Date().toLocaleTimeString('id-ID'),
      status: 'completed'
    };

    // Set Step 3 to current
    updatedSteps[2] = {
      ...updatedSteps[2],
      status: 'current'
    };

    onUpdateTransactionStatus(txn.id, 'Sedang Diproses', updatedSteps);
    
    // Sync state immediately
    const updatedTxn = { ...txn, status: 'Sedang Diproses' as const, steps: updatedSteps };
    setSelectedTxn(updatedTxn);
  };

  const simulateProcessingSuccess = (txn: Transaction) => {
    const updatedSteps = [...txn.steps];
    
    // Set previous steps to completed
    updatedSteps[0] = { ...updatedSteps[0], status: 'completed' };
    updatedSteps[1] = { ...updatedSteps[1], status: 'completed' };
    
    updatedSteps[2] = {
      ...updatedSteps[2],
      time: new Date().toLocaleTimeString('id-ID'),
      status: 'completed'
    };

    // Set Step 4 to completed
    updatedSteps[3] = {
      ...updatedSteps[3],
      time: new Date().toLocaleTimeString('id-ID'),
      status: 'completed'
    };

    onUpdateTransactionStatus(txn.id, 'Selesai', updatedSteps);
    
    // Sync state
    const updatedTxn = { ...txn, status: 'Selesai' as const, steps: updatedSteps };
    setSelectedTxn(updatedTxn);
  };

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'Selesai':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Sedang Diproses':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Menunggu Pembayaran':
        return 'bg-brand-cyan/10 text-brand-cyan border-brand-cyan/20';
      default:
        return 'bg-red-500/10 text-red-400 border-red-500/20';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 text-left">
      
      {/* 1. TRACKING STEPPER AREA (TOP PART) */}
      <div id="tracking-stepper-panel" className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 mb-8 relative overflow-hidden">
        
        {/* Glowing background gradient rings */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Tracking Search Input column */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <div>
              <span className="text-[9px] text-brand-cyan font-black uppercase tracking-widest block">ORDER TRACKER</span>
              <h2 className="font-display font-black text-2xl text-zinc-100 uppercase tracking-widest mt-0.5">
                Cek Transaksi Instan
              </h2>
              <p className="text-zinc-500 text-xs">Masukkan nomor invoice Anda untuk melacak status pengiriman top-up atau joki.</p>
            </div>

            <form onSubmit={handleTrackInvoice} className="space-y-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Contoh: RYM-20260629-109"
                  value={searchInvoice}
                  onChange={(e) => setSearchInvoice(e.target.value)}
                  className="w-full bg-zinc-900 text-zinc-100 placeholder-zinc-600 text-xs px-4 py-3.5 rounded-xl border border-zinc-800 focus:border-brand-cyan/70 focus:outline-none transition-all duration-300"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 px-4 py-1.5 bg-brand-cyan text-zinc-950 font-bold text-xs uppercase tracking-wider rounded-lg hover:scale-105 transition-transform cursor-pointer"
                >
                  Cari
                </button>
              </div>
              {trackError && <p className="text-[10px] text-red-400 font-bold leading-none">{trackError}</p>}
            </form>

            {/* Quick tips about tracking */}
            <div className="p-4 bg-zinc-900/50 rounded-2xl border border-zinc-850 space-y-2 text-xs">
              <h4 className="font-bold text-zinc-200 flex items-center gap-1.5">
                <Receipt className="w-4.5 h-4.5 text-brand-cyan" /> Informasi Transaksi
              </h4>
              <p className="text-zinc-500 leading-relaxed text-[11px]">
                Sistem tracking terhubung langsung ke antrean API gateway. Silakan simulasikan pemesanan di tab Top-up atau Joki, lalu klik tombol simulator di kanan untuk melihat proses real-time.
              </p>
            </div>
          </div>

          {/* Stepper Details column */}
          <div className="lg:col-span-7 bg-zinc-900/40 p-6 rounded-2xl border border-zinc-900 flex flex-col justify-between">
            {selectedTxn ? (
              <div className="space-y-6">
                
                {/* Stepper Header Meta details */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-800 text-xs text-zinc-400">
                  <div className="text-left">
                    <span className="text-zinc-500 font-bold uppercase block text-[9px]">Invoice No</span>
                    <span className="font-mono font-bold text-zinc-100 text-sm">{selectedTxn.invoiceNo}</span>
                  </div>

                  <div className="text-left">
                    <span className="text-zinc-500 font-bold uppercase block text-[9px]">Item Game</span>
                    <span className="font-semibold text-brand-cyan">{selectedTxn.productName}</span>
                  </div>

                  <div className="text-right">
                    <span className="text-zinc-500 font-bold uppercase block text-[9px]">Status</span>
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusColor(selectedTxn.status)}`}>
                      {selectedTxn.status}
                    </span>
                  </div>
                </div>

                {/* Vertical Stepper layout */}
                <div className="space-y-6 relative pl-6 text-left">
                  {/* Stepper connecting line */}
                  <div className="absolute left-[11px] top-2 bottom-2 w-[1px] bg-zinc-800" />

                  {selectedTxn.steps.map((step, idx) => {
                    const isCompleted = step.status === 'completed';
                    const isCurrent = step.status === 'current';

                    return (
                      <div key={idx} className="relative flex gap-4">
                        {/* Bullet status */}
                        <div className="absolute -left-[20px] top-0.5 z-10">
                          {isCompleted ? (
                            <div className="w-5 h-5 rounded-full bg-brand-cyan text-zinc-950 flex items-center justify-center border-4 border-zinc-950 text-[10px]">
                              ✓
                            </div>
                          ) : isCurrent ? (
                            <div className="w-5 h-5 rounded-full bg-brand-orange text-zinc-950 flex items-center justify-center border-4 border-zinc-950 text-[9px] animate-pulse">
                              ●
                            </div>
                          ) : (
                            <div className="w-5 h-5 rounded-full bg-zinc-900 border-2 border-zinc-800 text-zinc-600 flex items-center justify-center text-[10px]">
                              
                            </div>
                          )}
                        </div>

                        {/* Content text */}
                        <div className="text-xs">
                          <div className="flex items-center gap-2">
                            <h4 className={`font-bold ${isCurrent ? 'text-brand-orange font-black' : isCompleted ? 'text-zinc-200' : 'text-zinc-600'}`}>
                              {step.title}
                            </h4>
                            {step.time && <span className="font-mono text-[9px] text-zinc-500">({step.time})</span>}
                          </div>
                          <p className={`text-[11px] leading-relaxed mt-0.5 ${isCurrent ? 'text-zinc-300' : isCompleted ? 'text-zinc-400' : 'text-zinc-600'}`}>
                            {step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Interactive Simulator Controller buttons & Official Receipt */}
                <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onViewInvoice(selectedTxn)}
                      className="px-3.5 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 hover:border-emerald-500/50 text-emerald-400 font-extrabold text-[10px] rounded-xl transition-all uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-sm glow-cyan"
                    >
                      <Receipt className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Lihat Invoice Sukses</span>
                    </button>
                  </div>
                  
                  <div className="flex gap-2 items-center">
                    <span className="text-[9px] text-zinc-500 font-extrabold uppercase tracking-widest mr-1">
                      🛠️ SIMULATOR:
                    </span>
                    {selectedTxn.status === 'Menunggu Pembayaran' && (
                      <button
                        type="button"
                        onClick={() => simulatePaymentSuccess(selectedTxn)}
                        className="px-3 py-1.5 bg-emerald-950/40 hover:bg-emerald-900 border border-emerald-800 text-emerald-400 font-bold text-[10px] rounded-lg transition-colors uppercase tracking-wider cursor-pointer"
                      >
                        Simulasikan Bayar Sukses
                      </button>
                    )}

                    {selectedTxn.status === 'Sedang Diproses' && (
                      <button
                        type="button"
                        onClick={() => simulateProcessingSuccess(selectedTxn)}
                        className="px-3 py-1.5 bg-brand-cyan/10 hover:bg-brand-cyan/20 border border-brand-cyan/30 text-brand-cyan font-bold text-[10px] rounded-lg transition-colors uppercase tracking-wider cursor-pointer"
                      >
                        Simulasikan Selesai
                      </button>
                    )}

                    {selectedTxn.status === 'Selesai' && (
                      <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                        ✓ Transaksi Tuntas & Terkirim
                      </span>
                    )}
                  </div>
                </div>

              </div>
            ) : (
              <div className="py-12 text-center text-zinc-500 space-y-2">
                <p className="text-xs font-bold">Belum ada invoice yang dipilih atau dilacak.</p>
                <p className="text-[10px] text-zinc-600 max-w-xs mx-auto leading-relaxed">
                  Silakan lakukan transaksi top-up atau pilih baris transaksi di tabel riwayat di bawah untuk melacak stepper.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* 2. DASHBOARD NAV PANELS (BOTTOM PART) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Dashboard Nav sidebar (3 Columns) */}
        <div className="lg:col-span-3">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 space-y-4">
            
            {/* User Profile Summary */}
            <div className="p-4 bg-zinc-900/60 rounded-xl border border-zinc-850 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-cyan to-brand-orange flex items-center justify-center font-bold text-zinc-950 text-sm">
                {username.slice(0, 2).toUpperCase()}
              </div>
              <div className="text-left">
                <h4 className="font-bold text-xs text-zinc-200">{username}</h4>
                <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-black">Level 12 • Gamer</p>
              </div>
            </div>

            {/* Dashboard Sidebar navigation */}
            <div className="flex flex-col gap-1 text-left">
              <button
                onClick={() => setActiveSubTab('history')}
                className={`w-full px-4 py-2.5 rounded-xl font-bold text-xs text-left transition-colors flex items-center justify-between ${
                  activeSubTab === 'history'
                    ? 'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent'
                }`}
              >
                <span>Riwayat Transaksi</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setActiveSubTab('voucher')}
                className={`w-full px-4 py-2.5 rounded-xl font-bold text-xs text-left transition-colors flex items-center justify-between ${
                  activeSubTab === 'voucher'
                    ? 'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent'
                }`}
              >
                <span>Klaim Voucher</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setActiveSubTab('settings')}
                className={`w-full px-4 py-2.5 rounded-xl font-bold text-xs text-left transition-colors flex items-center justify-between ${
                  activeSubTab === 'settings'
                    ? 'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent'
                }`}
              >
                <span>Pengaturan Akun</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>

        {/* Right Side Panel Content (9 Columns) */}
        <div className="lg:col-span-9 bg-zinc-950 border border-zinc-900 rounded-2xl p-6 min-h-[350px]">
          
          {/* TAB 1: HISTORY TABLE */}
          {activeSubTab === 'history' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wide">
                  RIWAYAT TRANSAKSI ANDA
                </h3>
                <span className="text-[10px] text-zinc-500 font-extrabold uppercase">
                  TOTAL: {transactions.length} LAYANAN
                </span>
              </div>

              {transactions.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-900 text-[10px] font-black text-zinc-500 uppercase tracking-wider">
                        <th className="pb-3 pt-1">Invoice / Tanggal</th>
                        <th className="pb-3 pt-1">Game / Layanan</th>
                        <th className="pb-3 pt-1">Total Biaya</th>
                        <th className="pb-3 pt-1 text-center">Status</th>
                        <th className="pb-3 pt-1 text-right">Lacak</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900 text-xs text-zinc-300">
                      {transactions.map((txn) => (
                        <tr
                          key={txn.id}
                          onClick={() => handleRowClick(txn)}
                          className={`hover:bg-zinc-900/30 transition-colors cursor-pointer group ${
                            selectedTxn?.id === txn.id ? 'bg-zinc-900/40' : ''
                          }`}
                        >
                          <td className="py-3.5">
                            <div className="font-mono font-bold text-zinc-100 group-hover:text-brand-cyan transition-colors">{txn.invoiceNo}</div>
                            <div className="text-[10px] text-zinc-500 mt-0.5">{txn.date}</div>
                          </td>
                          <td className="py-3.5">
                            <div className="font-bold text-zinc-200">{txn.gameName}</div>
                            <div className="text-[10px] text-zinc-400 mt-0.5">{txn.productName}</div>
                          </td>
                          <td className="py-3.5 font-bold font-mono text-zinc-100">
                            Rp {txn.amount.toLocaleString('id-ID')}
                          </td>
                          <td className="py-3.5 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold border ${getStatusColor(txn.status)}`}>
                              {txn.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right">
                            <span className="text-[10px] font-bold text-brand-cyan group-hover:underline flex items-center justify-end gap-1">
                              Track <ArrowUpRight className="w-3 h-3" />
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-16 text-center text-zinc-600">
                  Belum ada riwayat pembelian atau joki pada akun Anda.
                </div>
              )}
            </div>
          )}

          {/* TAB 2: VOUCHER CLAIM PANEL */}
          {activeSubTab === 'voucher' && (
            <div className="space-y-6">
              <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wide">
                KLAIM KUPON & VOUCHER GAMER
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Coupon 1 */}
                <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-12 h-12 bg-brand-orange/10 rounded-bl-3xl flex items-center justify-center text-brand-orange font-bold text-xs">
                    10%
                  </div>
                  <h4 className="font-bold text-xs text-zinc-200">Kupon Selamat Datang (Diskon 10%)</h4>
                  <p className="text-[10px] text-zinc-500 mt-1">Gunakan untuk diskon 10% di seluruh pembelian Diamond game.</p>
                  <div className="mt-4 flex items-center justify-between bg-zinc-950 px-3 py-2 rounded-xl border border-zinc-800">
                    <span className="font-mono text-xs font-black text-brand-orange tracking-wider">REYMO10</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText('REYMO10');
                        alert('Kupon REYMO10 disalin ke papan klip!');
                      }}
                      className="text-[10px] font-bold text-brand-cyan hover:underline cursor-pointer"
                    >
                      Salin Kode
                    </button>
                  </div>
                </div>

                {/* Coupon 2 */}
                <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-12 h-12 bg-brand-purple/10 rounded-bl-3xl flex items-center justify-center text-brand-purple font-bold text-xs">
                    MAX
                  </div>
                  <h4 className="font-bold text-xs text-zinc-200">Potongan Rp 15.000 Khusus Weekend</h4>
                  <p className="text-[10px] text-zinc-500 mt-1">Berlaku untuk nominal belanja produk di atas Rp 50.000.</p>
                  <div className="mt-4 flex items-center justify-between bg-zinc-950 px-3 py-2 rounded-xl border border-zinc-800">
                    <span className="font-mono text-xs font-black text-brand-purple tracking-wider">DISKONGAMER</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText('DISKONGAMER');
                        alert('Kupon DISKONGAMER disalin ke papan klip!');
                      }}
                      className="text-[10px] font-bold text-brand-cyan hover:underline cursor-pointer"
                    >
                      Salin Kode
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: ACCOUNT SETTINGS */}
          {activeSubTab === 'settings' && (
            <div className="space-y-6">
              <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wide text-left">
                PENGATURAN AKUN REYMO STORE
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left text-xs text-zinc-300">
                <div className="space-y-1.5">
                  <label className="text-zinc-500 font-bold block uppercase tracking-wider">Username Profil</label>
                  <input
                    type="text"
                    defaultValue={username}
                    disabled
                    className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-xl opacity-60 text-zinc-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-500 font-bold block uppercase tracking-wider">Email Terdaftar</label>
                  <input
                    type="text"
                    defaultValue={`${username.toLowerCase()}@gamers.id`}
                    disabled
                    className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-xl opacity-60 text-zinc-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-500 font-bold block uppercase tracking-wider">Nomor HP WhatsApp</label>
                  <input
                    type="text"
                    placeholder="+62 8xx-xxxx-xxxx"
                    className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-xl text-zinc-100 focus:outline-none focus:border-brand-cyan"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-500 font-bold block uppercase tracking-wider">Metode Autentikasi</label>
                  <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl font-bold flex items-center justify-between px-4">
                    <span>2FA Aktif (Aman)</span>
                    <span>Google Authenticator</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end border-t border-zinc-900">
                <button
                  type="button"
                  onClick={() => alert('Profil berhasil disimpan!')}
                  className="px-5 py-2.5 bg-brand-cyan text-zinc-950 font-extrabold text-xs rounded-xl uppercase tracking-wider hover:scale-105 transition-transform cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
