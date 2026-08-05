import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Product, CategoryType } from '../../types';
import { getNewArrivals } from '../../data/products';
import { ProductCard } from '../ui/ProductCard';

interface NewArrivalsProps {
  products?: Product[];
  onSelectCategory?: (cat: CategoryType | string, searchKeyword?: string) => void;
  onQuickView?: (product: Product) => void;
  onAddToCart?: (product: Product, selectedSize?: string) => void;
  onToggleWishlist?: (product: Product) => void;
  wishlistIds?: string[];
}

export const NewArrivals: React.FC<NewArrivalsProps> = ({
  products,
  onSelectCategory,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds = [],
}) => {
  // Use getNewArrivals() if products prop is not provided
  const newProducts = products ? products.filter((p) => p.isNew) : getNewArrivals();

  const handleSeeAll = () => {
    if (onSelectCategory) {
      onSelectCategory('all', '');
    }
    const target = document.getElementById('koleksi-produk');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-14 bg-[#FBF6F1] border-b border-[#E5DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Title "New Arrivals / Produk Terbaru" & Link "Lihat Semua →" on the right */}
        <div className="flex flex-row items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded bg-[#E8B9B0] text-[#1A1614] flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> BARU RILIS
              </span>
              <span className="text-xs text-[#8C827A] font-serif italic hidden sm:inline">
                Edisi Terbatas 2026
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1614] mt-1.5">
              New Arrivals • Produk Terbaru
            </h2>
          </div>

          {/* Link "Lihat Semua →" di kanan judul section */}
          <button
            onClick={handleSeeAll}
            className="text-xs font-bold text-[#1A1614] hover:text-[#C9A96E] flex items-center gap-1.5 transition-colors group shrink-0 bg-white py-2 px-3.5 rounded-xl border border-[#E5DCD2] shadow-xs"
          >
            <span>Lihat Semua</span>
            <ArrowRight className="w-4 h-4 text-[#C9A96E] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Grid 4 kolom (desktop) / 2 kolom (mobile) card produk */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {newProducts.map((product) => (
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

      </div>
    </section>
  );
};
