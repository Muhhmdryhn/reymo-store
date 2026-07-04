import React, { useState, useEffect } from 'react';
import { JOKI_RANKS_MLBB, JOKI_RANKS_VALORANT, JOKI_EXTRA_SERVICES } from '../data';
import { JokiRank, JokiExtraService, Transaction } from '../types';
import { ShieldAlert, CreditCard, Sparkles, User, Key, HelpCircle, Check, ChevronRight, Clock, Eye, EyeOff } from 'lucide-react';

interface JokiPageProps {
  onNewTransaction: (txn: Transaction) => void;
  setActiveTab: (tab: string) => void;
}

export default function JokiPage({ onNewTransaction, setActiveTab }: JokiPageProps) {
  const [selectedGame, setSelectedGame] = useState<'mlbb' | 'valorant'>('mlbb');
  
  // Ranks
  const ranks = selectedGame === 'mlbb' ? JOKI_RANKS_MLBB : JOKI_RANKS_VALORANT;
  const [startRank, setStartRank] = useState<JokiRank>(ranks[0]);
  const [targetRank, setTargetRank] = useState<JokiRank>(ranks[2]);

  // Credentials
  const [loginMethod, setLoginMethod] = useState('Moonton ID');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Extras
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [scheduleTime, setScheduleTime] = useState('19:00');

  // Sync state if selectedGame changes
  useEffect(() => {
    const currentRanks = selectedGame === 'mlbb' ? JOKI_RANKS_MLBB : JOKI_RANKS_VALORANT;
    setStartRank(currentRanks[0]);
    setTargetRank(currentRanks[2]);
    setLoginMethod(selectedGame === 'mlbb' ? 'Moonton ID' : 'Riot Games Account');
  }, [selectedGame]);

  // Pricing engine
  const calculateBasePrice = () => {
    const startIdx = ranks.findIndex(r => r.id === startRank.id);
    const targetIdx = ranks.findIndex(r => r.id === targetRank.id);

    if (startIdx >= targetIdx) {
      return 0;
    }

    // Assign mock pricing per level
    let cost = 0;
    if (selectedGame === 'mlbb') {
      // Pricing per tier
      const tierPrices = [45000, 60000, 80000, 120000, 150000, 220000, 350000];
      for (let i = startIdx; i < targetIdx; i++) {
        cost += tierPrices[i] || 50000;
      }
    } else {
      // Valorant pricing per tier
      const tierPrices = [60000, 85000, 110000, 150000, 220000, 320000, 480000];
      for (let i = startIdx; i < targetIdx; i++) {
        cost += tierPrices[i] || 80000;
      }
    }
    return cost;
  };

  const getExtrasPrice = (base: number) => {
    let extraFlat = 0;
    let extraPercentage = 0;

    selectedExtras.forEach(id => {
      const s = JOKI_EXTRA_SERVICES.find(srv => srv.id === id);
      if (s) {
        extraFlat += s.priceFlat;
        extraPercentage += s.pricePercentage;
      }
    });

    return extraFlat + Math.round((base * extraPercentage) / 100);
  };

  const getSubtotal = () => {
    return calculateBasePrice();
  };

  const getGrandTotal = () => {
    const base = getSubtotal();
    const extras = getExtrasPrice(base);
    return base > 0 ? base + extras : 0;
  };

  const handleToggleExtra = (id: string) => {
    setSelectedExtras(prev =>
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const baseCost = getSubtotal();
    if (baseCost <= 0) {
      alert('Target Rank harus lebih tinggi dari Rank Saat Ini!');
      return;
    }
    if (!email.trim() || !password.trim()) {
      alert('Silakan lengkapi Email dan Password Akun Game Anda demi keamanan pengerjaan!');
      return;
    }

    // Generate Invoice Number
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const invoiceNo = `RYM-JK-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${randomSuffix}`;

    const gameLabel = selectedGame === 'mlbb' ? 'Mobile Legends: Bang Bang' : 'Valorant';
    const productLabel = `Jasa Joki: ${startRank.name} ➔ ${targetRank.name}`;

    // Create Transaction
    const newTxn: Transaction = {
      id: `txn_jk_${Date.now()}`,
      invoiceNo,
      gameName: gameLabel,
      productName: productLabel,
      targetId: `${loginMethod}: ${email}`,
      amount: getGrandTotal(),
      paymentMethod: 'QRIS Instan (Reymo Joki Gateway)',
      date: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }) + ' WIB',
      status: 'Menunggu Pembayaran',
      steps: [
        {
          title: 'Menunggu Pembayaran',
          description: `Silakan transfer senilai Rp ${getGrandTotal().toLocaleString('id-ID')} ke QRIS Reymo Joki.`,
          time: new Date().toLocaleTimeString('id-ID'),
          status: 'current'
        },
        {
          title: 'Pembayaran Diterima',
          description: 'Sistem joki mengonfirmasi pembayaran Anda berhasil.',
          status: 'pending'
        },
        {
          title: 'Sedang Diproses Joki',
          description: `Akun dialokasikan ke Pro Player Reymo (Jadwal start pengerjaan pukul ${scheduleTime} WIB)`,
          status: 'pending'
        },
        {
          title: 'Selesai',
          description: `Bintang/Rank target ${targetRank.name} tercapai! Silakan ganti password demi keamanan.`,
          status: 'pending'
        }
      ]
    };

    onNewTransaction(newTxn);
    setActiveTab('dashboard');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 text-left">
      
      {/* Tab Game Selection Horizontal Bar */}
      <div className="flex flex-col space-y-2 pb-6 border-b border-zinc-900 mb-8">
        <h2 className="font-display font-black text-2xl text-zinc-100 uppercase tracking-widest flex items-center gap-2">
          ⚡ JASA JOKI RANK ESPORTS
        </h2>
        <p className="text-zinc-500 text-xs">Pilih game yang ingin Anda joki oleh skuad Pro-Player berlisensi kami.</p>

        <div className="flex gap-3 pt-3">
          <button
            onClick={() => setSelectedGame('mlbb')}
            className={`flex items-center gap-3 px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-xs border transition-all duration-300 ${
              selectedGame === 'mlbb'
                ? 'bg-brand-cyan/20 text-brand-cyan border-brand-cyan/40 glow-cyan'
                : 'bg-zinc-950 border-zinc-900 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Mobile Legends: BB</span>
          </button>

          <button
            onClick={() => setSelectedGame('valorant')}
            className={`flex items-center gap-3 px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-xs border transition-all duration-300 ${
              selectedGame === 'valorant'
                ? 'bg-brand-orange/20 text-brand-orange border-brand-orange/40 glow-orange'
                : 'bg-zinc-950 border-zinc-900 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Valorant FPS</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Customizer Form (8 Columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* STEP 1: PILIH TINGKAT RANK */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-cyan" />
            
            <div className="flex items-center gap-3 mb-6">
              <span className="w-7 h-7 bg-brand-cyan text-zinc-950 font-black text-xs rounded-lg flex items-center justify-center">
                1
              </span>
              <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wider">
                PILIH TINGKAT RANK (STAGING)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              
              {/* Dropdown Rank Saat Ini */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Rank Saat Ini</label>
                <div className="flex gap-3 items-center p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <div className="w-12 h-12 rounded-lg bg-zinc-950 overflow-hidden flex items-center justify-center font-bold text-brand-cyan border border-zinc-800 flex-shrink-0">
                    {startRank.image ? (
                      <img src={startRank.image} alt={startRank.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      '🏆'
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <select
                      value={startRank.id}
                      onChange={(e) => {
                        const r = ranks.find(rank => rank.id === e.target.value);
                        if (r) setStartRank(r);
                      }}
                      className="w-full bg-transparent text-zinc-100 font-bold text-xs focus:outline-none"
                    >
                      {ranks.map((rank) => (
                        <option key={rank.id} value={rank.id} className="bg-zinc-950 text-zinc-200">
                          {rank.name}
                        </option>
                      ))}
                    </select>
                    <span className="text-[10px] text-zinc-500 block mt-0.5">Mulai joki dari tier ini</span>
                  </div>
                </div>
              </div>

              {/* Dropdown Target Rank */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Target Rank</label>
                <div className="flex gap-3 items-center p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <div className="w-12 h-12 rounded-lg bg-zinc-950 overflow-hidden flex items-center justify-center font-bold text-brand-orange border border-zinc-800 flex-shrink-0">
                    {targetRank.image ? (
                      <img src={targetRank.image} alt={targetRank.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      '🔥'
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <select
                      value={targetRank.id}
                      onChange={(e) => {
                        const r = ranks.find(rank => rank.id === e.target.value);
                        if (r) setTargetRank(r);
                      }}
                      className="w-full bg-transparent text-zinc-100 font-bold text-xs focus:outline-none"
                    >
                      {ranks.map((rank) => (
                        <option key={rank.id} value={rank.id} className="bg-zinc-950 text-zinc-200">
                          {rank.name}
                        </option>
                      ))}
                    </select>
                    <span className="text-[10px] text-zinc-500 block mt-0.5">Hingga mencapai tier ini</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Validation warning if start rank >= target rank */}
            {ranks.findIndex(r => r.id === startRank.id) >= ranks.findIndex(r => r.id === targetRank.id) && (
              <div className="mt-4 p-3 bg-red-950/30 border border-red-900/60 text-red-400 rounded-xl text-xs font-bold flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                <span>Peringatan: Target Rank harus lebih tinggi dari Rank Saat Ini untuk menghitung harga!</span>
              </div>
            )}
          </div>

          {/* STEP 2: KREDENSIAL AKUN */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-cyan" />

            <div className="flex items-center gap-3 mb-6">
              <span className="w-7 h-7 bg-brand-cyan text-zinc-950 font-black text-xs rounded-lg flex items-center justify-center">
                2
              </span>
              <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wider">
                KREDENSIAL AKUN AMAN
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Login Method */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Metode Login</label>
                <select
                  value={loginMethod}
                  onChange={(e) => setLoginMethod(e.target.value)}
                  className="w-full bg-zinc-900 text-zinc-100 text-xs px-4 py-3 rounded-xl border border-zinc-800 focus:border-brand-cyan/70 focus:outline-none transition-all duration-300"
                >
                  {selectedGame === 'mlbb' ? (
                    <>
                      <option value="Moonton ID">Moonton ID</option>
                      <option value="TikTok Login">TikTok Login</option>
                      <option value="Facebook Login">Facebook Login</option>
                      <option value="VK Login">VK Account</option>
                    </>
                  ) : (
                    <>
                      <option value="Riot Games Account">Riot Games ID</option>
                      <option value="Google Account">Google Login</option>
                    </>
                  )}
                </select>
              </div>

              {/* Email / Username */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Email / No HP / ID</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Contoh: reymo@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-900 text-zinc-100 placeholder-zinc-600 text-xs pl-10 pr-4 py-3 rounded-xl border border-zinc-800 focus:border-brand-cyan/70 focus:outline-none transition-all duration-300"
                  />
                  <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-zinc-500" />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password Anda"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-900 text-zinc-100 placeholder-zinc-600 text-xs pl-10 pr-10 py-3 rounded-xl border border-zinc-800 focus:border-brand-cyan/70 focus:outline-none transition-all duration-300"
                  />
                  <Key className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-zinc-500" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-zinc-500 hover:text-zinc-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>

            </div>

            <div className="mt-4 p-3 bg-zinc-900/60 border border-zinc-800/80 rounded-xl text-[10px] text-zinc-500 flex items-start gap-2">
              <ShieldAlert className="w-4.5 h-4.5 text-brand-orange flex-shrink-0 mt-0.5" />
              <span>
                Jaminan Keamanan Reymo Store: Kami menerapkan enkripsi ganda untuk data kredensial Anda. 
                Data akan langsung terhapus dari sistem setelah status pengerjaan joki diumumkan selesai. 
                Kami menyarankan Anda menggunakan password sementara & mengubah kembali sandi setelah proses tuntas.
              </span>
            </div>
          </div>

          {/* STEP 3: OPSI TAMBAHAN (ADDONS) */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-cyan" />

            <div className="flex items-center gap-3 mb-6">
              <span className="w-7 h-7 bg-brand-cyan text-zinc-950 font-black text-xs rounded-lg flex items-center justify-center">
                3
              </span>
              <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wider">
                OPSI LAYANAN TAMBAHAN (ADD-ONS)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {JOKI_EXTRA_SERVICES.map((srv) => {
                const checked = selectedExtras.includes(srv.id);
                return (
                  <div
                    key={srv.id}
                    onClick={() => handleToggleExtra(srv.id)}
                    className={`cursor-pointer p-4 rounded-xl border transition-all duration-300 flex justify-between items-start ${
                      checked
                        ? 'border-brand-cyan bg-brand-cyan/5 shadow-[0_0_15px_rgba(0,240,255,0.05)]'
                        : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900/40'
                    }`}
                  >
                    <div className="text-left space-y-1 flex-1 pr-3">
                      <div className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                        <span className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                          checked ? 'bg-brand-cyan border-brand-cyan text-zinc-950' : 'border-zinc-700 bg-zinc-950'
                        }`}>
                          {checked && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <span>{srv.name}</span>
                      </div>
                      <p className="text-[10px] text-zinc-500 leading-relaxed pr-2">{srv.description}</p>
                    </div>

                    <div className="text-right text-xs font-extrabold text-brand-cyan flex-shrink-0">
                      {srv.priceFlat > 0 ? `+Rp ${srv.priceFlat.toLocaleString('id-ID')}` : `+${srv.pricePercentage}%`}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 4: CATATAN & JADWAL */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-cyan" />

            <div className="flex items-center gap-3 mb-6">
              <span className="w-7 h-7 bg-brand-cyan text-zinc-950 font-black text-xs rounded-lg flex items-center justify-center">
                4
              </span>
              <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wider">
                CATATAN & JADWAL PENGERJAAN
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
              
              {/* Special instructions */}
              <div className="sm:col-span-8 space-y-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Catatan Khusus Joki</label>
                <textarea
                  placeholder="Contoh: Tolong prioritaskan hero Marksman (Claude / Beatrix) saja, atau tolong jangan login akun pada jam makan siang..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full bg-zinc-900 text-zinc-100 placeholder-zinc-600 text-xs px-4 py-3 rounded-xl border border-zinc-800 focus:border-brand-cyan/70 focus:outline-none transition-all duration-300 resize-none"
                />
              </div>

              {/* Schedule time picker */}
              <div className="sm:col-span-4 space-y-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Jam Mulai Push</label>
                <div className="relative">
                  <input
                    type="time"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    className="w-full bg-zinc-900 text-zinc-100 text-xs px-4 py-3 rounded-xl border border-zinc-800 focus:border-brand-cyan/70 focus:outline-none transition-all duration-300"
                  />
                  <Clock className="absolute right-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
                </div>
                <span className="text-[9px] text-zinc-500 block leading-tight">Admin mengalokasikan slot joki di jam ini</span>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: STICKY CALCULATION SIDEBAR */}
        <div className="lg:col-span-4">
          <div className="sticky top-20 bg-zinc-950 border border-zinc-900 rounded-2xl p-5 space-y-5 glow-cyan">
            
            <div className="flex items-center gap-2 pb-4 border-b border-zinc-900">
              <Sparkles className="w-5 h-5 text-brand-cyan" />
              <h3 className="font-display font-black text-base text-zinc-100 uppercase tracking-widest">
                RINGKASAN JOKI
              </h3>
            </div>

            {/* Customizer output */}
            <div className="space-y-4">
              
              {/* Route Visualizer */}
              <div className="p-4 bg-zinc-900/60 rounded-xl border border-zinc-800/80 text-center flex items-center justify-between gap-4">
                <div className="text-left flex-1">
                  <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black">DARI RANK</span>
                  <div className="text-sm font-bold text-zinc-200 mt-1">{startRank.name}</div>
                </div>

                <ChevronRight className="w-5 h-5 text-brand-cyan" />

                <div className="text-right flex-1">
                  <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black">KE TARGET</span>
                  <div className="text-sm font-bold text-brand-orange mt-1">{targetRank.name}</div>
                </div>
              </div>

              {/* Extras list summary */}
              {selectedExtras.length > 0 && (
                <div className="space-y-1.5 text-xs">
                  <span className="text-zinc-500 font-bold uppercase block text-left">LAYANAN EKSTRA AKTIF:</span>
                  <div className="space-y-1">
                    {selectedExtras.map(id => {
                      const s = JOKI_EXTRA_SERVICES.find(x => x.id === id);
                      return (
                        <div key={id} className="flex justify-between font-bold text-[11px] text-zinc-300">
                          <span>• {s?.name}</span>
                          <span className="text-brand-cyan">
                            {s && s.priceFlat > 0 ? `+Rp ${s.priceFlat.toLocaleString('id-ID')}` : `+${s?.pricePercentage}%`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Calculations breakdown */}
              <div className="space-y-2 border-t border-zinc-900 pt-3 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Biaya Push Rank</span>
                  <span className="font-bold">Rp {getSubtotal().toLocaleString('id-ID')}</span>
                </div>

                {selectedExtras.length > 0 && (
                  <div className="flex justify-between text-zinc-400">
                    <span>Biaya Tambahan (Addons)</span>
                    <span className="font-bold">Rp {getExtrasPrice(getSubtotal()).toLocaleString('id-ID')}</span>
                  </div>
                )}

                <div className="flex justify-between items-baseline pt-3 border-t border-zinc-900/80">
                  <span className="text-sm font-bold text-zinc-100 uppercase">Estimasi Total</span>
                  <span className="text-xl font-extrabold text-brand-cyan">
                    {getSubtotal() > 0 ? `Rp ${getGrandTotal().toLocaleString('id-ID')}` : 'Rp 0'}
                  </span>
                </div>
              </div>

              {/* Order checkout CTA button */}
              <button
                onClick={handleOrderSubmit}
                disabled={getSubtotal() <= 0}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-brand-cyan to-blue-500 hover:from-brand-cyan hover:to-blue-400 disabled:from-zinc-900 disabled:to-zinc-900 text-zinc-950 font-black text-sm uppercase tracking-wider rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] disabled:hover:shadow-none disabled:opacity-50 cursor-pointer"
              >
                <CreditCard className="w-4.5 h-4.5" />
                <span>Pesan Jasa Joki</span>
              </button>

              <div className="text-[10px] text-zinc-500 leading-normal text-center">
                *Proses pengerjaan tercepat dimulai 15 menit setelah pembayaran dikonfirmasi sistem kami.
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
