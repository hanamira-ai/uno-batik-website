import React, { useState } from 'react';
import { X, Ruler, CheckCircle2, MessageCircle, Info } from 'lucide-react';

interface SizeCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeCalculatorModal: React.FC<SizeCalculatorModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [gender, setGender] = useState<'wanita' | 'pria'>('wanita');
  const [chestCm, setChestCm] = useState<string>('92');
  const [heightCm, setHeightCm] = useState<string>('162');
  const [weightKg, setWeightKg] = useState<string>('55');
  const [result, setResult] = useState<{ size: string; note: string } | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const chest = parseFloat(chestCm) || 90;

    if (gender === 'wanita') {
      if (chest <= 88) {
        setResult({ size: 'S', note: 'Lingkar Dada 84 - 88 cm (Fit Press Body)' });
      } else if (chest <= 94) {
        setResult({ size: 'M', note: 'Lingkar Dada 90 - 94 cm (Sangat Direkomendasikan)' });
      } else if (chest <= 100) {
        setResult({ size: 'L', note: 'Lingkar Dada 96 - 100 cm (Nyaman & Flattering)' });
      } else if (chest <= 108) {
        setResult({ size: 'XL', note: 'Lingkar Dada 102 - 108 cm' });
      } else if (chest <= 116) {
        setResult({ size: 'XXL', note: 'Lingkar Dada 110 - 116 cm' });
      } else {
        setResult({ size: 'Custom Size', note: 'Lingkar Dada di atas 116 cm - Kami siap jahitkan ukuran khusus tanpa biaya mahal!' });
      }
    } else {
      if (chest <= 96) {
        setResult({ size: 'S', note: 'Lingkar Dada 92 - 96 cm (Slimfit)' });
      } else if (chest <= 102) {
        setResult({ size: 'M', note: 'Lingkar Dada 98 - 102 cm (Slimfit Ideal)' });
      } else if (chest <= 108) {
        setResult({ size: 'L', note: 'Lingkar Dada 104 - 108 cm' });
      } else if (chest <= 114) {
        setResult({ size: 'XL', note: 'Lingkar Dada 110 - 114 cm' });
      } else if (chest <= 122) {
        setResult({ size: 'XXL', note: 'Lingkar Dada 116 - 122 cm' });
      } else {
        setResult({ size: 'Custom Size', note: 'Jahitan khusus kemeja jumbo / ekstra panjang' });
      }
    }
  };

  const handleConsultWA = () => {
    const sizeText = result ? result.size : 'Saran Ukuran';
    const msg = encodeURIComponent(
      `Halo UNO BATIK, saya ingin konsultasi ukuran batik ${gender}:\n- Lingkar Dada: ${chestCm} cm\n- Tinggi: ${heightCm} cm\n- Berat: ${weightKg} kg\n\nHasil rekomendasi website: *${sizeText}*. Apakah ukuran ini cocok untuk baju batik pilihan saya? Terima kasih!`
    );
    window.open(`https://wa.me/6281542010451?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#E5DCD2] p-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E5DCD2] mb-5">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-[#C9A96E]" />
            <h3 className="font-serif text-lg font-bold text-[#1A1614]">
              Panduan & Simulator Ukuran
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#FBF6F1] text-[#1A1614] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Gender Toggle */}
        <div className="grid grid-cols-2 gap-2 mb-5 p-1 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2]">
          <button
            type="button"
            onClick={() => { setGender('wanita'); setResult(null); }}
            className={`py-2 rounded-lg text-xs font-bold transition-all ${
              gender === 'wanita' ? 'bg-[#1A1614] text-white shadow-sm' : 'text-[#6E645E]'
            }`}
          >
            Koleksi Wanita
          </button>
          <button
            type="button"
            onClick={() => { setGender('pria'); setResult(null); }}
            className={`py-2 rounded-lg text-xs font-bold transition-all ${
              gender === 'pria' ? 'bg-[#1A1614] text-white shadow-sm' : 'text-[#6E645E]'
            }`}
          >
            Koleksi Pria
          </button>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleCalculate} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1A1614] mb-1 uppercase tracking-wider">
              Lingkar Dada (LD) - cm
            </label>
            <input
              type="number"
              value={chestCm}
              onChange={(e) => setChestCm(e.target.value)}
              placeholder="Contoh: 92"
              className="w-full px-3.5 py-2.5 bg-[#FBF6F1] border border-[#E5DCD2] rounded-xl text-sm font-semibold focus:outline-none focus:border-[#C9A96E]"
              required
            />
            <p className="text-[11px] text-[#8C827A] mt-1 flex items-center gap-1">
              <Info className="w-3 h-3 text-[#C9A96E]" /> Ukur melingkar pada bagian dada paling menonjol
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#1A1614] mb-1 uppercase tracking-wider">
                Tinggi Badan (cm)
              </label>
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FBF6F1] border border-[#E5DCD2] rounded-xl text-sm font-semibold focus:outline-none focus:border-[#C9A96E]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1A1614] mb-1 uppercase tracking-wider">
                Berat Badan (kg)
              </label>
              <input
                type="number"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FBF6F1] border border-[#E5DCD2] rounded-xl text-sm font-semibold focus:outline-none focus:border-[#C9A96E]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#1A1614] text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#C9A96E] transition-colors"
          >
            Hitung Ukuran Pas Saya
          </button>
        </form>

        {/* Calculation Result */}
        {result && (
          <div className="mt-5 p-4 bg-[#E8B9B0]/20 rounded-xl border border-[#E8B9B0] animate-fade-in text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#1A1614] font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-[#25D366]" /> Hasil Rekomendasi
            </div>
            <div className="font-serif text-3xl font-bold text-[#1A1614]">
              Ukuran {result.size}
            </div>
            <p className="text-xs text-[#6E645E]">
              {result.note}
            </p>
          </div>
        )}

        {/* Direct WA Consult */}
        <div className="mt-5 pt-4 border-t border-[#E5DCD2] text-center">
          <p className="text-xs text-[#8C827A] mb-2">
            Ragu dengan ukuran? Tim Fashion Advisor UNO BATIK siap bantu secara gratis:
          </p>
          <button
            onClick={handleConsultWA}
            className="w-full py-2.5 px-4 bg-[#25D366] text-white rounded-xl text-xs font-bold hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Konsultasi Ukuran via WhatsApp</span>
          </button>
        </div>

      </div>
    </div>
  );
};
