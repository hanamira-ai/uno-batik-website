import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Ruler, Sparkles } from 'lucide-react';
import { HERO_SLIDES } from '../../data/heroSlides';
import { CategoryType } from '../../types';

interface HeroProps {
  onSelectCategory: (cat: CategoryType | 'all') => void;
  onOpenSizeGuide: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectCategory, onOpenSizeGuide }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = HERO_SLIDES;

  // Auto slide timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative bg-[#EFE3D8] text-[#1A1614] overflow-hidden py-10 lg:py-16 border-b border-[#E5DCD2]">
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D98C7F_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split 50/50 Layout — Teks di Kiri, Foto Model di Kanan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[460px]">
          
          {/* Left Text Content (50%) */}
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left flex flex-col justify-center">
            
            {/* Label Kecil di Atas Headline: KOLEKSI TERBARU (uppercase, letter-spacing, warna rose) */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5EBE8] border border-[#D98C7F]/30 w-fit mx-auto lg:mx-0 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#D98C7F]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-[#D98C7F]">
                {slide.badge}
              </span>
            </div>

            {/* Headline Besar (Font Serif): 2 Baris, Kata Terakhir Warna Rose / Italic */}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.18] text-[#1A1614]">
              {slide.headlineLine1}<br />
              <em className="not-italic font-serif text-[#D98C7F] italic">
                {slide.headlineLine2Accent}
              </em>
            </h1>

            {/* Subheadline Pendek (1-2 Kalimat, Font Sans-Serif Ringan) */}
            <p className="text-xs sm:text-sm text-[#6E645E] leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
              {slide.subheadline}
            </p>

            {/* 2 Tombol CTA: Primary (Belanja Sekarang →) & Secondary (Lihat Koleksi) */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              
              {/* Primary CTA: Solid rose */}
              <button
                onClick={() => {
                  onSelectCategory(slide.primaryCtaCategory);
                  const target = document.getElementById('koleksi-produk');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto py-3.5 px-6 bg-[#D98C7F] hover:bg-[#B85C4E] text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 group"
              >
                <span>Belanja Sekarang</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Secondary CTA: Outline */}
              <button
                onClick={() => {
                  onSelectCategory('all');
                  const target = document.getElementById('koleksi-produk');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto py-3.5 px-6 bg-white hover:bg-[#F5EBE8] text-[#1A1614] border border-[#E5DCD2] hover:border-[#D98C7F] rounded-xl font-semibold text-xs uppercase tracking-widest transition-all flex items-center justify-center shadow-2xs"
              >
                Lihat Koleksi
              </button>

              {/* Size Guide Shortcut */}
              <button
                onClick={onOpenSizeGuide}
                className="w-full sm:w-auto py-3.5 px-3 text-[#D98C7F] hover:text-[#B85C4E] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Ruler className="w-4 h-4 text-[#D98C7F]" />
                <span>Cek Size</span>
              </button>

            </div>

            {/* Carousel Slider Controls: Left/Right Arrow & Dot Indicators */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrev}
                  className="p-2 rounded-full bg-white hover:bg-[#D98C7F] hover:text-white text-[#1A1614] border border-[#E5DCD2] transition-colors shadow-2xs"
                  aria-label="Slide Sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 rounded-full bg-white hover:bg-[#D98C7F] hover:text-white text-[#1A1614] border border-[#E5DCD2] transition-colors shadow-2xs"
                  aria-label="Slide Selanjutnya"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Dot Indicators */}
              <div className="flex items-center gap-2">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentSlide === idx ? 'w-8 bg-[#D98C7F]' : 'w-2 bg-[#E5DCD2] hover:bg-[#D98C7F]/60'
                    }`}
                    aria-label={`Ke slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* Right Model Photo Column (50%) */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-sm lg:max-w-md">
              
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#E5DCD2] shadow-xl bg-white group">
                <img
                  src={slide.image}
                  alt={slide.imageCaption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-105"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

                {/* Overlay Text Product Info (Light Mode) */}
                <div className="absolute bottom-4 inset-x-4 p-4 bg-white/95 backdrop-blur-md rounded-xl border border-[#E5DCD2] text-left shadow-lg">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#D98C7F] block">
                    Koleksi Unik • {slide.price}
                  </span>
                  <h3 className="font-serif text-sm font-bold text-[#1A1614] line-clamp-1">
                    {slide.imageCaption}
                  </h3>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
