import { Game, ProductPack, PaymentChannel, JokiRank, JokiExtraService, AccountItem, Transaction } from './types';

export const GAMES: Game[] = [
  {
    id: 'mlbb',
    name: 'Mobile Legends: Bang Bang',
    category: 'MOBA',
    image: '/images/mlbbbaner.jpeg',
    developer: 'Moonton',
    popular: true,
    fields: {
      placeholderId: 'Masukkan User ID (Contoh: 12345678)',
      placeholderZone: 'Zone ID (Contoh: 1234)',
      hasZone: true,
      helpText: 'Untuk mengetahui User ID Anda, silakan klik menu Profil di pojok kiri atas di dalam game. User ID Anda tertera di bawah nama karakter Anda, berupa deretan angka panjang dan deretan angka pendek di dalam tanda kurung (Zone ID).'
    }
  },
  {
    id: 'valorant',
    name: 'Valorant',
    category: 'FPS',
    image: '/images/vslo.jpeg',
    developer: 'Riot Games',
    popular: true,
    fields: {
      placeholderId: 'Riot ID (Contoh: Gamer#IDN)',
      hasZone: false,
      helpText: 'Riot ID Anda tertera di pojok kiri atas client Valorant Anda atau arahkan kursor ke kartu profil Anda. Ketikkan lengkap dengan hashtag, misalnya Reymo#6699.'
    }
  },
  {
    id: 'hok',
    name: 'Honor of Kings',
    category: 'MOBA',
    image: '/images/hok.jpeg',
    developer: 'Level Infinite',
    popular: true,
    fields: {
      placeholderId: 'User ID (Contoh: 987654321)',
      hasZone: false,
      helpText: 'Masuk ke dalam game, klik profil Anda di pojok kiri atas, pilih pengaturan atau informasi dasar untuk menyalin nomor UID Anda.'
    }
  },
  {
    id: 'genshin',
    name: 'Genshin Impact',
    category: 'RPG',
    image: '/images/genshin.jpeg',
    developer: 'HoYoverse',
    popular: false,
    fields: {
      placeholderId: 'UID Genshin (Contoh: 823456789)',
      placeholderZone: 'Pilih Server',
      hasZone: true,
      helpText: 'UID Anda tertera di pojok kanan bawah layar saat Anda sedang bermain game, atau di menu Paimon.'
    }
  },
  {
    id: 'pubgm',
    name: 'PUBG Mobile',
    category: 'Battle Royale',
    image: '/images/pubg.jpeg',
    developer: 'Tencent Games',
    popular: true,
    fields: {
      placeholderId: 'Character ID (Contoh: 5123456789)',
      hasZone: false,
      helpText: 'Klik foto profil Anda di pojok kiri atas lobi PUBG Mobile. Character ID Anda adalah rangkaian nomor di bagian atas kartu informasi profil Anda.'
    }
  },
  {
    id: 'freefire',
    name: 'Free Fire',
    category: 'Battle Royale',
    image: '/images/ff.jpeg',
    developer: 'Garena',
    popular: false,
    fields: {
      placeholderId: 'Player ID (Contoh: 412345678)',
      hasZone: false,
      helpText: 'Buka profil game Anda dengan mengklik banner profil Anda di pojok kiri atas. Player ID tertera jelas di bawah tab ringkasan.'
    }
  }
];

