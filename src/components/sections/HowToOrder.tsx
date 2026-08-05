import React from 'react';
import { ShoppingBag, MessageCircle, CreditCard, Truck, HelpCircle } from 'lucide-react';
import { generateHelpWaLink } from '../../utils/whatsapp';

export const HowToOrder: React.FC = () => {
  const steps = [
    {
      num: '1',
      icon: ShoppingBag,
      title: 'Pilih Produk',
      desc: 'Jelajahi koleksi & pilih item favorit'
    },
    {
      num: '2',
      icon: MessageCircle,
      title: 'Klik Pesan via WhatsApp',
      desc: 'Tombol otomatis mengisi detail produk'
    },
    {
      num: '3',
      icon: CreditCard,
      title: 'Konfirmasi & Bayar',
      desc: 'Transfer/e-wallet, admin kirim invoice'
    },
    {
      num: '4',
      icon: Truck,
      title: 'Barang Dikirim',
      desc: 'Dapatkan nomor resi untuk pelacakan'
    },
  ];

  return (
    <section className="py-16 bg-[#FBF6F1] border-b border-[#E5DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#C9A96E]">
            CARA PESAN (HOW TO ORDER)
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1614]">
            Cara Belanja di UNO BATIK
          </h2>
          <p className="text-xs text-[#6E645E]">
            Sistem checkout praktis via Chat Commerce WhatsApp tanpa perlu daftar akun yang rumit
          </p>
          <div className="w-12 h-0.5 bg-[#C9A96E] mx-auto mt-3" />
        </div>

        {/* 4 Steps Horizontal Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white p-6 rounded-2xl border border-[#E5DCD2] shadow-xs relative group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1A1614] text-[#C9A96E] flex items-center justify-center shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-3xl font-extrabold text-[#E5DCD2] group-hover:text-[#C9A96E] transition-colors">
                      0{step.num}
                    </span>
                  </div>

                  <h3 className="font-serif text-base font-bold text-[#1A1614] mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#6E645E] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F1E8DF] text-[11px] font-semibold text-[#C9A96E] flex items-center gap-1">
                  <span>Langkah {step.num} dari 4</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Large Button: Ada Pertanyaan? Chat Kami */}
        <div className="mt-12 text-center">
          <a
            href={generateHelpWaLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl text-sm font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
          >
            <HelpCircle className="w-5 h-5" />
            <span>Ada Pertanyaan? Chat Kami</span>
          </a>
        </div>

      </div>
    </section>
  );
};
