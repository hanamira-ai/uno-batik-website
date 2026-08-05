import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../../data/products';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-16 bg-white border-b border-[#E5DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Navigation Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 text-center sm:text-left">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#C9A96E]">
              ULASAN PELANGGAN
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1614] mt-1">
              Kata Mereka Tentang UNO BATIK
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              aria-label="Testimoni Sebelumnya"
              className="w-10 h-10 rounded-full border border-[#E5DCD2] bg-[#FBF6F1] text-[#1A1614] hover:bg-[#1A1614] hover:text-[#C9A96E] hover:border-[#1A1614] transition-colors flex items-center justify-center shadow-xs"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Testimoni Selanjutnya"
              className="w-10 h-10 rounded-full border border-[#E5DCD2] bg-[#FBF6F1] text-[#1A1614] hover:bg-[#1A1614] hover:text-[#C9A96E] hover:border-[#1A1614] transition-colors flex items-center justify-center shadow-xs"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Slider */}
        <div className="relative overflow-hidden">
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 transition-transform duration-500 ease-in-out"
          >
            {TESTIMONIALS.slice(0, 3).map((t, idx) => {
              // Rotate items based on currentIndex for smooth carousel effect
              const actualItem = TESTIMONIALS[(currentIndex + idx) % TESTIMONIALS.length];
              
              // Get initials if avatar is not available or for fallback
              const initials = actualItem.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .substring(0, 2)
                .toUpperCase();

              return (
                <div
                  key={actualItem.id + idx}
                  className="bg-[#FBF6F1] p-6 rounded-2xl border border-[#E5DCD2] flex flex-col justify-between relative shadow-xs hover:shadow-md transition-all duration-300 h-full"
                >
                  <Quote className="w-8 h-8 text-[#C9A96E]/20 absolute top-5 right-5" />

                  <div>
                    {/* Rating Stars */}
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(actualItem.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]" />
                      ))}
                    </div>

                    {/* Short Quote / Kutipan Singkat */}
                    <p className="text-xs sm:text-sm text-[#4A423C] leading-relaxed italic mb-6">
                      "{actualItem.comment}"
                    </p>
                  </div>

                  {/* Author / Avatar */}
                  <div className="pt-4 border-t border-[#E5DCD2]/70 flex items-center gap-3 mt-auto">
                    {actualItem.avatar ? (
                      <img
                        src={actualItem.avatar}
                        alt={actualItem.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border border-[#C9A96E]"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#1A1614] text-[#C9A96E] font-bold text-xs flex items-center justify-center border border-[#C9A96E]">
                        {initials}
                      </div>
                    )}

                    <div className="text-xs">
                      <strong className="block font-bold text-[#1A1614] flex items-center gap-1">
                        {actualItem.name} <CheckCircle className="w-3.5 h-3.5 text-[#25D366] fill-[#25D366]/20" />
                      </strong>
                      <span className="text-[11px] text-[#8C827A]">
                        {actualItem.city} • {actualItem.date}
                      </span>
                      <span className="block text-[10px] text-[#C9A96E] font-semibold mt-0.5">
                        Produk: {actualItem.productPurchased}
                      </span>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center items-center gap-2 mt-6">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentIndex ? 'w-6 bg-[#C9A96E]' : 'w-2 bg-[#E5DCD2]'
              }`}
              aria-label={`Ke slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

