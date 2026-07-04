import React, { useState, useEffect } from 'react';
import { Game, ProductPack, PaymentChannel, Transaction } from '../types';
import { GAMES, PRODUCT_PACKS, PAYMENT_CHANNELS } from '../data';
import { HelpCircle, ChevronDown, ChevronUp, Ticket, ShoppingCart, User, Gamepad2, CreditCard, ShieldCheck } from 'lucide-react';

interface TopUpPageProps {
  selectedGame: Game | null;
  setSelectedGame: (game: Game | null) => void;
  onNewTransaction: (txn: Transaction) => void;
  setActiveTab: (tab: string) => void;
  preselectedPackId?: string | null;
}

export default function TopUpPage({
  selectedGame,
  setSelectedGame,
  onNewTransaction,
  setActiveTab,
  preselectedPackId
}: TopUpPageProps) {
  // Account Inputs
  const [userId, setUserId] = useState('');
  const [zoneId, setZoneId] = useState('');
  const [showIdHelp, setShowIdHelp] = useState(false);

  // Selections
  const [activeGame, setActiveGame] = useState<Game | null>(selectedGame);
  const [selectedPack, setSelectedPack] = useState<ProductPack | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentChannel | null>(null);

  // Accordion state for payments
  const [openGroup, setOpenGroup] = useState<'QRIS' | 'E-Wallet' | 'Virtual Account' | null>('QRIS');

  // Promo code
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Sync active game from props
  useEffect(() => {
    if (selectedGame) {
      setActiveGame(selectedGame);
      // Reset details when game changes
      setUserId('');
      setZoneId('');
      setSelectedPack(null);
      setSelectedPayment(null);
    }
  }, [selectedGame]);

  // Handle pre-selected package if redirected from Flash Sale
  useEffect(() => {
    if (activeGame && preselectedPackId) {
      const packs = PRODUCT_PACKS[activeGame.id] || [];
      const pack = packs.find(p => p.id === preselectedPackId);
      if (pack) {
        setSelectedPack(pack);
      }
    }
  }, [activeGame, preselectedPackId]);

  const handleGameSelect = (game: Game) => {
    setActiveGame(game);
    setSelectedGame(game);
    setUserId('');
    setZoneId('');
    setSelectedPack(null);
    setSelectedPayment(null);
    setAppliedPromo(null);
    setPromoCode('');
  };

  // Promo calculation
  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();

    if (!selectedPack) {
      setPromoError('Pilih nominal produk terlebih dahulu!');
      return;
    }

    if (code === 'REYMOLEBARAN' || code === 'REYMO10') {
      const discount = Math.round(selectedPack.price * 0.1); // 10% OFF
      setAppliedPromo({ code, discount });
      setPromoSuccess(`Kupon "${code}" berhasil! Diskon Rp ${discount.toLocaleString('id-ID')} diterapkan.`);
    } else if (code === 'DISKONGAMER') {
      const discount = 15000;
      if (selectedPack.price < 50000) {
        setPromoError('Minimal belanja Rp 50.000 untuk kupon ini.');
        return;
      }
      setAppliedPromo({ code, discount });
      setPromoSuccess(`Kupon "${code}" berhasil! Potongan Rp 15.000 diterapkan.`);
    } else {
      setPromoError('Kode promo tidak valid atau sudah kedaluwarsa!');
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode('');
    setPromoSuccess('');
  };

  // Pricing math
  const getSubtotal = () => {
    return selectedPack ? selectedPack.price : 0;
  };

  const getDiscount = () => {
    return appliedPromo ? appliedPromo.discount : 0;
  };

  const getPaymentFee = () => {
    return selectedPayment ? selectedPayment.fee : 0;
  };

  const getTotalPrice = () => {
    const sub = getSubtotal();
    const disc = getDiscount();
    const fee = getPaymentFee();
    return Math.max(0, sub - disc + fee);
  };

  // Checkout process simulation
  const handlePayNow = (e: React.FormEvent) => {
    e.preventDefault();

    if (!activeGame) return;
    if (!userId.trim()) {
      alert('Silakan masukkan User ID Anda terlebih dahulu!');
      return;
    }
    if (activeGame.fields.hasZone && !zoneId.trim()) {
      alert('Silakan masukkan Zone ID / Server Anda!');
      return;
    }
    if (!selectedPack) {
      alert('Silakan pilih salah satu Nominal Produk!');
      return;
    }
    if (!selectedPayment) {
      alert('Silakan pilih salah satu Metode Pembayaran!');
      return;
    }

    // Generate Invoice Number
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const invoiceNo = `RYM-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${randomSuffix}`;

    // Create Transaction
    const newTxn: Transaction = {
      id: `txn_${Date.now()}`,
      invoiceNo,
      gameName: activeGame.name,
      productName: selectedPack.name,
      targetId: userId,
      targetZone: zoneId || undefined,
      amount: getTotalPrice(),
      paymentMethod: selectedPayment.name,
      date: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }) + ' WIB',
      status: 'Menunggu Pembayaran',
      steps: [
        {
          title: 'Menunggu Pembayaran',
          description: `Silakan selesaikan pembayaran senilai Rp ${getTotalPrice().toLocaleString('id-ID')} melalui ${selectedPayment.name}.`,
          time: new Date().toLocaleTimeString('id-ID'),
          status: 'current'
        },
        {
          title: 'Pembayaran Diterima',
          description: 'Gateway pembayaran kami memverifikasi dana otomatis',
          status: 'pending'
        },
        {
          title: 'Pengiriman Diproses',
          description: `Diamonds/Tokens sedang disuntikkan ke ID ${userId} (${zoneId || 'Global'})`,
          status: 'pending'
        },
        {
          title: 'Selesai',
          description: `Transaksi tuntas! Selamat bermain, item game Anda telah terkirim.`,
          status: 'pending'
        }
      ]
    };

    onNewTransaction(newTxn);
    // Open transaction tab and preset searching invoice!
    setActiveTab('dashboard');
  };

  // Groups payment channels
  const qrisPayments = PAYMENT_CHANNELS.filter(p => p.group === 'QRIS');
  const ewalletPayments = PAYMENT_CHANNELS.filter(p => p.group === 'E-Wallet');
  const vaPayments = PAYMENT_CHANNELS.filter(p => p.group === 'Virtual Account');

  // If no game is chosen yet, let user pick a game
  if (!activeGame) {
    return (
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8 text-left">
        <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-8 text-center space-y-6 glow-cyan">
          <div className="w-16 h-16 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan mx-auto">
            <Gamepad2 className="w-8 h-8" />
          </div>
          <div>
            <h2 className="font-display font-black text-2xl text-zinc-100 uppercase tracking-widest">
              PILIH GAME UNTUK TOP-UP
            </h2>
            <p className="text-zinc-500 text-sm max-w-md mx-auto">
              Silakan pilih salah satu game populer di bawah ini untuk melihat ketersediaan paket Diamond dan kupon diskon.
            </p>
          </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-4">
                {GAMES.map((game) => (
                  <div
                    key={game.id}
                    onClick={() => handleGameSelect(game)}
                    className="cursor-pointer group p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl hover:border-brand-cyan/50 transition-all duration-300"
                  >
                    <div className="aspect-square rounded-lg overflow-hidden bg-zinc-950 mb-2">
                      <img
                        src={game.image}
                        alt={game.name}
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400';
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="text-xs font-bold text-zinc-200 group-hover:text-brand-cyan transition-colors line-clamp-1">{game.name}</div>
                  </div>
                ))}
              </div>
        </div>
      </div>
    );
  }

  const packs = PRODUCT_PACKS[activeGame.id] || [];

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 text-left">
      
      {/* Top Banner Game info switcher */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-5 bg-zinc-950 border border-zinc-900 rounded-2xl mb-8">
        <div className="flex items-center gap-4">
          <img
            src={activeGame.image}
            alt={activeGame.name}
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400';
            }}
            className="w-14 h-14 object-cover rounded-xl border border-zinc-800"
          />
          <div>
            <h2 className="font-display font-black text-2xl text-zinc-100 uppercase tracking-wider">{activeGame.name}</h2>
            <p className="text-xs text-zinc-500">Layanan Top Up Diamonds Otomatis • Developer: {activeGame.developer}</p>
          </div>
        </div>

        <button
          onClick={() => { setActiveGame(null); setSelectedGame(null); }}
          className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 font-extrabold rounded-lg border border-zinc-800 transition-colors uppercase tracking-wider"
        >
          Ganti Game Lain
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Transaction Form Steps (8 Columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* STEP 1: INPUT AKUN */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-cyan" />
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 bg-brand-cyan text-zinc-950 font-black text-xs rounded-lg flex items-center justify-center">
                  1
                </span>
                <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wider">
                  MASUKKAN DATA AKUN GAME
                </h3>
              </div>
              <button
                onClick={() => setShowIdHelp(!showIdHelp)}
                className="text-zinc-500 hover:text-brand-cyan transition-colors"
                title="Bantuan menemukan ID"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Account Inputs Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">User ID</label>
                <input
                  type="text"
                  placeholder={activeGame.fields.placeholderId}
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="w-full bg-zinc-900 text-zinc-100 placeholder-zinc-600 text-xs px-4 py-3 rounded-xl border border-zinc-800 focus:border-brand-cyan/70 focus:outline-none transition-all duration-300"
                />
              </div>

              {activeGame.fields.hasZone && (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    {activeGame.id === 'genshin' ? 'Pilih Server' : 'Zone ID'}
                  </label>
                  {activeGame.id === 'genshin' ? (
                    <select
                      value={zoneId}
                      onChange={(e) => setZoneId(e.target.value)}
                      className="w-full bg-zinc-900 text-zinc-100 text-xs px-4 py-3 rounded-xl border border-zinc-800 focus:border-brand-cyan/70 focus:outline-none transition-all duration-300"
                    >
                      <option value="">-- Pilih Server Genshin --</option>
                      <option value="Asia">Asia</option>
                      <option value="America">America</option>
                      <option value="Europe">Europe</option>
                      <option value="TW_HK_MO">TW/HK/MO</option>
                    </select>
                  ) : (
                    <input
                      type="text"
                      placeholder={activeGame.fields.placeholderZone || 'Zone ID'}
                      value={zoneId}
                      onChange={(e) => setZoneId(e.target.value)}
                      className="w-full bg-zinc-900 text-zinc-100 placeholder-zinc-600 text-xs px-4 py-3 rounded-xl border border-zinc-800 focus:border-brand-cyan/70 focus:outline-none transition-all duration-300"
                    />
                  )}
                </div>
              )}
            </div>

            {/* Help box */}
            {showIdHelp && (
              <div className="mt-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl text-[11px] text-zinc-400 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-200">
                {activeGame.fields.helpText}
              </div>
            )}
          </div>

          {/* STEP 2: PILIH NOMINAL */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-cyan" />

            <div className="flex items-center gap-3 mb-5">
              <span className="w-7 h-7 bg-brand-cyan text-zinc-950 font-black text-xs rounded-lg flex items-center justify-center">
                2
              </span>
              <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wider">
                PILIH NOMINAL PRODUK
              </h3>
            </div>

            {/* Nominal packs grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {packs.map((pack) => {
                const isSelected = selectedPack?.id === pack.id;
                return (
                  <div
                    key={pack.id}
                    onClick={() => {
                      setSelectedPack(pack);
                      setAppliedPromo(null); // Reset promo when pack changes to recalculate
                    }}
                    className={`cursor-pointer group relative p-4 bg-zinc-900 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
                      isSelected
                        ? 'border-brand-cyan bg-brand-cyan/5 shadow-[0_0_15px_rgba(0,240,255,0.1)]'
                        : 'border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/80'
                    }`}
                  >
                    {/* Discount badge */}
                    {pack.discountLabel && (
                      <span className="absolute -top-2.5 right-3 px-2 py-0.5 bg-brand-orange text-zinc-950 font-black text-[9px] rounded-md uppercase tracking-wider">
                        {pack.discountLabel}
                      </span>
                    )}

                    {/* Pack Visual / Logo icon */}
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800/80 flex items-center justify-center text-brand-cyan group-hover:scale-105 transition-transform">
                        <Gamepad2 className="w-5 h-5 text-brand-cyan" />
                      </div>
                      
                      {pack.isPopular && (
                        <span className="text-[8px] font-black tracking-widest px-1.5 py-0.5 bg-brand-cyan/10 text-brand-cyan rounded border border-brand-cyan/20">
                          POPULER
                        </span>
                      )}
                    </div>

                    <div className="text-left mt-4">
                      <h4 className="font-bold text-xs text-zinc-100 tracking-wide">{pack.name}</h4>
                      
                      <div className="flex items-baseline gap-1.5 mt-2">
                        <span className="text-sm font-extrabold text-brand-cyan">
                          Rp {pack.price.toLocaleString('id-ID')}
                        </span>
                        {pack.originalPrice && (
                          <span className="text-[10px] text-zinc-500 line-through">
                            Rp {pack.originalPrice.toLocaleString('id-ID')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 3: METODE PEMBAYARAN */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-cyan" />

            <div className="flex items-center gap-3 mb-5">
              <span className="w-7 h-7 bg-brand-cyan text-zinc-950 font-black text-xs rounded-lg flex items-center justify-center">
                3
              </span>
              <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-wider">
                PILIH METODE PEMBAYARAN
              </h3>
            </div>

            {/* Accordion Grouping Payments */}
            <div className="space-y-3">
              
              {/* GROUP 1: QRIS */}
              <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800">
                <button
                  onClick={() => setOpenGroup(openGroup === 'QRIS' ? null : 'QRIS')}
                  className="w-full flex items-center justify-between px-4 py-3 bg-zinc-950/40 text-sm font-bold text-zinc-200 text-left"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse" />
                    Instant QRIS (Gopay, OVO, Dana, ShopeePay)
                  </span>
                  {openGroup === 'QRIS' ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>

                {openGroup === 'QRIS' && (
                  <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-zinc-900/40 animate-in fade-in duration-200">
                    {qrisPayments.map((pay) => {
                      const isSelected = selectedPayment?.id === pay.id;
                      const finalCost = selectedPack ? selectedPack.price + pay.fee : 0;
                      return (
                        <div
                          key={pay.id}
                          onClick={() => setSelectedPayment(pay)}
                          className={`cursor-pointer p-3.5 rounded-xl border flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'border-brand-cyan bg-brand-cyan/5'
                              : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/40'
                          }`}
                        >
                          <div className="flex items-center gap-3 text-left">
                            <div className="w-10 h-7 bg-zinc-950 rounded flex items-center justify-center text-[10px] font-black text-brand-cyan border border-brand-cyan/20">
                              QRIS
                            </div>
                            <div>
                              <div className="text-xs font-bold text-zinc-200">{pay.name}</div>
                              <div className="text-[10px] text-zinc-500">Biaya: Rp {pay.fee}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-bold text-brand-cyan">
                              {selectedPack ? `Rp ${finalCost.toLocaleString('id-ID')}` : 'Pilih Nominal'}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* GROUP 2: E-WALLET */}
              <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800">
                <button
                  onClick={() => setOpenGroup(openGroup === 'E-Wallet' ? null : 'E-Wallet')}
                  className="w-full flex items-center justify-between px-4 py-3 bg-zinc-950/40 text-sm font-bold text-zinc-200 text-left"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-orange" />
                    E-Wallets Direct Checkout
                  </span>
                  {openGroup === 'E-Wallet' ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>

                {openGroup === 'E-Wallet' && (
                  <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-zinc-900/40 animate-in fade-in duration-200">
                    {ewalletPayments.map((pay) => {
                      const isSelected = selectedPayment?.id === pay.id;
                      const finalCost = selectedPack ? selectedPack.price + pay.fee : 0;
                      return (
                        <div
                          key={pay.id}
                          onClick={() => setSelectedPayment(pay)}
                          className={`cursor-pointer p-3.5 rounded-xl border flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'border-brand-cyan bg-brand-cyan/5'
                              : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/40'
                          }`}
                        >
                          <div className="flex items-center gap-3 text-left">
                            <div className="w-10 h-7 bg-zinc-950 rounded flex items-center justify-center text-[9px] font-black text-brand-orange border border-zinc-800">
                              {pay.name.split(' ')[0]}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-zinc-200">{pay.name}</div>
                              <div className="text-[10px] text-zinc-500">Biaya: Rp {pay.fee}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-bold text-brand-cyan">
                              {selectedPack ? `Rp ${finalCost.toLocaleString('id-ID')}` : 'Pilih Nominal'}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* GROUP 3: VIRTUAL ACCOUNT */}
              <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800">
                <button
                  onClick={() => setOpenGroup(openGroup === 'Virtual Account' ? null : 'Virtual Account')}
                  className="w-full flex items-center justify-between px-4 py-3 bg-zinc-950/40 text-sm font-bold text-zinc-200 text-left"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-purple" />
                    Transfer Virtual Account (Dicek Otomatis)
                  </span>
                  {openGroup === 'Virtual Account' ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>

                {openGroup === 'Virtual Account' && (
                  <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-zinc-900/40 animate-in fade-in duration-200">
                    {vaPayments.map((pay) => {
                      const isSelected = selectedPayment?.id === pay.id;
                      const finalCost = selectedPack ? selectedPack.price + pay.fee : 0;
                      return (
                        <div
                          key={pay.id}
                          onClick={() => setSelectedPayment(pay)}
                          className={`cursor-pointer p-3.5 rounded-xl border flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'border-brand-cyan bg-brand-cyan/5'
                              : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/40'
                          }`}
                        >
                          <div className="flex items-center gap-3 text-left">
                            <div className="w-10 h-7 bg-zinc-950 rounded flex items-center justify-center text-[9px] font-black text-brand-purple border border-zinc-800">
                              {pay.name.split(' ')[0]}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-zinc-200">{pay.name}</div>
                              <div className="text-[10px] text-zinc-500">Biaya: Rp {pay.fee}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-bold text-brand-cyan">
                              {selectedPack ? `Rp ${finalCost.toLocaleString('id-ID')}` : 'Pilih Nominal'}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: STICKY CHECKOUT SUMMARY (4 Columns) */}
        <div className="lg:col-span-4">
          <div className="sticky top-20 bg-zinc-950 border border-zinc-900 rounded-2xl p-5 space-y-6 glow-cyan">
            
            <div className="flex items-center gap-2 pb-4 border-b border-zinc-900">
              <ShoppingCart className="w-5 h-5 text-brand-cyan" />
              <h3 className="font-display font-black text-base text-zinc-100 uppercase tracking-widest">
                RINGKASAN BELANJA
              </h3>
            </div>

            {/* Selection Overview info */}
            <div className="space-y-3.5 text-xs text-zinc-300">
              <div className="flex justify-between">
                <span className="text-zinc-500 font-bold uppercase">Game</span>
                <span className="font-semibold text-zinc-100">{activeGame.name}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-500 font-bold uppercase">Produk Pilihan</span>
                <span className="font-semibold text-brand-cyan">{selectedPack ? selectedPack.name : 'Belum memilih'}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-500 font-bold uppercase">Target Akun</span>
                <span className="font-mono font-semibold text-zinc-100">
                  {userId ? `${userId} ${zoneId ? `(${zoneId})` : ''}` : 'Belum mengisi ID'}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-500 font-bold uppercase">Metode Bayar</span>
                <span className="font-semibold text-zinc-100">{selectedPayment ? selectedPayment.name : 'Belum memilih'}</span>
              </div>
            </div>

            {/* Promo Code Coupon block */}
            <div className="p-4 bg-zinc-900/60 rounded-xl border border-zinc-800 space-y-3 text-left">
              <div className="flex items-center gap-2 text-zinc-200">
                <Ticket className="w-4.5 h-4.5 text-brand-orange" />
                <span className="text-xs font-bold uppercase tracking-wider">Gunakan Kode Promo</span>
              </div>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Contoh: REYMO10"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  disabled={appliedPromo !== null}
                  className="flex-1 bg-zinc-950 text-zinc-100 placeholder-zinc-600 text-xs px-3 py-2 rounded-lg border border-zinc-800 focus:border-brand-orange focus:outline-none disabled:opacity-50"
                />
                
                {appliedPromo ? (
                  <button
                    onClick={handleRemovePromo}
                    className="px-3 py-2 bg-red-950/50 hover:bg-red-900 border border-red-800 text-red-400 font-bold text-xs rounded-lg transition-colors cursor-pointer"
                  >
                    Batal
                  </button>
                ) : (
                  <button
                    onClick={handleApplyPromo}
                    className="px-4 py-2 bg-zinc-850 hover:bg-brand-orange hover:text-zinc-950 text-zinc-300 font-bold text-xs rounded-lg transition-all duration-300 cursor-pointer border border-zinc-700"
                  >
                    Klaim
                  </button>
                )}
              </div>

              {/* Promo validation texts */}
              {promoError && <p className="text-[10px] text-red-400 font-bold leading-none">{promoError}</p>}
              {promoSuccess && <p className="text-[10px] text-emerald-400 font-bold leading-relaxed">{promoSuccess}</p>}
              
              <div className="text-[10px] text-zinc-500 leading-none">
                *Coba ketik <span className="text-brand-orange font-bold">REYMO10</span> (Kupon Diskon 10%)
              </div>
            </div>

            {/* Bill breakdown */}
            <div className="space-y-2 pt-2 border-t border-zinc-900 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-500">Harga Diamond</span>
                <span className="text-zinc-300">Rp {getSubtotal().toLocaleString('id-ID')}</span>
              </div>

              {appliedPromo && (
                <div className="flex justify-between text-emerald-400">
                  <span>Potongan Promo ({appliedPromo.code})</span>
                  <span>-Rp {getDiscount().toLocaleString('id-ID')}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-zinc-500">Biaya Administrasi Gateway</span>
                <span className="text-zinc-300">Rp {getPaymentFee().toLocaleString('id-ID')}</span>
              </div>

              <div className="flex justify-between items-baseline pt-3 border-t border-zinc-900/80">
                <span className="text-sm font-bold text-zinc-100 uppercase">Total Pembayaran</span>
                <span className="text-xl font-extrabold text-brand-orange">
                  Rp {getTotalPrice().toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {/* Pay Now Button CTA */}
            <button
              onClick={handlePayNow}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-brand-orange to-red-600 hover:from-brand-orange hover:to-red-500 text-zinc-950 font-black text-sm uppercase tracking-wider rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,157,0,0.3)] hover:scale-[1.02] cursor-pointer"
            >
              <CreditCard className="w-4.5 h-4.5" />
              <span>Bayar Sekarang</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Sistem Enkripsi Pembayaran Aman & Legal</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
