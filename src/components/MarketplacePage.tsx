import React, { useState, useEffect } from 'react';
import { ACCOUNT_ITEMS } from '../data';
import { AccountItem, Transaction } from '../types';
import { ShieldCheck, Filter, Sliders, Gamepad2, Search, Tag, X, User, ShieldAlert, BadgeInfo } from 'lucide-react';

interface MarketplacePageProps {
  onNewTransaction: (txn: Transaction) => void;
  setActiveTab: (tab: string) => void;
}

export default function MarketplacePage({ onNewTransaction, setActiveTab }: MarketplacePageProps) {
  const [selectedGame, setSelectedGame] = useState('Semua');
  const [maxPrice, setMaxPrice] = useState(2500000);
  const [selectedServer, setSelectedServer] = useState('Semua');
  const [selectedRankFilter, setSelectedRankFilter] = useState('Semua');

  // Modal active account
  const [activeDetailAccount, setActiveDetailAccount] = useState<AccountItem | null>(null);

  // Search input
  const [searchQuery, setSearchQuery] = useState('');

  // Filtered accounts computed
  const filteredAccounts = ACCOUNT_ITEMS.filter((acc) => {
    const matchGame = selectedGame === 'Semua' || acc.gameName.includes(selectedGame);
    const matchPrice = acc.price <= maxPrice;
    const matchServer = selectedServer === 'Semua' || acc.server.toLowerCase().includes(selectedServer.toLowerCase());
    const matchRank = selectedRankFilter === 'Semua' || acc.rank.toLowerCase().includes(selectedRankFilter.toLowerCase());
    const matchSearch = searchQuery === '' || 
      acc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      acc.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchGame && matchPrice && matchServer && matchRank && matchSearch;
  });

  const handleCheckoutAccount = (acc: AccountItem) => {
    // Generate Invoice
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const invoiceNo = `RYM-MK-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${randomSuffix}`;

    // Create transaction
    const newTxn: Transaction = {
      id: `txn_acc_${Date.now()}`,
      invoiceNo,
      gameName: acc.gameName,
      productName: `Akun: ${acc.title.slice(0, 30)}...`,
      targetId: `Pembelian Akun: ${acc.id}`,
      amount: acc.price,
      paymentMethod: 'Rekening Bersama Reymo (QRIS/E-Wallet)',
      date: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }) + ' WIB',
      status: 'Menunggu Pembayaran',
      steps: [
        {
          title: 'Menunggu Pembayaran',
          description: `Silakan transfer senilai Rp ${acc.price.toLocaleString('id-ID')} ke Rekber Reymo Store.`,
          time: new Date().toLocaleTimeString('id-ID'),
          status: 'current'
        },
        {
          title: 'Pembayaran Rekber Diterima',
          description: 'Sistem menahan dana pembeli dengan aman dan mengirim notifikasi serah-terima.',
          status: 'pending'
        },
        {
          title: 'Serah Terima Akun',
          description: 'Tim Admin Reymo melakukan pengecekan data akun dan mengubah email kepemilikan.',
          status: 'pending'
        },
        {
          title: 'Selesai & Dana Cair',
          description: 'Data akun berhasil dipindahkan ke pembeli. Dana dicairkan ke penjual!',
          status: 'pending'
        }
      ]
    };

    onNewTransaction(newTxn);
    setActiveDetailAccount(null);
    setActiveTab('dashboard');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 text-left">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-zinc-900 mb-8">
        <div className="text-left">
          <h2 className="font-display font-black text-2xl text-zinc-100 uppercase tracking-widest flex items-center gap-2">
            🛡️ REYMO SECURE MARKETPLACE
          </h2>
          <p className="text-zinc-500 text-xs">Jual beli akun game aman 100% menggunakan sistem Rekening Bersama (Rekber) terverifikasi.</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:max-w-xs">
          <input
            type="text"
            placeholder="Cari spesifikasi skin atau akun..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950 text-xs text-zinc-100 placeholder-zinc-600 pl-9 pr-4 py-2.5 rounded-xl border border-zinc-900 focus:border-brand-purple focus:outline-none transition-all duration-300"
          />
          <Search className="absolute left-3 top-3 w-4.5 h-4.5 text-zinc-600" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: SIDEBAR FILTERS (3 Columns) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 space-y-6 sticky top-20">
            
            <div className="flex items-center gap-2 pb-3 border-b border-zinc-900 text-zinc-200">
              <Sliders className="w-4 h-4 text-brand-purple" />
              <h3 className="font-display font-extrabold text-sm uppercase tracking-wider">FILTRASI AKUN</h3>
            </div>

            {/* Filter Game Title */}
            <div className="space-y-2 text-xs text-left">
              <label className="font-bold text-zinc-500 uppercase tracking-wider block">Judul Game</label>
              <select
                value={selectedGame}
                onChange={(e) => setSelectedGame(e.target.value)}
                className="w-full bg-zinc-900 text-zinc-300 font-bold px-3 py-2.5 rounded-xl border border-zinc-850 focus:border-brand-purple focus:outline-none"
              >
                <option value="Semua">Semua Game</option>
                <option value="Mobile Legends">Mobile Legends</option>
                <option value="Valorant">Valorant</option>
                <option value="Honor of Kings">Honor of Kings</option>
              </select>
            </div>

            {/* Filter Price Range Slider */}
            <div className="space-y-2 text-xs text-left">
              <div className="flex justify-between font-bold">
                <span className="text-zinc-500 uppercase tracking-wider">Maksimal Harga</span>
                <span className="text-brand-purple">Rp {maxPrice.toLocaleString('id-ID')}</span>
              </div>
              <input
                type="range"
                min="100000"
                max="3000000"
                step="50000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-brand-purple h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-zinc-600 font-extrabold">
                <span>Rp 100rb</span>
                <span>Rp 3jt+</span>
              </div>
            </div>

            {/* Filter Server */}
            <div className="space-y-2 text-xs text-left">
              <label className="font-bold text-zinc-500 uppercase tracking-wider block">Pilihan Server</label>
              <select
                value={selectedServer}
                onChange={(e) => setSelectedServer(e.target.value)}
                className="w-full bg-zinc-900 text-zinc-300 font-bold px-3 py-2.5 rounded-xl border border-zinc-850 focus:border-brand-purple focus:outline-none"
              >
                <option value="Semua">Semua Region</option>
                <option value="Indonesia">Indonesia Server</option>
                <option value="Asia">Asia / Pacific</option>
              </select>
            </div>

            {/* Filter Rank Tier */}
            <div className="space-y-2 text-xs text-left">
              <label className="font-bold text-zinc-500 uppercase tracking-wider block">Minimal Rank Tier</label>
              <select
                value={selectedRankFilter}
                onChange={(e) => setSelectedRankFilter(e.target.value)}
                className="w-full bg-zinc-900 text-zinc-300 font-bold px-3 py-2.5 rounded-xl border border-zinc-850 focus:border-brand-purple focus:outline-none"
              >
                <option value="Semua">Semua Tier</option>
                <option value="Mythic">Mythic / GM</option>
                <option value="Glory">Mythical Glory</option>
                <option value="Ascendant">Ascendant</option>
              </select>
            </div>

            {/* Safety badge */}
            <div className="p-3 bg-brand-purple/5 border border-brand-purple/20 rounded-xl flex gap-2 items-start">
              <ShieldCheck className="w-5 h-5 text-brand-purple flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-[11px] text-zinc-200">Anti-Hackback Safe</h4>
                <p className="text-[10px] text-zinc-500 leading-relaxed">Dana aman di rekber Reymo s.d pembeli mengonfirmasi penuh data akun.</p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: ACCOUNT GRID CARDS (9 Columns) */}
        <div className="lg:col-span-9">
          {filteredAccounts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredAccounts.map((acc) => (
                <div
                  key={acc.id}
                  className="group bg-zinc-950/80 hover:bg-brand-card-hover border border-zinc-900 hover:border-brand-purple/40 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between"
                >
                  
                  {/* Account Snapshot Thumbnail */}
                  <div className="relative aspect-16/10 overflow-hidden bg-zinc-900">
                    <img
                      src={acc.image}
                      alt={acc.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-100"
                    />
                    
                    {/* Floating badge details */}
                    <div className="absolute top-2.5 left-2.5 z-10 flex flex-wrap gap-1">
                      <span className="px-2 py-0.5 bg-brand-purple text-white font-black text-[9px] rounded-md uppercase tracking-wider">
                        {acc.badge}
                      </span>
                      <span className="px-2 py-0.5 bg-zinc-950/90 border border-zinc-800 text-zinc-300 font-bold text-[9px] rounded-md uppercase tracking-wider">
                        {acc.rank}
                      </span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-4 text-left space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-black block">
                        {acc.gameName}
                      </span>
                      <h4 className="font-bold text-xs text-zinc-100 line-clamp-2 leading-snug group-hover:text-brand-purple transition-colors">
                        {acc.title}
                      </h4>

                      {/* Micro Specs Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="text-[9px] font-semibold text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                          🎯 {acc.skinCount} Skins
                        </span>
                        <span className="text-[9px] font-semibold text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                          🛡️ {acc.heroCount} Heroes
                        </span>
                        <span className="text-[9px] font-semibold text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                          🌐 {acc.server.split(' ')[0]}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-zinc-900 flex justify-between items-end">
                      <div>
                        <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black block">Harga</span>
                        <span className="text-sm font-extrabold text-brand-purple">
                          Rp {acc.price.toLocaleString('id-ID')}
                        </span>
                      </div>

                      <button
                        onClick={() => setActiveDetailAccount(acc)}
                        className="px-3.5 py-1.5 bg-zinc-900 hover:bg-brand-purple hover:text-white text-zinc-300 font-bold text-xs rounded-lg border border-zinc-800 hover:border-transparent transition-all duration-300 cursor-pointer"
                      >
                        Lihat Detail
                      </button>
                    </div>

                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="bg-zinc-950 border border-zinc-900 rounded-2xl py-16 text-center space-y-4">
              <p className="text-zinc-500 text-sm">Tidak ada akun game yang cocok dengan kriteria filter Anda.</p>
              <button
                onClick={() => {
                  setSelectedGame('Semua');
                  setMaxPrice(2500000);
                  setSelectedServer('Semua');
                  setSelectedRankFilter('Semua');
                  setSearchQuery('');
                }}
                className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-xs text-brand-purple font-extrabold border border-zinc-800 rounded-lg transition-colors"
              >
                Reset Semua Filter
              </button>
            </div>
          )}
        </div>

      </div>

      {/* DETAILED SPECIFICATION MODAL OVERLAY */}
      {activeDetailAccount && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-zinc-950 border border-zinc-900 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col justify-between">
            
            {/* Header with Close */}
            <div className="p-5 border-b border-zinc-900 flex justify-between items-center bg-zinc-950 text-left">
              <div>
                <span className="text-[9px] text-brand-purple font-black uppercase tracking-widest">SPECIFICATION PREVIEW</span>
                <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wide truncate max-w-lg mt-0.5">
                  {activeDetailAccount.title}
                </h3>
              </div>

              <button
                onClick={() => setActiveDetailAccount(null)}
                className="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 rounded-xl border border-zinc-850 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable specs layout */}
            <div className="p-6 overflow-y-auto space-y-6 text-left flex-1">
              
              {/* Cover Art and stats summary */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                <div className="md:col-span-5 h-44 rounded-xl overflow-hidden border border-zinc-900">
                  <img src={activeDetailAccount.image} alt="" className="w-full h-full object-cover" />
                </div>

                <div className="md:col-span-7 space-y-3.5">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-850 text-center">
                      <span className="text-[8px] text-zinc-500 block uppercase font-bold">TOTAL SKIN</span>
                      <span className="text-sm font-extrabold text-zinc-100">{activeDetailAccount.skinCount} +</span>
                    </div>
                    <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-850 text-center">
                      <span className="text-[8px] text-zinc-500 block uppercase font-bold">TOTAL HERO</span>
                      <span className="text-sm font-extrabold text-zinc-100">{activeDetailAccount.heroCount}</span>
                    </div>
                    <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-850 text-center">
                      <span className="text-[8px] text-zinc-500 block uppercase font-bold">REGIONAL</span>
                      <span className="text-xs font-extrabold text-zinc-100 truncate block">{activeDetailAccount.server.split(' ')[0]}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-500 font-bold">Game</span>
                      <span className="text-zinc-200 font-semibold">{activeDetailAccount.gameName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500 font-bold">Rank Tier</span>
                      <span className="text-zinc-200 font-semibold">{activeDetailAccount.rank}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500 font-bold">Seller</span>
                      <span className="text-brand-purple font-semibold flex items-center gap-1">
                        🏆 {activeDetailAccount.sellerName} ({activeDetailAccount.badge})
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Highlights section */}
              <div className="space-y-2">
                <h4 className="font-display font-extrabold text-xs text-zinc-300 uppercase tracking-wider">Highlight Akun</h4>
                <div className="flex flex-wrap gap-2">
                  {activeDetailAccount.highlights.map((high, idx) => (
                    <span key={idx} className="text-xs font-bold text-brand-purple bg-brand-purple/5 border border-brand-purple/20 px-3 py-1 rounded-full">
                      ✨ {high}
                    </span>
                  ))}
                </div>
              </div>

              {/* Detailed description */}
              <div className="p-4 bg-zinc-900/60 border border-zinc-850 rounded-2xl space-y-2 text-xs">
                <h4 className="font-bold text-zinc-200 uppercase tracking-wider flex items-center gap-2">
                  <BadgeInfo className="w-4 h-4 text-brand-purple" /> Deskripsi Spesifikasi
                </h4>
                <p className="text-zinc-400 leading-relaxed">{activeDetailAccount.description}</p>
              </div>

              {/* Secure transactional disclaimer */}
              <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl flex gap-3 items-start text-xs">
                <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-zinc-200">Garansi Rekber Reymo Store</h5>
                  <p className="text-zinc-400 leading-relaxed">
                    Dana Anda diproteksi sistem penahanan aman Reymo. Penjual tidak dapat menarik uang sebelum Admin Rekber kami tuntas memeriksa keaslian data akun, melakukan pergantian nomor HP/Email utama, dan diserahterimakan sepenuhnya kepada Anda.
                  </p>
                </div>
              </div>

            </div>

            {/* Sticky dialog footer details */}
            <div className="p-5 border-t border-zinc-900 bg-zinc-950 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-zinc-500 block uppercase font-bold">Harga Bersih</span>
                <span className="text-xl font-extrabold text-brand-purple">
                  Rp {activeDetailAccount.price.toLocaleString('id-ID')}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setActiveDetailAccount(null)}
                  className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-400 hover:text-zinc-100 font-bold rounded-xl border border-zinc-850 transition-colors uppercase tracking-wider"
                >
                  Kembali
                </button>
                <button
                  onClick={() => handleCheckoutAccount(activeDetailAccount)}
                  className="px-6 py-2.5 bg-gradient-to-r from-brand-purple to-pink-600 hover:from-brand-purple hover:to-pink-500 text-white font-black text-xs rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(157,0,255,0.4)] hover:scale-[1.02] uppercase tracking-wider cursor-pointer"
                >
                  Beli Akun Sekarang
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
