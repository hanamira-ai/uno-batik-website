import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CategoryType } from '../../types';

interface SubcategoryItem {
  id: string;
  label: string;
  categoryFilter?: CategoryType | 'all';
  searchFilter?: string;
  image: string;
  countTag: string;
}

interface ShopBySubcategoryProps {
  onSelectSubcategory: (category: CategoryType | 'all', searchKeyword?: string) => void;
}

export const ShopBySubcategory: React.FC<ShopBySubcategoryProps> = ({
  onSelectSubcategory,
}) => {
  const items: SubcategoryItem[] = [
    {
      id: 'dress-batik',
      label: 'Dress Batik',
      categoryFilter: 'wanita',
      searchFilter: 'Dress',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400',
      countTag: '18+ Model'
    },
    {
      id: 'kemeja-batik',
      label: 'Kemeja Batik',
      categoryFilter: 'pria',
      searchFilter: 'Kemeja',
      image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=400',
      countTag: '15+ Model'
    },
    {
      id: 'set-couple',
      label: 'Set Couple',
      categoryFilter: 'couple',
      searchFilter: 'Couple',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=400',
      countTag: 'Sarimbit'
    },
    {
      id: 'outer-batik',
      label: 'Outer Batik',
      categoryFilter: 'wanita',
      searchFilter: 'Outer',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      countTag: 'Blazer & Cardigan'
    },
    {
      id: 'batik-kerja',
      label: 'Batik Kerja (Formal)',
      categoryFilter: 'all',
      searchFilter: 'Slimfit',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=400',
      countTag: 'Formal & Office'
    },
    {
      id: 'batik-pesta',
      label: 'Batik Pesta',
      categoryFilter: 'wanita',
      searchFilter: 'Viscose',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=400',
      countTag: 'Kondangan & Luxury'
    }
  ];

  const handleClick = (item: SubcategoryItem) => {
    onSelectSubcategory(item.categoryFilter || 'all', item.searchFilter);
    const target = document.getElementById('koleksi-produk');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 bg-white border-b border-[#E5DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#C9A96E] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> EXPLORE BY CATEGORY
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1614] mt-1">
              Kategori Jenis & Model Produk
            </h2>
          </div>

          <button
            onClick={() => {
              onSelectSubcategory('all', '');
              const target = document.getElementById('koleksi-produk');
              if (target) target.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-xs font-bold text-[#C9A96E] hover:text-[#1A1614] flex items-center gap-1 transition-colors group"
          >
            <span>Lihat Semua Katalog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 6 Grid items: photo bulat/rounded-square kecil + label + "Lihat Semua →" */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => handleClick(item)}
              className="group flex flex-col items-center text-center cursor-pointer p-3 rounded-2xl bg-[#FBF6F1] hover:bg-white border border-[#E5DCD2] hover:border-[#C9A96E] transition-all duration-300 hover:shadow-lg"
            >
              {/* Rounded-Square / Circular Image Container */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden mb-3 border-2 border-[#E5DCD2] group-hover:border-[#C9A96E] transition-colors bg-white shadow-xs">
                <img
                  src={item.image}
                  alt={item.label}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Count badge */}
                <div className="absolute bottom-1 inset-x-1 py-0.5 bg-[#1A1614]/80 backdrop-blur-xs text-[#E8B9B0] text-[9px] font-bold rounded text-center">
                  {item.countTag}
                </div>
              </div>

              {/* Label & Link */}
              <h3 className="font-serif text-xs font-bold text-[#1A1614] group-hover:text-[#C9A96E] transition-colors">
                {item.label}
              </h3>

              <span className="mt-1 text-[11px] font-semibold text-[#8C827A] group-hover:text-[#1A1614] inline-flex items-center gap-0.5 transition-colors">
                <span>Lihat Semua</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
