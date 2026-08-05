import React from 'react';
import { Award, Sparkles, Truck, RefreshCw, ShieldCheck } from 'lucide-react';

export const TrustBar: React.FC = () => {
  const trusts = [
    {
      icon: Award,
      title: 'Kualitas Premium',
      desc: 'Kain & jahitan pilihan'
    },
    {
      icon: Sparkles,
      title: 'Motif Otentik',
      desc: 'Desain original, bukan printing sembarangan'
    },
    {
      icon: Truck,
      title: 'Pengiriman Cepat',
      desc: 'Ke seluruh Indonesia'
    },
    {
      icon: RefreshCw,
      title: 'Retur Mudah',
      desc: 'Tukar ukuran tanpa ribet'
    },
    {
      icon: ShieldCheck,
      title: 'Pembayaran Aman',
      desc: 'Transfer, e-wallet, COD area tertentu'
    }
  ];

  return (
    <section className="bg-white py-8 border-b border-[#E5DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {trusts.map((t, idx) => {
            const Icon = t.icon;
            return (
              <div
                key={idx}
                className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 p-3.5 rounded-xl bg-[#FBF6F1] border border-[#E5DCD2]/60 hover:border-[#C9A96E] transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#1A1614] text-[#C9A96E] flex items-center justify-center shrink-0 shadow-xs">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-xs font-bold text-[#1A1614] uppercase tracking-wider">
                    {t.title}
                  </h4>
                  <p className="text-[11px] text-[#6E645E] mt-0.5 leading-snug">
                    {t.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
