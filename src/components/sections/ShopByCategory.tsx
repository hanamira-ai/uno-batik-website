import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CATEGORIES, getProductsByCategory } from '../../data/products';
import { CategoryType } from '../../types';

interface ShopByCategoryProps {
  onSelectCategory?: (categorySlug: CategoryType | string) => void;
}

export const ShopByCategory: React.FC<ShopByCategoryProps> = ({
  onSelectCategory,
}) => {
  const handleCategoryClick = (categorySlug: string) => {
    if (onSelectCategory) {
      onSelectCategory(categorySlug);
    }
    const target = document.getElementById('koleksi-produk');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-14 bg-white border-b border-[#E5DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#C9A96E] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> SHOP BY CATEGORY
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1614] mt-1">
              Kategori Batik UNO
            </h2>
          </div>

          <button
            onClick={() => handleCategoryClick('all')}
            className="text-xs font-bold text-[#C9A96E] hover:text-[#1A1614] flex items-center gap-1 transition-colors group"
          >
            <span>Lihat Semua Katalog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Category Grid: Each card shows 1 representative photo (first product in that category) + category name + "Lihat Semua →" */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {CATEGORIES.map((category) => {
            const representativeProduct = getProductsByCategory(category.slug)[0];
            const imageUrl = representativeProduct?.image || representativeProduct?.images?.[0] || 'https://placehold.co/600x800/FBF6F1/1A1614?text=Batik';

            return (
              <div
                key={category.slug}
                onClick={() => handleCategoryClick(category.slug)}
                className="group flex flex-col items-center text-center cursor-pointer p-3 rounded-2xl bg-[#FBF6F1] hover:bg-white border border-[#E5DCD2] hover:border-[#C9A96E] transition-all duration-300 hover:shadow-lg"
              >
                {/* Representative Image (aspect-[3/4] or rounded) */}
                <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden mb-3 border border-[#E5DCD2] group-hover:border-[#C9A96E] transition-colors bg-white shadow-xs">
                  <img
                    src={imageUrl}
                    alt={category.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Category Name */}
                <h3 className="font-serif text-sm font-bold text-[#1A1614] group-hover:text-[#C9A96E] transition-colors line-clamp-1">
                  {category.name}
                </h3>

                {/* "Lihat Semua →" */}
                <span className="mt-1 text-[11px] font-semibold text-[#8C827A] group-hover:text-[#1A1614] inline-flex items-center gap-0.5 transition-colors">
                  <span>Lihat Semua</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
