import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, Search, Sparkles } from 'lucide-react';
import { Product, CategoryType } from '../../types';
import { ProductCard } from '../ui/ProductCard';

interface ProductGridProps {
  products: Product[];
  selectedCategory: CategoryType | 'all';
  onSelectCategory: (cat: CategoryType | 'all') => void;
  searchQuery: string;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, selectedSize?: string) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'wanita' | 'pria' | 'couple' | 'family' | 'bestseller'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  // Sync category if passed from props
  React.useEffect(() => {
    if (selectedCategory === 'all') {
      setActiveTab('all');
    } else {
      setActiveTab(selectedCategory);
    }
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Tab Filter
        if (activeTab === 'bestseller') {
          if (!product.isBestSeller) return false;
        } else if (activeTab !== 'all') {
          if (product.category !== activeTab) return false;
        }

        // Search Query Filter
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          const matchName = product.name.toLowerCase().includes(q);
          const matchMotif = product.batikMotif.toLowerCase().includes(q);
          const matchCategory = product.category.toLowerCase().includes(q);
          const matchSub = product.subcategory.toLowerCase().includes(q);
          return matchName || matchMotif || matchCategory || matchSub;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // featured default
      });
  }, [products, activeTab, searchQuery, sortBy]);

  const tabs: { id: 'all' | 'wanita' | 'pria' | 'couple' | 'family' | 'bestseller'; label: string }[] = [
    { id: 'all', label: 'SEMUA PRODUK' },
    { id: 'wanita', label: 'BATIK WANITA' },
    { id: 'pria', label: 'BATIK PRIA' },
    { id: 'couple', label: 'COUPLE SET' },
    { id: 'family', label: 'FAMILY SET' },
    { id: 'bestseller', label: 'BEST SELLER' },
  ];

  return (
    <section id="koleksi-produk" className="py-16 bg-white border-t border-[#E5DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#C9A96E] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> EKSKLUSIF UNO BATIK
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#1A1614] mt-1">
              Koleksi Terbaru & Unggulan
            </h2>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 self-end md:self-auto text-xs">
            <SlidersHorizontal className="w-4 h-4 text-[#C9A96E]" />
            <span className="font-bold text-[#1A1614]">Urutkan:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 bg-[#FBF6F1] border border-[#E5DCD2] rounded-xl text-xs font-semibold focus:outline-none focus:border-[#C9A96E]"
            >
              <option value="featured">Pilihan Editor (Default)</option>
              <option value="price-asc">Harga: Termurah ke Termahal</option>
              <option value="price-desc">Harga: Termahal ke Termurah</option>
              <option value="rating">Rating Tertinggi</option>
            </select>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-[#E5DCD2] no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== 'bestseller') {
                    onSelectCategory(tab.id);
                  }
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#1A1614] text-[#E8B9B0] shadow-md scale-105'
                    : 'bg-[#FBF6F1] text-[#6E645E] hover:bg-[#E5DCD2] hover:text-[#1A1614]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search Query Active Indicator */}
        {searchQuery && (
          <div className="mb-6 p-3 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2] flex items-center justify-between text-xs text-[#1A1614]">
            <span>
              Menampilkan hasil pencarian untuk: <strong className="font-bold">"{searchQuery}"</strong>
            </span>
            <span className="text-xs text-[#C9A96E] font-bold">
              ({filteredProducts.length} Produk Ditemukan)
            </span>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#FBF6F1] flex items-center justify-center mx-auto border border-[#E5DCD2]">
              <Search className="w-8 h-8 text-[#C9A96E]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1A1614]">
              Tidak Ada Produk yang Cocok
            </h3>
            <p className="text-xs text-[#6E645E]">
              Coba ubah kata kunci pencarian Anda atau pilih kategori batik yang lain.
            </p>
            <button
              onClick={() => {
                setActiveTab('all');
                onSelectCategory('all');
              }}
              className="px-5 py-2.5 bg-[#1A1614] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#C9A96E] transition-colors"
            >
              Lihat Semua Koleksi
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlistIds.includes(product.id)}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