export const PRODUCT_PACKS: Record<string, ProductPack[]> = {
  mlbb: [
    { id: 'ml_86', name: '86 Diamonds', price: 21500, originalPrice: 25000, discountLabel: '14% OFF', isPopular: false },
    { id: 'ml_172', name: '172 Diamonds', price: 42900, originalPrice: 50000, discountLabel: '14% OFF', isPopular: false },
    { id: 'ml_257', name: '257 Diamonds', price: 63800, originalPrice: 75000, discountLabel: '15% OFF', isPopular: false },
    { id: 'ml_wdp', name: 'Weekly Diamond Pass (Maju 1 Minggu)', price: 27900, originalPrice: 35000, discountLabel: 'Promo Terlaris', isPopular: true },
    { id: 'ml_344', name: '344 Diamonds', price: 85500, originalPrice: 100000, discountLabel: '14% OFF', isPopular: false },
    { id: 'ml_706', name: '706 Diamonds (616 + 90 Bonus)', price: 171000, originalPrice: 200000, discountLabel: 'Best Value', isPopular: true },
    { id: 'ml_starlight', name: 'Starlight Member Pass (Bulan Ini)', price: 89000, originalPrice: 120000, discountLabel: '25% OFF', isPopular: true },
    { id: 'ml_1412', name: '1412 Diamonds (1232 + 180 Bonus)', price: 340000, originalPrice: 400000, discountLabel: '15% OFF', isPopular: false },
    { id: 'ml_2195', name: '2195 Diamonds (1918 + 277 Bonus)', price: 525000, originalPrice: 600000, discountLabel: '12% OFF', isPopular: false },
    { id: 'ml_starlight_plus', name: 'Premium Starlight Member Card', price: 185000, originalPrice: 240000, discountLabel: 'Populer', isPopular: false }
  ],
  valorant: [
    { id: 'val_475', name: '475 Valorant Points', price: 48000, originalPrice: 55000, discountLabel: '12% OFF' },
    { id: 'val_1000', name: '1000 Valorant Points', price: 95000, originalPrice: 110000, discountLabel: '13% OFF', isPopular: true },
    { id: 'val_2050', name: '2050 Valorant Points', price: 189000, originalPrice: 220000, discountLabel: 'Best Value', isPopular: true },
    { id: 'val_3650', name: '3650 Valorant Points', price: 329000, originalPrice: 380000, discountLabel: '13% OFF' },
    { id: 'val_5300', name: '5300 Valorant Points', price: 479000, originalPrice: 550000, discountLabel: '12% OFF' },
    { id: 'val_11000', name: '11000 Valorant Points', price: 945000, originalPrice: 1100000, discountLabel: '14% OFF', isPopular: false }
  ],
  hok: [
    { id: 'hok_80', name: '80 Tokens', price: 14500, originalPrice: 18000, discountLabel: '19% OFF' },
    { id: 'hok_240', name: '240 Tokens', price: 43500, originalPrice: 54000, discountLabel: '19% OFF' },
    { id: 'hok_weekly', name: 'Weekly Card (Bonus 280 Tokens)', price: 15000, originalPrice: 25000, discountLabel: '50% OFF', isPopular: true },
    { id: 'hok_1200', name: '1200 Tokens', price: 215000, originalPrice: 250000, discountLabel: '14% OFF', isPopular: true },
    { id: 'hok_2400', name: '2400 Tokens', price: 429000, originalPrice: 500000, discountLabel: '14% OFF' }
  ],
  genshin: [
    { id: 'gen_60', name: '60 Genesis Crystals', price: 13900 },
    { id: 'gen_blessing', name: 'Welkin Moon (Maju 30 Hari)', price: 69000, originalPrice: 79000, discountLabel: 'Rekomendasi', isPopular: true },
    { id: 'gen_300', name: '300 + 30 Genesis Crystals', price: 69000 },
    { id: 'gen_980', name: '980 + 110 Genesis Crystals', price: 219000, originalPrice: 249000, discountLabel: 'Bonus Ganda', isPopular: true },
    { id: 'gen_1980', name: '1980 + 260 Genesis Crystals', price: 439000 }
  ],
  pubgm: [
    { id: 'pubg_60', name: '60 Unknown Cash (UC)', price: 14000, originalPrice: 17000, discountLabel: '17% OFF' },
    { id: 'pubg_325', name: '325 Unknown Cash', price: 68000, originalPrice: 80000, discountLabel: '15% OFF', isPopular: true },
    { id: 'pubg_660', name: '660 Unknown Cash', price: 135000, originalPrice: 160000, discountLabel: '15% OFF', isPopular: true },
    { id: 'pubg_1800', name: '1800 Unknown Cash', price: 342000, originalPrice: 400000, discountLabel: '14% OFF' }
  ],
  freefire: [
    { id: 'ff_70', name: '70 Diamonds', price: 9500 },
    { id: 'ff_140', name: '140 Diamonds', price: 18900, isPopular: true },
    { id: 'ff_355', name: '355 Diamonds', price: 47000, originalPrice: 55000, discountLabel: '14% OFF', isPopular: true },
    { id: 'ff_720', name: '720 Diamonds', price: 92000 }
  ]
};

