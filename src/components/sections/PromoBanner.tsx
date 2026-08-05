import React, { useState, useEffect } from 'react';
import { Tag, Clock, ArrowRight, MessageCircle } from 'lucide-react';
import { CategoryType } from '../../types';
import { generateDefaultWaLink } from '../../utils/whatsapp';

interface PromoBannerProps {
  onSelectCategory?: (cat: CategoryType | string) => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onSelectCategory }) => {
  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 22, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-14 bg-black text-white relative overflow-hidden border-y border-[#3A3029]">
      
      {/* Background Model Photo on Right (Opacity Blend) */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-1/2 pointer-events-none overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200"
          alt="UNO BATIK Model"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top opacity-35 filter brightness-90 contrast-110"
        />
        {/* Gradient blend overlay to black */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
      </div>

      {/* Badge Lingkaran Kecil "Buruan, Stok Terbatas!" di Sudut Kanan Atas */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-8 z-20">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#C9A96E] text-[#1A1614] flex flex-col items-center justify-center p-2 text-center shadow-2xl rotate-12 border-2 border-white/20 animate-pulse">
          <span className="text-[10px] sm:text-[11px] font-black uppercase leading-tight tracking-tighter">
            Buruan,
          </span>
          <span className="text-[9px] sm:text-[10px] font-bold uppercase leading-tight">
            Stok Terbatas!
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Tag Penawaran Terbatas (blush pink) */}
            <div className="inline-flex items-center gap-2">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#E8B9B0] flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-[#E8B9B0]" /> PENAWARAN TERBATAS
              </span>
            </div>

            {/* Title: DISKON 20% + Subtitle */}
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none">
                DISKON 20%
              </h2>
              <p className="text-base sm:text-lg text-[#C9A96E] font-serif italic mt-2">
                Untuk Pembelian Pertama
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#E5DCD2]/90 leading-relaxed max-w-xl font-light">
              Gunakan kode voucher eksklusif saat checkout untuk mendapatkan potongan langsung 20% pada seluruh pesanan kain & busana batik UNO BATIK Anda.
            </p>

            {/* Live Countdown Timer */}
            <div className="flex items-center gap-2 pt-1 text-xs text-[#E8B9B0]">
              <Clock className="w-4 h-4 text-[#C9A96E]" />
              <span className="font-semibold">Berakhir Dalam:</span>
              <div className="flex items-center gap-1 font-mono text-xs sm:text-sm font-bold text-white bg-[#1A1614] px-3 py-1 rounded-lg border border-[#3A3029] shadow-inner">
                <span>{String(timeLeft.hours).padStart(2, '0')} Jam</span> :
                <span>{String(timeLeft.minutes).padStart(2, '0')} Menit</span> :
                <span>{String(timeLeft.seconds).padStart(2, '0')} Detik</span>
              </div>
            </div>

            {/* Solid Rose CTA Button: Pakai Kode: UNO20 */}
            <div className="pt-2">
              <a
                href={generateDefaultWaLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 py-3.5 px-7 bg-[#D98C7F] hover:bg-[#B85C4E] text-white rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-widest transition-all shadow-xl hover:scale-105 active:scale-95 group"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Pakai Kode: UNO20</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
};
