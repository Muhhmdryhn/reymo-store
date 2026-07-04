import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FlashSale from './components/FlashSale';
import ServiceCategories from './components/ServiceCategories';
import GameGrid from './components/GameGrid';
import Footer from './components/Footer';
import TopUpPage from './components/TopUpPage';
import JokiPage from './components/JokiPage';
import MarketplacePage from './components/MarketplacePage';
import DashboardPage from './components/DashboardPage';
import CheckoutPortal from './components/CheckoutPortal';
import InvoicePage from './components/InvoicePage';

import { Game, Transaction } from './types';
import { GAMES, INITIAL_TRANSACTIONS } from './data';
import { LogIn, X, Sparkles, User, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [preselectedPackId, setPreselectedPackId] = useState<string | null>(null);

  // User States
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [username, setUsername] = useState<string>('ReymoGamer');
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authInput, setAuthInput] = useState<string>('');

  // Transactions list
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);

  // Active checkout & invoice state
  const [selectedCheckoutTxn, setSelectedCheckoutTxn] = useState<Transaction | null>(null);
  const [selectedInvoiceTxn, setSelectedInvoiceTxn] = useState<Transaction | null>(null);

  // New transactional helper - intercept and go to checkout gateway
  const handleNewTransaction = (newTxn: Transaction) => {
    setTransactions((prev) => [newTxn, ...prev]);
    setSelectedCheckoutTxn(newTxn);
    setActiveTab('checkout');
  };

  // Status updates (simulate payment workflow)
  const handleUpdateTransactionStatus = (
    id: string,
    status: Transaction['status'],
    steps: Transaction['steps']
  ) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status, steps } : t))
    );
  };

  // Callback when a flash sale promo deal is selected
  const handleDealSelect = (gameId: string, packId: string) => {
    const game = GAMES.find((g) => g.id === gameId);
    if (game) {
      setSelectedGame(game);
      setPreselectedPackId(packId);
      setActiveTab('topup');
    }
  };

  // Callback when category card clicked on homepage
  const handleCategoryClick = (tabId: string) => {
    setActiveTab(tabId);
    if (tabId !== 'topup') {
      setSelectedGame(null);
    }
  };

  const handlePaymentSuccess = (txn: Transaction) => {
    const updatedSteps = [...txn.steps];
    // Mark Step 1 (Waiting Payment) as completed
    updatedSteps[0] = { ...updatedSteps[0], status: 'completed' };
    // Mark Step 2 (Payment Received) as completed with success details
    updatedSteps[1] = {
      ...updatedSteps[1],
      title: 'Pembayaran Terverifikasi',
      description: 'Sistem gateway mengonfirmasi pembayaran Anda lunas.',
      time: new Date().toLocaleTimeString('id-ID'),
      status: 'completed'
    };
    // Mark Step 3 (Processing) as current
    updatedSteps[2] = { ...updatedSteps[2], status: 'current' };

    handleUpdateTransactionStatus(txn.id, 'Sedang Diproses', updatedSteps);

    const updatedTxn: Transaction = {
      ...txn,
      status: 'Sedang Diproses',
      steps: updatedSteps
    };

    setSelectedInvoiceTxn(updatedTxn);
    setActiveTab('invoice');
  };

  const handleViewInvoice = (txn: Transaction) => {
    setSelectedInvoiceTxn(txn);
    setActiveTab('invoice');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authInput.trim()) {
      setUsername(authInput.trim());
      setIsLoggedIn(true);
      setShowAuthModal(false);
      setAuthInput('');
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans antialiased overflow-x-hidden flex flex-col justify-between">
      
      {/* 1. Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        setSelectedGame={setSelectedGame}
        onOpenAuth={() => setShowAuthModal(true)}
        isLoggedIn={isLoggedIn}
        username={username}
      />

      {/* 2. Main content switch block */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="animate-in fade-in duration-500">
            {/* Banner Section */}
            <HeroSection
              onTopUpClick={() => {
                setActiveTab('topup');
                setSelectedGame(GAMES[0]); // Default to first game (MLBB)
              }}
              onExploreServices={() => {
                const gamesEl = document.getElementById('games-showcase');
                if (gamesEl) {
                  gamesEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            />

            {/* Flash Sale Section */}
            <FlashSale onDealSelect={handleDealSelect} />

            {/* Service Category grids */}
            <ServiceCategories onCategoryClick={handleCategoryClick} />

            {/* Game Grid Showcase */}
            <div id="games-showcase">
              <GameGrid
                onGameSelect={(game) => {
                  setSelectedGame(game);
                  setPreselectedPackId(null); // Reset preselected package
                  setActiveTab('topup');
                }}
              />
            </div>
          </div>
        )}

        {activeTab === 'topup' && (
          <div className="animate-in fade-in duration-300">
            <TopUpPage
              selectedGame={selectedGame}
              setSelectedGame={setSelectedGame}
              onNewTransaction={handleNewTransaction}
              setActiveTab={setActiveTab}
              preselectedPackId={preselectedPackId}
            />
          </div>
        )}

        {activeTab === 'joki' && (
          <div className="animate-in fade-in duration-300">
            <JokiPage
              onNewTransaction={handleNewTransaction}
              setActiveTab={setActiveTab}
            />
          </div>
        )}

        {activeTab === 'marketplace' && (
          <div className="animate-in fade-in duration-300">
            <MarketplacePage
              onNewTransaction={handleNewTransaction}
              setActiveTab={setActiveTab}
            />
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="animate-in fade-in duration-300">
            <DashboardPage
              transactions={transactions}
              onUpdateTransactionStatus={handleUpdateTransactionStatus}
              username={username}
              onViewInvoice={handleViewInvoice}
            />
          </div>
        )}

        {activeTab === 'checkout' && selectedCheckoutTxn && (
          <div className="animate-in fade-in duration-300">
            <CheckoutPortal
              transaction={selectedCheckoutTxn}
              onPaymentSuccess={handlePaymentSuccess}
              onCancel={() => {
                setActiveTab('home');
                setSelectedCheckoutTxn(null);
              }}
            />
          </div>
        )}

        {activeTab === 'invoice' && selectedInvoiceTxn && (
          <div className="animate-in fade-in duration-300">
            <InvoicePage
              transaction={selectedInvoiceTxn}
              onBackToHome={() => {
                setActiveTab('home');
                setSelectedInvoiceTxn(null);
              }}
              onViewTracker={() => {
                setActiveTab('dashboard');
              }}
            />
          </div>
        )}
      </main>

      {/* 3. Footer */}
      <Footer />

      {/* 4. SIMULATED LOGIN MODAL */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-zinc-950 border border-zinc-900 w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl p-6 relative">
            
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute right-4 top-4 p-1.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-zinc-100 rounded-lg border border-zinc-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan mx-auto">
                <LogIn className="w-6 h-6 text-brand-cyan" />
              </div>
              <div>
                <h3 className="font-display font-black text-lg text-zinc-100 uppercase tracking-widest">MASUK REYMO STORE</h3>
                <p className="text-zinc-500 text-xs mt-1">Gabung komunitas gamer & nikmati koin cashback eksklusif.</p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4 pt-2 text-left">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Gamer Tag / Username</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Masukkan nama gamer Anda"
                      value={authInput}
                      onChange={(e) => setAuthInput(e.target.value)}
                      required
                      className="w-full bg-zinc-900 text-zinc-100 placeholder-zinc-650 text-xs pl-10 pr-4 py-3 rounded-xl border border-zinc-800 focus:border-brand-cyan/70 focus:outline-none transition-all duration-300"
                    />
                    <User className="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-brand-cyan to-blue-500 text-zinc-950 font-extrabold text-xs uppercase tracking-wider rounded-xl hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300 cursor-pointer"
                >
                  Masuk Sekarang
                </button>
              </form>

              <div className="pt-2 flex items-center justify-center gap-1.5 text-[9px] text-zinc-500 font-bold uppercase">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Enkripsi 256-Bit Aman</span>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