export const PAYMENT_CHANNELS: PaymentChannel[] = [
  {
    id: 'qris',
    name: 'QRIS (Gopay, Dana, OVO, ShopeePay)',
    group: 'QRIS',
    fee: 0,
    logo: 'https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&q=80&w=150', // visual QR marker
    description: 'Bayar instan pakai scan camera HP'
  },
  {
    id: 'gopay',
    name: 'GoPay',
    group: 'E-Wallet',
    fee: 500,
    logo: 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&q=80&w=150',
    description: 'Pembayaran aman 1-klik dengan aplikasi Gojek'
  },
  {
    id: 'dana',
    name: 'DANA',
    group: 'E-Wallet',
    fee: 500,
    logo: 'https://images.unsplash.com/photo-1627137968424-4e90757220b7?auto=format&fit=crop&q=80&w=150',
    description: 'Transfer instan dan gratis biaya transaksi promo'
  },
  {
    id: 'shopeepay',
    name: 'ShopeePay',
    group: 'E-Wallet',
    fee: 750,
    logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=150',
    description: 'Terintegrasi koin Shopee cashback s.d 10%'
  },
  {
    id: 'bca',
    name: 'BCA Virtual Account',
    group: 'Virtual Account',
    fee: 1500,
    logo: 'https://images.unsplash.com/photo-1616077168712-fc6c788bc4ee?auto=format&fit=crop&q=80&w=150',
    description: 'Dicek otomatis 24 jam non-stop'
  },
  {
    id: 'mandiri',
    name: 'Mandiri Virtual Account',
    group: 'Virtual Account',
    fee: 1500,
    logo: 'https://images.unsplash.com/photo-1624555130581-1d9cca783bc0?auto=format&fit=crop&q=80&w=150',
    description: 'Kemudahan bayar via Livin Mandiri'
  },
  {
    id: 'bri',
    name: 'BRI Virtual Account (BRIVA)',
    group: 'Virtual Account',
    fee: 1500,
    logo: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&q=80&w=150',
    description: 'Dicek langsung dari BRImo mobile banking'
  }
];

