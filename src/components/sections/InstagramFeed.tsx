import React from 'react';
import { Instagram, Facebook, Heart } from 'lucide-react';
import { LOOKBOOK_IMAGES } from '../../data/products';

// Custom TikTok icon since Lucide standard may not include TikTok
const TikTokIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525 2.015a.056.056 0 0 0-.056.056v13.084a3.298 3.298 0 1 1-3.298-3.298c.18 0 .356.015.528.044a.056.056 0 0 0 .065-.055V8.52a.056.056 0 0 0-.047-.055 6.74 6.74 0 1 0 6.008 6.691V8.22a9.14 9.14 0 0 0 5.23 1.621.056.056 0 0 0 .056-.056V6.442a.056.056 0 0 0-.051-.056 6.068 6.068 0 0 1-5.07-2.613 6.027 6.027 0 0 1-.803-1.702.056.056 0 0 0-.054-.056h-2.502z" />
  </svg>
);

export const InstagramFeed: React.FC = () => {
  return (
    <section className="py-16 bg-[#FBF6F1] border-b border-[#E5DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-[#C9A96E]">
            KOMUNITAS & LOOKBOOK
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1A1614] tracking-tight">
            #UNOBATIKSTYLE
          </h2>
          <p className="text-xs sm:text-sm text-[#6E645E]">
            Tag <span className="font-bold text-[#1A1614]">@unobatik.id</span> & gunakan hashtag <span className="font-bold text-[#C9A96E]">#UNOBATIKSTYLE</span> untuk kesempatan ditayangkan di galeri kami.
          </p>

          {/* Social Media Icons below title */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram UNO BATIK"
              className="w-10 h-10 rounded-full bg-white border border-[#E5DCD2] text-[#1A1614] hover:bg-[#1A1614] hover:text-[#C9A96E] hover:border-[#1A1614] transition-all duration-300 flex items-center justify-center shadow-xs hover:scale-110"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook UNO BATIK"
              className="w-10 h-10 rounded-full bg-white border border-[#E5DCD2] text-[#1A1614] hover:bg-[#1A1614] hover:text-[#C9A96E] hover:border-[#1A1614] transition-all duration-300 flex items-center justify-center shadow-xs hover:scale-110"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok UNO BATIK"
              className="w-10 h-10 rounded-full bg-white border border-[#E5DCD2] text-[#1A1614] hover:bg-[#1A1614] hover:text-[#C9A96E] hover:border-[#1A1614] transition-all duration-300 flex items-center justify-center shadow-xs hover:scale-110"
            >
              <TikTokIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 6 Foto Kotak (Grid 6) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {LOOKBOOK_IMAGES.slice(0, 6).map((img, idx) => (
            <a
              key={idx}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 border border-[#E5DCD2]"
            >
              <img
                src={img.url}
                alt={img.caption}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
              />

              {/* Hover Overlay with Instagram Icon */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-3 text-white text-center">
                <div className="w-10 h-10 rounded-full bg-[#C9A96E] text-[#1A1614] flex items-center justify-center shadow-md mb-2 group-hover:scale-110 transition-transform">
                  <Instagram className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold text-[#C9A96E]">
                  {img.handle}
                </span>
                <p className="text-[10px] text-gray-200 line-clamp-2 mt-1">
                  {img.caption}
                </p>
                <div className="flex items-center gap-1 text-[10px] text-[#E8B9B0] mt-2 font-medium">
                  <Heart className="w-3 h-3 fill-[#E8B9B0]" />
                  <span>{img.likes}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

