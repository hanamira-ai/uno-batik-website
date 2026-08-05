import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-16 bg-[#F7EBE8] text-[#1A1614] border-t border-[#E5DCD2] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
        
        <div className="w-12 h-12 rounded-full bg-white text-[#C9A96E] flex items-center justify-center mx-auto shadow-md border border-[#E5DCD2]">
          <Mail className="w-6 h-6" />
        </div>

        <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-[#C9A96E] block">
          LANGGANAN NEWSLETTER
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1A1614] tracking-tight">
          Jadi yang pertama tahu koleksi & promo terbaru
        </h2>

        <p className="text-xs sm:text-sm text-[#6E645E] leading-relaxed max-w-xl mx-auto font-light">
          Dapatkan pemberitahuan eksklusif mengenai rilis busana batik terbaru, katalog terbatas, serta voucher diskon khusus bagi pelanggan setia UNO BATIK.
        </p>

        {subscribed ? (
          <div className="p-4 bg-[#25D366]/15 border border-[#25D366] rounded-xl text-xs text-[#1A1614] max-w-md mx-auto flex items-center justify-center gap-2 animate-fade-in shadow-xs">
            <CheckCircle2 className="w-5 h-5 text-[#25D366]" />
            <span className="font-medium">Terima kasih! Anda telah terdaftar untuk menerima katalog & promo eksklusif kami.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2">
            <input
              type="email"
              placeholder="Masukkan alamat email Anda..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 bg-white border border-[#E5DCD2] rounded-xl text-xs text-[#1A1614] placeholder:text-gray-400 focus:outline-none focus:border-[#C9A96E] shadow-xs"
              required
            />
            <button
              type="submit"
              className="py-3 px-7 bg-[#1A1614] hover:bg-[#C9A96E] text-white hover:text-[#1A1614] rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 shrink-0 shadow-md hover:scale-105 active:scale-95"
            >
              Subscribe
            </button>
          </form>
        )}

      </div>
    </section>
  );
};

