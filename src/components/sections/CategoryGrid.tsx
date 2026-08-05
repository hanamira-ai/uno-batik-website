import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CategoryType } from '../../types';

interface CategoryGridProps {
  onSelectCategory: (cat: CategoryType) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory }) => {
  const categories = [
    {
      id: 'wanita' as CategoryType,
      title: 'Untuk Wanita',
      subtitle: 'Dress, Blouse, Set & Outer Batik Modern',
      count: '18+ Motif Best Seller',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
      badge: 'Boutique Collection'
    },
    {
      id: 'pria' as CategoryType,
      title: 'Untuk Pria',
      subtitle: 'Kemeja Batik Slimfit & Furing Halus',
      count: '12+ Pilihan Kemeja',
      image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800',
      badge: 'Formal & Casual'
    },
    {
      id: 'couple' as CategoryType,
      title: 'Couple Set',
      subtitle: 'Sarimbit Pasangan Harmonis & Elegant',
      count: '8+ Paket Sarimbit',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=800',
      badge: 'Kondangan & Lamaran'
    },
    {
      id: 'family' as CategoryType,
      title: 'Family Set',
      subtitle: 'Set Batik Seragam Keluarga & Acara',
      count: 'Custom Size Request',
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800',
      badge: 'Seragam Acara'
    },
  ];

  const handleCategoryClick = (cat: CategoryType) => {
    onSelectCategory(cat);
    const target = document.getElementById('koleksi-produk');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 bg-[#FBF6F1] border-b border-[#E5DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#C9A96E]">
            SEGMENTASI KOLEKSI
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1614]">
            Pilih Kategori UNO BATIK
          </h2>
          <div className="w-12 h-0.5 bg-[#C9A96E] mx-auto mt-3" />
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 border border-[#E5DCD2]"
            >
              {/* Background Representative Model Image with Zoom on Hover */}
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
              />

              {/* Dark Overlay with smooth transition on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614] via-[#1A1614]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Top Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="bg-[#1A1614]/90 backdrop-blur-md text-[#E8B9B0] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-[#C9A96E]/30">
                  {cat.badge}
                </span>
              </div>

              {/* Bottom Card Content */}
              <div className="absolute bottom-6 inset-x-6 z-10 text-white flex flex-col justify-end space-y-2">
                <span className="text-xs text-[#C9A96E] font-medium">
                  {cat.count}
                </span>

                <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#E8B9B0] transition-colors flex items-center justify-between">
                  <span>{cat.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#C9A96E] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </h3>

                <p className="text-xs text-[#E5DCD2]/90 font-light">
                  {cat.subtitle}
                </p>

                {/* Hover Effect Button "Jelajahi" */}
                <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-flex items-center gap-1.5 py-2 px-4 bg-[#C9A96E] text-[#1A1614] rounded-xl font-bold text-xs uppercase tracking-wider shadow-md">
                    <span>Jelajahi</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
