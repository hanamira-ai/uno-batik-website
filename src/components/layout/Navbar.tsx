import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, MessageCircle, Ruler, Sparkles, ChevronDown, User, Tag } from 'lucide-react';
import { CategoryType } from '../../types';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSizeGuide: () => void;
  onOpenAccount?: () => void;
  onSelectCategory: (category: CategoryType | 'all') => void;
  selectedCategory: CategoryType | 'all';
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSizeGuide,
  onOpenAccount,
  onSelectCategory,
  selectedCategory,
  searchQuery,
  onSearchChange,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'wanita' | 'pria' | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (cat: CategoryType | 'all') => {
    onSelectCategory(cat);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    const productGrid = document.getElementById('koleksi-produk');
    if (productGrid) {
      productGrid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubCategoryClick = (cat: CategoryType, subQuery: string) => {
    onSelectCategory(cat);
    onSearchChange(subQuery);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    const productGrid = document.getElementById('koleksi-produk');
    if (productGrid) {
      productGrid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`sticky top-0 z-40 bg-[#1A1614] text-[#F5EFE8] transition-all duration-300 ${
      isScrolled ? 'shadow-md border-b border-[#2A2420]/80' : 'shadow-none border-b border-transparent'
    }`}>
      
      {/* Top Announcement Bar */}
      <div className="bg-[#110E0D] border-b border-[#2A2420] text-xs py-1.5 px-4 text-center text-[#E5DCD2] flex items-center justify-between">
        <div className="hidden md:flex items-center gap-2 text-[11px] text-[#C9A96E]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Boutique Batik Modern Indonesia</span>
        </div>
        <div className="mx-auto md:mx-0 flex items-center gap-2 text-[11px]">
          <span>Gratis Konsultasi Ukuran & Motif via WA</span>
          <span className="text-[#C9A96E] font-bold">•</span>
          <span className="text-[#E8B9B0] font-semibold">Kode Voucher: UNOFREE (-10%)</span>
        </div>
        <a
          href="https://wa.me/6281542010451?text=Halo%20UNO%20BATIK%2C%20saya%20ingin%20bertanya%20mengenai%20koleksi%20terbaru"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-1 text-[11px] text-[#25D366] hover:underline font-medium"
        >
          <MessageCircle className="w-3.5 h-3.5 fill-[#25D366]" /> Chat WA CS
        </a>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        
        {/* Left Mobile Menu Trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-[#F5EFE8] hover:text-[#C9A96E] transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Logo (UNO BATIK Header Styled) */}
        <a
  href="#"
  className="flex items-center"
  onClick={(e) => {
    e.preventDefault();
    onSelectCategory('all');
    onSearchChange('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }}
>
  <img
    src="/images/logo/uno_logo.jpg"
    alt="UNO BATIK"
    className="h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
  />
</a>

        {/* Desktop Navigation Links UPPERCASE */}
        <nav className="hidden lg:flex items-center gap-6">
          
          {/* BERANDA */}
          <button
            onClick={() => handleNavClick('all')}
            className={`py-1 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
              selectedCategory === 'all' && !searchQuery
                ? 'text-[#C9A96E] border-b-2 border-[#C9A96E]'
                : 'text-[#F5EFE8] hover:text-[#E8B9B0]'
            }`}
          >
            BERANDA
          </button>

          {/* KOLEKSI WANITA (dropdown: Dress, Blouse, Set, Outer) */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('wanita')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => handleNavClick('wanita')}
              className={`py-1 text-xs font-semibold tracking-[0.12em] uppercase transition-colors flex items-center gap-1 ${
                selectedCategory === 'wanita'
                  ? 'text-[#C9A96E] border-b-2 border-[#C9A96E]'
                  : 'text-[#F5EFE8] hover:text-[#E8B9B0]'
              }`}
            >
              <span>KOLEKSI WANITA</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </button>

            {/* Dropdown Menu */}
            {activeDropdown === 'wanita' && (
              <div className="absolute top-full left-0 w-48 bg-[#1F1A17] border border-[#3A3029] rounded-xl shadow-2xl py-2 z-50 animate-fade-in">
                <button
                  onClick={() => handleSubCategoryClick('wanita', 'Dress')}
                  className="w-full text-left px-4 py-2 text-xs text-[#E5DCD2] hover:bg-[#2A231E] hover:text-[#C9A96E] transition-colors flex items-center justify-between"
                >
                  <span>Dress Batik</span>
                  <span className="text-[10px] text-[#C9A96E]">Populer</span>
                </button>
                <button
                  onClick={() => handleSubCategoryClick('wanita', 'Blouse')}
                  className="w-full text-left px-4 py-2 text-xs text-[#E5DCD2] hover:bg-[#2A231E] hover:text-[#C9A96E] transition-colors"
                >
                  Blouse / Tunik
                </button>
                <button
                  onClick={() => handleSubCategoryClick('wanita', 'Set')}
                  className="w-full text-left px-4 py-2 text-xs text-[#E5DCD2] hover:bg-[#2A231E] hover:text-[#C9A96E] transition-colors"
                >
                  Set Bawah & Atasan
                </button>
                <button
                  onClick={() => handleSubCategoryClick('wanita', 'Outer')}
                  className="w-full text-left px-4 py-2 text-xs text-[#E5DCD2] hover:bg-[#2A231E] hover:text-[#C9A96E] transition-colors"
                >
                  Outer & Blazer
                </button>
              </div>
            )}
          </div>

          {/* KOLEKSI PRIA (dropdown: Kemeja, Set) */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('pria')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => handleNavClick('pria')}
              className={`py-1 text-xs font-semibold tracking-[0.12em] uppercase transition-colors flex items-center gap-1 ${
                selectedCategory === 'pria'
                  ? 'text-[#C9A96E] border-b-2 border-[#C9A96E]'
                  : 'text-[#F5EFE8] hover:text-[#E8B9B0]'
              }`}
            >
              <span>KOLEKSI PRIA</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </button>

            {/* Dropdown Menu */}
            {activeDropdown === 'pria' && (
              <div className="absolute top-full left-0 w-44 bg-[#1F1A17] border border-[#3A3029] rounded-xl shadow-2xl py-2 z-50 animate-fade-in">
                <button
                  onClick={() => handleSubCategoryClick('pria', 'Kemeja')}
                  className="w-full text-left px-4 py-2 text-xs text-[#E5DCD2] hover:bg-[#2A231E] hover:text-[#C9A96E] transition-colors"
                >
                  Kemeja Batik Slimfit
                </button>
                <button
                  onClick={() => handleSubCategoryClick('pria', 'Set')}
                  className="w-full text-left px-4 py-2 text-xs text-[#E5DCD2] hover:bg-[#2A231E] hover:text-[#C9A96E] transition-colors"
                >
                  Set Kemeja & Celana
                </button>
              </div>
            )}
          </div>

          {/* COUPLE SET */}
          <button
            onClick={() => handleNavClick('couple')}
            className={`py-1 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
              selectedCategory === 'couple'
                ? 'text-[#C9A96E] border-b-2 border-[#C9A96E]'
                : 'text-[#F5EFE8] hover:text-[#E8B9B0]'
            }`}
          >
            COUPLE SET
          </button>

          {/* KELUARGA */}
          <button
            onClick={() => handleNavClick('family')}
            className={`py-1 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
              selectedCategory === 'family'
                ? 'text-[#C9A96E] border-b-2 border-[#C9A96E]'
                : 'text-[#F5EFE8] hover:text-[#E8B9B0]'
            }`}
          >
            KELUARGA
          </button>

          {/* SALE (warna teks beda — blush pink/gold, menonjol) */}
          <button
            onClick={() => {
              onSelectCategory('all');
              onSearchChange('Promo');
              const productGrid = document.getElementById('koleksi-produk');
              if (productGrid) {
                productGrid.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="py-1 text-xs font-bold tracking-[0.15em] uppercase text-[#E8B9B0] hover:text-[#C9A96E] transition-colors flex items-center gap-1 bg-[#2D211C] px-2.5 py-0.5 rounded-md border border-[#E8B9B0]/40 shadow-xs"
          >
            <Tag className="w-3 h-3 text-[#E8B9B0]" />
            <span>SALE</span>
            <span className="text-[9px] bg-[#E8B9B0] text-[#1A1614] font-bold px-1 rounded">
              -30%
            </span>
          </button>

        </nav>

        {/* Right Actions: Search, Account, Wishlist (heart), Cart */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Size Calculator Button */}
          <button
            onClick={onOpenSizeGuide}
            className="hidden sm:flex items-center gap-1.5 py-1.5 px-3 bg-[#261F1B] hover:bg-[#C9A96E] hover:text-[#1A1614] text-[#C9A96E] border border-[#C9A96E]/40 rounded-lg text-xs font-medium transition-all"
            title="Cek Ukuran Pas"
          >
            <Ruler className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Cek Ukuran</span>
          </button>

          {/* Search Trigger / Bar */}
          <div className="relative">
            {isSearchOpen ? (
              <div className="flex items-center gap-1 bg-[#261F1B] border border-[#C9A96E] rounded-lg px-2 py-1 w-44 sm:w-64 animate-fade-in">
                <Search className="w-3.5 h-3.5 text-[#C9A96E]" />
                <input
                  type="text"
                  placeholder="Cari batik, dress, motif..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full text-xs text-[#F5EFE8] bg-transparent focus:outline-none placeholder:text-[#8C827A]"
                  autoFocus
                />
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    onSearchChange('');
                  }}
                  className="text-gray-400 hover:text-white text-xs p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-[#F5EFE8] hover:text-[#C9A96E] transition-colors"
                aria-label="Cari produk"
                title="Cari Produk Batik"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Account Icon */}
          <button
            onClick={onOpenAccount}
            className="p-2 text-[#F5EFE8] hover:text-[#C9A96E] transition-colors"
            aria-label="Akun Pelanggan"
            title="Akun Saya"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Wishlist Icon (heart with badge) */}
          <button
            onClick={onOpenWishlist}
            className="relative p-2 text-[#F5EFE8] hover:text-[#E8B9B0] transition-colors"
            aria-label="Wishlist"
            title="Koleksi Favorit"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#E8B9B0] text-[#1A1614] text-[10px] font-bold rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Icon Drawer Trigger with item count badge */}
          <button
            onClick={onOpenCart}
            className="relative p-2 text-[#F5EFE8] hover:text-[#C9A96E] transition-colors flex items-center gap-1.5 bg-[#261F1B] px-3 py-1.5 rounded-xl border border-[#3A3029]"
            aria-label="Keranjang Belanja"
            title="Keranjang Belanja"
          >
            <ShoppingBag className="w-4 h-4 text-[#C9A96E]" />
            <span className="text-xs font-bold text-[#F5EFE8]">
              {cartCount}
            </span>
          </button>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#110E0D] border-t border-[#2A2420] px-4 py-4 space-y-3 animate-fade-in">
          <div className="space-y-1">
            
            <button
              onClick={() => handleNavClick('all')}
              className={`w-full text-left py-2.5 px-3 rounded-lg text-xs font-bold tracking-widest uppercase ${
                selectedCategory === 'all' && !searchQuery
                  ? 'bg-[#C9A96E] text-[#1A1614]'
                  : 'text-[#F5EFE8] hover:bg-[#261F1B]'
              }`}
            >
              BERANDA
            </button>

            {/* WANITA */}
            <div className="space-y-1">
              <button
                onClick={() => handleNavClick('wanita')}
                className={`w-full text-left py-2.5 px-3 rounded-lg text-xs font-bold tracking-widest uppercase flex items-center justify-between ${
                  selectedCategory === 'wanita'
                    ? 'bg-[#C9A96E] text-[#1A1614]'
                    : 'text-[#F5EFE8] hover:bg-[#261F1B]'
                }`}
              >
                <span>KOLEKSI WANITA</span>
                <span className="text-[10px] text-[#E8B9B0]">Dress, Blouse, Set, Outer</span>
              </button>
            </div>

            {/* PRIA */}
            <div className="space-y-1">
              <button
                onClick={() => handleNavClick('pria')}
                className={`w-full text-left py-2.5 px-3 rounded-lg text-xs font-bold tracking-widest uppercase flex items-center justify-between ${
                  selectedCategory === 'pria'
                    ? 'bg-[#C9A96E] text-[#1A1614]'
                    : 'text-[#F5EFE8] hover:bg-[#261F1B]'
                }`}
              >
                <span>KOLEKSI PRIA</span>
                <span className="text-[10px] text-[#E8B9B0]">Kemeja, Set</span>
              </button>
            </div>

            {/* COUPLE */}
            <button
              onClick={() => handleNavClick('couple')}
              className={`w-full text-left py-2.5 px-3 rounded-lg text-xs font-bold tracking-widest uppercase ${
                selectedCategory === 'couple'
                  ? 'bg-[#C9A96E] text-[#1A1614]'
                  : 'text-[#F5EFE8] hover:bg-[#261F1B]'
              }`}
            >
              COUPLE SET
            </button>

            {/* KELUARGA */}
            <button
              onClick={() => handleNavClick('family')}
              className={`w-full text-left py-2.5 px-3 rounded-lg text-xs font-bold tracking-widest uppercase ${
                selectedCategory === 'family'
                  ? 'bg-[#C9A96E] text-[#1A1614]'
                  : 'text-[#F5EFE8] hover:bg-[#261F1B]'
              }`}
            >
              KELUARGA
            </button>

            {/* SALE */}
            <button
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('Promo');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2.5 px-3 rounded-lg text-xs font-bold tracking-widest uppercase text-[#E8B9B0] bg-[#2D211C] border border-[#E8B9B0]/30 flex items-center justify-between"
            >
              <span>PROMO & SALE DISKON</span>
              <span className="text-[10px] bg-[#E8B9B0] text-[#1A1614] font-bold px-1.5 py-0.5 rounded">
                s/d -30%
              </span>
            </button>

          </div>

          <div className="pt-3 border-t border-[#2A2420] space-y-2">
            <button
              onClick={() => {
                onOpenSizeGuide();
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-2.5 px-3 bg-[#261F1B] text-[#C9A96E] border border-[#C9A96E]/30 rounded-lg text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Ruler className="w-4 h-4" />
              <span>Panduan & Simulator Ukuran</span>
            </button>

            <button
              onClick={() => {
                if (onOpenAccount) onOpenAccount();
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-2.5 px-3 bg-[#261F1B] text-[#F5EFE8] border border-[#3A3029] rounded-lg text-xs font-semibold flex items-center justify-center gap-2"
            >
              <User className="w-4 h-4 text-[#C9A96E]" />
              <span>Profil Akun Saya</span>
            </button>

            <a
              href="https://wa.me/6281542010451?text=Halo%20UNO%20BATIK%2C%20saya%20ingin%20konsultasi%20pemesanan"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 bg-[#25D366] text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Konsultasi WA Langsung</span>
            </a>
          </div>
        </div>
      )}

    </header>
  );
};