export const JOKI_RANKS_MLBB: JokiRank[] = [
  { id: 'gm', name: 'Grandmaster', image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&q=80&w=100' },
  { id: 'epic', name: 'Epic', image: 'https://images.unsplash.com/photo-1553484771-047a44eee27b?auto=format&fit=crop&q=80&w=100' },
  { id: 'legend', name: 'Legend', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=100' },
  { id: 'mythic', name: 'Mythic (1-25 Stars)', image: 'https://images.unsplash.com/photo-1580234810907-b40315b76418?auto=format&fit=crop&q=80&w=100' },
  { id: 'honor', name: 'Mythical Honor (25-50 Stars)', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=100' },
  { id: 'glory', name: 'Mythical Glory (50-100 Stars)', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=100' },
  { id: 'immortal', name: 'Mythical Immortal (100+ Stars)', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=100' }
];

export const JOKI_RANKS_VALORANT: JokiRank[] = [
  { id: 'silver', name: 'Silver', image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&q=80&w=100' },
  { id: 'gold', name: 'Gold', image: 'https://images.unsplash.com/photo-1553484771-047a44eee27b?auto=format&fit=crop&q=80&w=100' },
  { id: 'platinum', name: 'Platinum', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=100' },
  { id: 'diamond', name: 'Diamond', image: 'https://images.unsplash.com/photo-1580234810907-b40315b76418?auto=format&fit=crop&q=80&w=100' },
  { id: 'ascendant', name: 'Ascendant', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=100' },
  { id: 'immortal', name: 'Immortal', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=100' },
  { id: 'radiant', name: 'Radiant', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=100' }
];

export const JOKI_EXTRA_SERVICES: JokiExtraService[] = [
  { id: 'mabar', name: 'Main Bareng (Jasa Mabar)', pricePercentage: 0, priceFlat: 35000, description: 'Bermain langsung bersama Pro Player kami (bukan akun dimainkan joki)' },
  { id: 'coaching', name: 'Coaching Session', pricePercentage: 0, priceFlat: 50000, description: 'Dapatkan review video gameplay dan tips kustomisasi skill setelah joki selesai' },
  { id: 'kilat', name: 'Proses Super Kilat (+10% Biaya)', pricePercentage: 10, priceFlat: 0, description: 'Pesanan Anda dimasukkan ke dalam antrean prioritas VIP (mulai dalam 15 menit)' },
  { id: 'stream', name: 'Live Stream di Discord', pricePercentage: 0, priceFlat: 15000, description: 'Tonton langsung pengerjaan akun Anda secara live streaming rahasia' }
];

export const ACCOUNT_ITEMS: AccountItem[] = [
  {
    id: 'acc_ml_01',
    title: 'Akun MLBB Sultan - All Hero Max, 12 Collector, Legend Gusion',
    gameName: 'Mobile Legends: Bang Bang',
    price: 1850000,
    originalPrice: 2200000,
    rank: 'Mythical Glory',
    skinCount: 382,
    heroCount: 125,
    server: 'Asia / Indonesia (Server ID)',
    sellerName: 'ViperGaming_Shop',
    badge: 'Super Seller',
    image: '/images/akunml.jpeg',
    description: 'Spesifikasi Akun: Login via Akun Moonton (Email dikasih lengkap, aman 100%). Skin istimewa: Legend Gusion Cosmic Gleam, Collector Brody, Collector Jawhead, 12 Skin Epic Limited, 15 Skin Lightborn, KOF Chou & Gusion lengkap!',
    highlights: ['All Hero Max', '12 Collector Skins', 'Legend Gusion Cosmic Gleam', 'Monsep (Moonton Sepaket)']
  },
  {
    id: 'acc_ml_02',
    title: 'Akun ML Semi-Sultan Murah - 130 Skin, Winrate Hero Gede',
    gameName: 'Mobile Legends: Bang Bang',
    price: 499000,
    originalPrice: 550000,
    rank: 'Mythical Honor',
    skinCount: 138,
    heroCount: 94,
    server: 'Asia / Indonesia (Server ID)',
    sellerName: 'ReymoOfficialStore',
    badge: 'Official Partner',
    image: '/images/akunml1.jpeg',
    description: 'Spesifikasi Akun: Login via Akun Moonton kosong, Gmail bisa diganti langsung. Skin andalan: Starlight member aktif, 3 Epic Shop (Lancelot, Gusion, Layla), WR Hero Fanny 72% dari 500 pertandingan.',
    highlights: ['Winrate Fanny 72%', 'Monsep Aman Bergaransi', 'Epic Shop Skin', 'Emblem Max level 60 semua']
  },
  {
    id: 'acc_val_01',
    title: 'Akun Valorant Full Skin Premium - Reaver Vandal, Prime Specter',
    gameName: 'Valorant',
    price: 850000,
    originalPrice: 999000,
    rank: 'Ascendant 2',
    skinCount: 45,
    heroCount: 22,
    server: 'Asia Pacific (AP)',
    sellerName: 'RadiantShop_ID',
    badge: 'Verified Merchant',
    image: '/images/akunvalo.jpeg',
    description: 'Spesifikasi Akun: Akun pribadi siap dimainkan. Skin andalan: Reaver Vandal (max upgrade), Prime Specter, Ruination Ghost, Kuronami Sheriff, Knife RGX 11z Pro, First-Owner email diserahkan.',
    highlights: ['Reaver Vandal Max', 'Kuronami Sheriff', 'Knife RGX 11z Pro', 'Sisa VP 450']
  },
  {
    id: 'acc_hok_01',
    title: 'Akun Honor of Kings Fresh Mythic - Gede Winrate, Full Arcana',
    gameName: 'Honor of Kings',
    price: 250000,
    rank: 'Grandmaster (Mythic)',
    skinCount: 24,
    heroCount: 48,
    server: 'Indonesia Server',
    sellerName: 'RezkaJaya_Top',
    badge: 'Active Seller',
    image: '/images/akunhok.jpeg',
    description: 'Akun HOK Grandmaster dengan Winrate keseluruhan 68%. Level Arcana full level 5 untuk Physical Assassin, Mage, dan Tank. Siap dimainkan untuk push ke tier tertinggi.',
    highlights: ['Winrate 68%', 'Full Arcana Lv 5', 'Fresh GM Tier', 'Aman anti-hackback']
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'txn_1',
    invoiceNo: 'RYM-20260629-109',
    gameName: 'Mobile Legends: Bang Bang',
    productName: 'Weekly Diamond Pass',
    targetId: '456810923',
    targetZone: '2311',
    amount: 27900,
    paymentMethod: 'QRIS Instan',
    date: '2026-06-29 10:15 WIB',
    status: 'Selesai',
    steps: [
      { title: 'Menunggu Pembayaran', description: 'Metode pembayaran QRIS dipilih oleh pembeli', time: '10:15:02', status: 'completed' },
      { title: 'Pembayaran Diterima', description: 'QRIS berhasil dibayar senilai Rp 27.900', time: '10:15:15', status: 'completed' },
      { title: 'Pengiriman Diproses', description: 'Sistem otomatis mengirimkan Weekly Diamond Pass', time: '10:15:18', status: 'completed' },
      { title: 'Selesai', description: 'Transaksi berhasil diselesaikan. Diamond telah ditambahkan ke akun Anda!', time: '10:15:40', status: 'completed' }
    ]
  },
  {
    id: 'txn_2',
    invoiceNo: 'RYM-20260629-204',
    gameName: 'Valorant',
    productName: '2050 Valorant Points',
    targetId: 'RiotGamer#IDN',
    amount: 189500,
    paymentMethod: 'GoPay',
    date: '2026-06-29 13:42 WIB',
    status: 'Sedang Diproses',
    steps: [
      { title: 'Menunggu Pembayaran', description: 'Menunggu proses OTP GoPay diselesaikan', time: '13:42:10', status: 'completed' },
      { title: 'Pembayaran Diterima', description: 'GoPay terkonfirmasi senilai Rp 189.500', time: '13:42:35', status: 'completed' },
      { title: 'Pengiriman Diproses', description: 'Admin sedang menyuntikkan VP langsung melalui Portal Riot API', time: '13:43:00', status: 'current' },
      { title: 'Selesai', description: 'Poin berhasil masuk ke game', status: 'pending' }
    ]
  },
  {
    id: 'txn_3',
    invoiceNo: 'RYM-20260629-335',
    gameName: 'Mobile Legends: Bang Bang',
    productName: '706 Diamonds',
    targetId: '988771122',
    targetZone: '9901',
    amount: 172500,
    paymentMethod: 'BCA Virtual Account',
    date: '2026-06-29 14:00 WIB',
    status: 'Menunggu Pembayaran',
    steps: [
      { title: 'Menunggu Pembayaran', description: 'Silakan transfer senilai Rp 172.500 ke VA BCA: 7700123049103948', time: '14:00:05', status: 'current' },
      { title: 'Pembayaran Diterima', description: 'Sistem akan memverifikasi dana otomatis', status: 'pending' },
      { title: 'Pengiriman Diproses', description: 'Diamonds akan langsung dikirim', status: 'pending' },
      { title: 'Selesai', description: 'Proses top-up tuntas', status: 'pending' }
    ]
  }
];
