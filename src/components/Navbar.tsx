import React, { useState, useEffect, useRef } from 'react';
import { Search, Gamepad2, Compass, History, User, Tag, Sparkles, LogIn, Monitor } from 'lucide-react';
import Logo from './Logo';
import { GAMES } from '../data';
import { Game } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  setSelectedGame: (game: Game | null) => void;
  onOpenAuth: () => void;
  isLoggedIn: boolean;
  username: string;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  setSelectedGame,
  onOpenAuth,
  isLoggedIn,
  username
}: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [filteredGames, setFilteredGames] = useState<Game[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter games based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredGames([]);
    } else {
      const q = searchQuery.toLowerCase();
      const filtered = GAMES.filter(
        (game) =>
          game.name.toLowerCase().includes(q) ||
          game.developer.toLowerCase().includes(q) ||
          game.category.toLowerCase().includes(q)
      );
      setFilteredGames(filtered);
    }
  }, [searchQuery]);

  const handleGameSelect = (game: Game) => {
    setSelectedGame(game);
    setActiveTab('topup');
    setSearchQuery('');
    setShowDropdown(false);
  };

  const navItems = [
    { id: 'home', label: 'Beranda', icon: <Compass className="w-4 h-4" /> },
    { id: 'topup', label: 'Top Up', icon: <Gamepad2 className="w-4 h-4" /> },
    { id: 'joki', label: 'Jasa Joki', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'marketplace', label: 'Jual Akun', icon: <Tag className="w-4 h-4" /> },
    { id: 'dashboard', label: 'Cek Transaksi', icon: <History className="w-4 h-4" /> }
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-zinc-800/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo and Brand */}
        <div 
          className="cursor-pointer flex-shrink-0" 
          onClick={() => { setActiveTab('home'); setSelectedGame(null); }}
        >
          <Logo size="md" />
        </div>

        {/* Center Search Bar */}
        <div className="hidden md:flex relative flex-1 max-w-md" ref={dropdownRef}>
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Cari game atau layanan..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              className="w-full bg-zinc-900/90 text-sm text-zinc-100 placeholder-zinc-500 pl-10 pr-4 py-2 rounded-lg border border-zinc-800 focus:border-brand-cyan/70 focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-brand-cyan/20"
            />
            <Search className="absolute left-3.5 top-2.5 w-4.5 h-4.5 text-zinc-500" />
          </div>

          {/* Autocomplete Dropdown */}
          {showDropdown && (
            <div className="absolute top-12 left-0 w-full bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl p-2 z-50 max-h-[380px] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
              {searchQuery.trim() === '' ? (
                <div>
                  <div className="px-3 py-1.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-1">
                    <Monitor className="w-3.5 h-3.5 text-brand-cyan" /> Game Populer
                  </div>
                  <div className="mt-1 space-y-1">
                    {GAMES.slice(0, 4).map((game) => (
                      <button
                        key={game.id}
                        onClick={() => handleGameSelect(game)}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-900 transition-colors text-left"
                      >
                        <img
                          src={game.image}
                          alt={game.name}
                          className="w-10 h-10 object-cover rounded-md border border-zinc-800"
                        />
                        <div>
                          <div className="text-xs font-semibold text-zinc-100">{game.name}</div>
                          <div className="text-[10px] text-zinc-400">{game.developer} • {game.category}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : filteredGames.length > 0 ? (
                <div className="space-y-1">
                  <div className="px-3 py-1.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                    Hasil Pencarian
                  </div>
                  {filteredGames.map((game) => (
                    <button
                      key={game.id}
                      onClick={() => handleGameSelect(game)}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-900 transition-colors text-left"
                    >
                      <img
                        src={game.image}
                        alt={game.name}
                        className="w-10 h-10 object-cover rounded-md border border-zinc-800"
                      />
                      <div>
                        <div className="text-xs font-semibold text-zinc-100">{game.name}</div>
                        <div className="text-[10px] text-zinc-400">{game.developer} • {game.category}</div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="px-3 py-4 text-center text-xs text-zinc-500">
                  Tidak ada game atau layanan "{searchQuery}" ditemukan
                </div>
              )}
            </div>
          )}
        </div>

        {/* Menu Navigasi & Action */}
        <div className="flex items-center gap-4">
          <nav className="hidden lg:flex items-center gap-1 bg-zinc-950/40 p-1 rounded-xl border border-zinc-900/80">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id !== 'topup') {
                      setSelectedGame(null);
                    }
                  }}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    active
                      ? 'bg-gradient-to-r from-brand-cyan/20 to-brand-orange/10 text-brand-cyan border border-brand-cyan/20 glow-cyan'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50 border border-transparent'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Profile / Login Button */}
          {isLoggedIn ? (
            <div 
              onClick={() => setActiveTab('dashboard')} 
              className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 rounded-xl border border-zinc-800 cursor-pointer select-none transition-colors group"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-cyan to-brand-orange flex items-center justify-center font-bold text-xs text-zinc-950">
                {username.slice(0, 2).toUpperCase()}
              </div>
              <div className="hidden xl:block text-left">
                <div className="text-xs font-semibold text-zinc-100 group-hover:text-brand-cyan transition-colors">{username}</div>
                <div className="text-[9px] text-zinc-500 uppercase tracking-wider font-extrabold">PRO MEMBER</div>
              </div>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-cyan to-brand-cyan/80 hover:from-brand-cyan hover:to-brand-cyan text-zinc-950 font-bold text-xs uppercase tracking-wider rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]"
            >
              <LogIn className="w-4 h-4" />
              <span>Masuk</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
