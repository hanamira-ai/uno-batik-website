import React, { useState } from 'react';
import { Users, Calculator, MessageCircle, Sparkles, Check } from 'lucide-react';

export const CustomUniformCalculator: React.FC = () => {
  const [motif, setMotif] = useState('Parang Royal Gold');
  const [material, setMaterial] = useState('Katun Primisima Lapis Furing (Adem)');
  const [womenQty, setWomenQty] = useState<number>(2);
  const [menQty, setMenQty] = useState<number>(2);
  const [kidsQty, setKidsQty] = useState<number>(1);

  const unitPrices = {
    women: 425000,
    men: 395000,
    kids: 245000,
  };

  const totalPieces = womenQty + menQty + kidsQty;

  // Bulk Discount: 5-9 pcs = 5% off, 10+ pcs = 12% off
  let discountPercent = 0;
  if (totalPieces >= 10) discountPercent = 12;
  else if (totalPieces >= 5) discountPercent = 5;

  const rawSubtotal =
    womenQty * unitPrices.women +
    menQty * unitPrices.men +
    kidsQty * unitPrices.kids;

  const discountAmount = Math.round((rawSubtotal * discountPercent) / 100);
  const totalEstimate = rawSubtotal - discountAmount;

  const formattedEstimate = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(totalEstimate);

  const handleSendQuoteWA = () => {
    const msg = encodeURIComponent(
      `*PENGAJUAN ESTIMASI SERAGAM FAMILY/EVENT*\n----------------------------------------\n• Motif Pilihan: ${motif}\n• Bahan: ${material}\n• Baju Wanita (Dress/Tunik): ${womenQty} pcs\n• Baju Pria (Kemeja): ${menQty} pcs\n• Baju Anak-Anak: ${kidsQty} pcs\n• Total Item: ${totalPieces} pcs\n` +
      (discountPercent > 0 ? `• Diskon Grosir: ${discountPercent}%\n` : '') +
      `• Estimasi Total Biaya: ${formattedEstimate}\n\nHalo UNO BATIK, saya mau pesan seragam dengan Rincian di atas. Mohon info pilihan katalog kain & durasi pengerjaannya. Terima kasih!`
    );

    window.open(`https://wa.me/6281542010451?text=${msg}`, '_blank');
  };

  return (
    <section className="py-16 bg-[#1A1614] text-[#F5EFE8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Explanation */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#E8B9B0] flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#C9A96E]" /> LAYANAN SERAGAM NIKAHAN & KELUARGA
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F5EFE8]">
              Hitung Estimasi Biaya Seragam Batik
            </h2>

            <p className="text-sm text-[#E5DCD2]/90 leading-relaxed font-light">
              Ingin tampil serasi bersama keluarga besar, panitia pernikahan, atau rekan kantor? UNO BATIK siap melayani pembuatan seragam batik custom dengan ukuran pas per anggota keluarga.
            </p>

            <ul className="space-y-2.5 pt-2 text-xs text-[#E5DCD2]">
              <li className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#C9A96E]/20 text-[#C9A96E] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>Bisa request motif & variasi warna khusus</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#C9A96E]/20 text-[#C9A96E] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>Bisa request ukuran khusus (S hingga 5XL)</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#C9A96E]/20 text-[#C9A96E] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>Diskon spesial hingga 12% untuk pemesanan seragam</span>
              </li>
            </ul>
          </div>

          {/* Right Interactive Calculator Box */}
          <div className="lg:col-span-7 bg-[#221B17] p-6 sm:p-8 rounded-2xl border border-[#C9A96E]/30 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-[#3A3029]">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-[#C9A96E]" />
                <h3 className="font-serif text-lg font-bold text-white">
                  Kalkulator Simulator Seragam
                </h3>
              </div>
              <span className="text-[10px] bg-[#E8B9B0] text-[#1A1614] font-bold px-2 py-0.5 rounded">
                Gratis Konsultasi
              </span>
            </div>

            {/* Motif & Material Picker */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#E8B9B0] mb-1.5 uppercase tracking-wider">
                  1. Pilih Motif Batik Utama
                </label>
                <select
                  value={motif}
                  onChange={(e) => setMotif(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#1A1614] border border-[#3A3029] rounded-xl text-xs font-semibold text-white focus:outline-none focus:border-[#C9A96E]"
                >
                  <option value="Parang Royal Gold">Parang Royal Gold (Eksklusif)</option>
                  <option value="Sekar Jagad Modern">Sekar Jagad Modern (Pastel)</option>
                  <option value="Kawung Harmony Classic">Kawung Harmony Classic</option>
                  <option value="Mega Mendung Indigo">Mega Mendung Indigo</option>
                  <option value="Lotus Blush Pink">Lotus Blush Pink (Warm)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#E8B9B0] mb-1.5 uppercase tracking-wider">
                  2. Pilih Pilihan Kain
                </label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#1A1614] border border-[#3A3029] rounded-xl text-xs font-semibold text-white focus:outline-none focus:border-[#C9A96E]"
                >
                  <option value="Katun Primisima Lapis Furing (Adem)">Katun Primisima + Furing Erro</option>
                  <option value="Viscose Silk Premium (Jatuh Mewah)">Viscose Silk Premium</option>
                  <option value="Sutra Halus Jacquard">Sutra Halus Jacquard</option>
                </select>
              </div>
            </div>

            {/* Quantity Controls */}
            <div>
              <label className="block text-xs font-bold text-[#E8B9B0] mb-2 uppercase tracking-wider">
                3. Jumlah Item Per Anggota:
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Women Qty */}
                <div className="p-3 bg-[#1A1614] rounded-xl border border-[#3A3029] flex items-center justify-between">
                  <div>
                    <span className="block text-xs font-bold text-white">Wanita</span>
                    <span className="text-[10px] text-gray-400">Dress/Tunik/Outer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setWomenQty(Math.max(0, womenQty - 1))}
                      className="w-7 h-7 bg-[#261F1B] rounded-lg text-white font-bold hover:bg-[#C9A96E] hover:text-[#1A1614]"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-white">{womenQty}</span>
                    <button
                      onClick={() => setWomenQty(womenQty + 1)}
                      className="w-7 h-7 bg-[#261F1B] rounded-lg text-white font-bold hover:bg-[#C9A96E] hover:text-[#1A1614]"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Men Qty */}
                <div className="p-3 bg-[#1A1614] rounded-xl border border-[#3A3029] flex items-center justify-between">
                  <div>
                    <span className="block text-xs font-bold text-white">Pria</span>
                    <span className="text-[10px] text-gray-400">Kemeja Lengan/Pendek</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setMenQty(Math.max(0, menQty - 1))}
                      className="w-7 h-7 bg-[#261F1B] rounded-lg text-white font-bold hover:bg-[#C9A96E] hover:text-[#1A1614]"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-white">{menQty}</span>
                    <button
                      onClick={() => setMenQty(menQty + 1)}
                      className="w-7 h-7 bg-[#261F1B] rounded-lg text-white font-bold hover:bg-[#C9A96E] hover:text-[#1A1614]"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Kids Qty */}
                <div className="p-3 bg-[#1A1614] rounded-xl border border-[#3A3029] flex items-center justify-between">
                  <div>
                    <span className="block text-xs font-bold text-white">Anak-Anak</span>
                    <span className="text-[10px] text-gray-400">Pria/Wanita</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setKidsQty(Math.max(0, kidsQty - 1))}
                      className="w-7 h-7 bg-[#261F1B] rounded-lg text-white font-bold hover:bg-[#C9A96E] hover:text-[#1A1614]"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-white">{kidsQty}</span>
                    <button
                      onClick={() => setKidsQty(kidsQty + 1)}
                      className="w-7 h-7 bg-[#261F1B] rounded-lg text-white font-bold hover:bg-[#C9A96E] hover:text-[#1A1614]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Total Estimate Calculation Display */}
            <div className="p-4 bg-[#1A1614] rounded-xl border border-[#C9A96E]/40 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <span className="text-xs text-gray-400 block">
                  Total Seragam: <strong className="text-white">{totalPieces} pcs</strong>
                  {discountPercent > 0 && (
                    <span className="text-[#25D366] font-bold ml-2">
                      (Hemat {discountPercent}% Diskon Seragam)
                    </span>
                  )}
                </span>
                <span className="font-serif text-2xl font-bold text-[#C9A96E]">
                  {formattedEstimate}
                </span>
              </div>

              <button
                onClick={handleSendQuoteWA}
                className="w-full sm:w-auto py-3 px-6 bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Minta Penawaran via WA</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
