import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook, ShieldCheck, Award, Heart } from 'lucide-react';
import { CategoryType } from '../../types';

interface FooterProps {
  onSelectCategory: (cat: CategoryType | 'all') => void;
  onOpenSizeGuide: () => void;
  onOpenHelp?: (tab?: 'faq' | 'order' | 'return' | 'size') => void;
  onSearchChange?: (query: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenSizeGuide,
  onOpenHelp,
  onSearchChange,
}) => {
  return (
    <footer className="bg-[#1A1614] text-[#F5EFE8] pt-16 pb-8 border-t border-[#2A2420]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Tagline Banner */}
        <div className="pb-12 border-b border-[#2A2420] grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          <div className="md:col-span-2 space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-serif text-2xl tracking-[0.2em] font-extrabold text-[#F5EFE8]">
                UNO
              </span>
              <span className="font-serif text-2xl tracking-[0.15em] font-light text-[#C9A96E]">
                BATIK
              </span>
            </div>
            <p className="text-sm text-[#E8B9B0] italic font-serif">
              "Batik Otentik, Gaya Tanpa Batas" • <span className="text-gray-400 font-sans not-italic">Modern Boutique Indonesia</span>
            </p>
            <p className="text-xs text-[#E5DCD2]/80 leading-relaxed max-w-2xl">
              Memadukan keindahan warisan batik Nusantara dengan potongan fashion wanita & pria modern. Dibuat dengan presisi tinggi untuk penampilan anggun, autentik, dan berkelas.
            </p>
          </div>

          <div className="flex justify-center md:justify-end gap-3">
            <a
              href="https://wa.me/6281542010451?text=Halo%20UNO%20BATIK%2C%20saya%20ingin%20bertanya%20koleksi%20batik"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-5 bg-[#25D366] text-white rounded-xl text-xs font-bold hover:bg-[#20bd5a] transition-colors flex items-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat WhatsApp Advisor</span>
            </a>
          </div>
        </div>

        {/* 4 Columns Footer Grid */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
          
          {/* Kolom 1: Logo + Deskripsi Singkat + Sosmed */}
          <div className="space-y-4">
            <div>
  <img
    src="/images/logo/uno_logo.jpg"
    alt="UNO BATIK"
    className="h-16 w-auto object-contain"
  />
</div>
            
            <p className="text-[#E5DCD2]/80 leading-relaxed text-[11px]">
              Eksplorasi mahakarya kain batik asli dengan motif Parang, Sekar Jagad, Kawung, dan Megamendung pilihan.
            </p>

            <div className="pt-2 space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#8C827A] tracking-wider block">
                Ikuti Media Sosial Kami:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-[#261F1B] border border-[#3A3029] rounded-full text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#1A1614] transition-colors"
                  aria-label="Instagram UNO BATIK"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-[#261F1B] border border-[#3A3029] rounded-full text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#1A1614] transition-colors"
                  aria-label="Facebook UNO BATIK"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/6281542010451"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-[#261F1B] border border-[#3A3029] rounded-full text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                  aria-label="WhatsApp UNO BATIK"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                </a>
              </div>
            </div>
          </div>

          {/* Kolom 2: Menu Belanja */}
          <div className="space-y-3">
            <h3 className="font-serif text-sm font-bold text-[#C9A96E] uppercase tracking-widest">
              Menu Belanja
            </h3>
            
            <ul className="space-y-2 text-[#E5DCD2]/90">
              <li>
                <button
                  onClick={() => onSelectCategory('wanita')}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  Koleksi Batik Wanita (Dress, Tunik, Outer)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('pria')}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  Koleksi Batik Pria (Kemeja Slimfit)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('couple')}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  Sarimbit Batik Couple Pasangan
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('family')}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  Family Set & Seragam Acara
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('all');
                    if (onSearchChange) onSearchChange('Promo');
                  }}
                  className="hover:text-[#E8B9B0] transition-colors font-bold text-[#E8B9B0] text-left flex items-center gap-1"
                >
                  <span>Promo & Sale Diskon</span>
                  <span className="text-[9px] bg-[#E8B9B0] text-[#1A1614] px-1 rounded font-bold">-30%</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Bantuan (FAQ, Cara Pesan, Kebijakan Retur, Panduan Ukuran) */}
          <div className="space-y-3">
            <h3 className="font-serif text-sm font-bold text-[#C9A96E] uppercase tracking-widest">
              Pusat Bantuan
            </h3>
            
            <ul className="space-y-2 text-[#E5DCD2]/90">
              <li>
                <button
                  onClick={() => onOpenHelp && onOpenHelp('faq')}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  FAQ (Pertanyaan Populer)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenHelp && onOpenHelp('order')}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  Cara Pemesanan
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenHelp && onOpenHelp('return')}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  Kebijakan Retur 7 Hari
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenSizeGuide}
                  className="hover:text-[#C9A96E] transition-colors text-left text-[#E8B9B0] font-semibold"
                >
                  Panduan & Simulator Ukuran
                </button>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Kontak (alamat, jam operasional, WhatsApp, email) */}
          <div className="space-y-3">
            <h3 className="font-serif text-sm font-bold text-[#C9A96E] uppercase tracking-widest">
              Kontak Showroom
            </h3>
            
            <div className="space-y-2.5 text-[#E5DCD2]/90">
              <a
  href="https://maps.app.goo.gl/KrftAjWjHffVFC7L8"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-start gap-2 hover:text-[#C9A96E] transition-colors"
>
                <MapPin className="w-4 h-4 text-[#C9A96E] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-[11px]">Pekalongan Showroom:</strong>
                  <span>Kelurahan Pekuncen Rt.2 Rw.2 No.31, Pekuncen, Kec. Wiradesa, Kabupaten Pekalongan, Jawa Tengah 51152</span>
                </div>
              </a>

              <div className="flex items-center gap-2 pt-1">
                <Clock className="w-4 h-4 text-[#C9A96E] shrink-0" />
                <span>Jam Operasional: 08:00 - 16:00 WIB</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>WhatsApp: +62 815-4201-0451</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C9A96E] shrink-0" />
                <span>Email: support@unobatik.co.id</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright + Metode Pembayaran Transfer Bank & E-Wallet */}
        <div className="pt-8 border-t border-[#2A2420] text-xs text-[#8C827A] flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} UNO BATIK Modern Boutique. All rights reserved.</p>
          
          {/* Payment Badges */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="text-[10px] uppercase tracking-wider text-[#8C827A] mr-1">
              Metode Pembayaran:
            </span>
            <span className="px-2 py-0.5 bg-[#261F1B] rounded border border-[#3A3029] text-gray-300 font-bold text-[10px]">QRIS</span>
            <span className="px-2 py-0.5 bg-[#261F1B] rounded border border-[#3A3029] text-gray-300 font-bold text-[10px]">BCA</span>
            <span className="px-2 py-0.5 bg-[#261F1B] rounded border border-[#3A3029] text-gray-300 font-bold text-[10px]">Mandiri</span>
            <span className="px-2 py-0.5 bg-[#261F1B] rounded border border-[#3A3029] text-gray-300 font-bold text-[10px]">BRI</span>
            <span className="px-2 py-0.5 bg-[#261F1B] rounded border border-[#3A3029] text-gray-300 font-bold text-[10px]">BNI</span>
            <span className="px-2 py-0.5 bg-[#261F1B] rounded border border-[#3A3029] text-gray-300 font-bold text-[10px]">ShopeePay</span>
            <span className="px-2 py-0.5 bg-[#261F1B] rounded border border-[#3A3029] text-gray-300 font-bold text-[10px]">GoPay</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
