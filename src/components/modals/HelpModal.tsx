import React, { useState } from 'react';
import { X, HelpCircle, ShieldCheck, Truck, RefreshCw, MessageCircle } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'faq' | 'order' | 'return' | 'size';
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose, defaultTab = 'faq' }) => {
  const [activeTab, setActiveTab] = useState<'faq' | 'order' | 'return' | 'size'>(defaultTab);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#E5DCD2] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-[#1A1614] text-white flex items-center justify-between border-b border-[#2A2420]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#261F1B] border border-[#C9A96E] text-[#C9A96E] flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-[#F5EFE8]">
                Pusat Bantuan & Layanan Pelanggan
              </h3>
              <p className="text-[11px] text-[#C9A96E]">
                UNO BATIK Modern Boutique Support
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#261F1B] text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-[#E5DCD2] bg-[#FBF6F1] text-xs font-bold overflow-x-auto">
          <button
            onClick={() => setActiveTab('faq')}
            className={`flex-1 py-3 px-4 text-center border-b-2 whitespace-nowrap transition-colors ${
              activeTab === 'faq'
                ? 'border-[#C9A96E] text-[#1A1614] bg-white'
                : 'border-transparent text-[#8C827A] hover:text-[#1A1614]'
            }`}
          >
            FAQ (Pertanyaan)
          </button>
          <button
            onClick={() => setActiveTab('order')}
            className={`flex-1 py-3 px-4 text-center border-b-2 whitespace-nowrap transition-colors ${
              activeTab === 'order'
                ? 'border-[#C9A96E] text-[#1A1614] bg-white'
                : 'border-transparent text-[#8C827A] hover:text-[#1A1614]'
            }`}
          >
            Cara Pemesanan
          </button>
          <button
            onClick={() => setActiveTab('return')}
            className={`flex-1 py-3 px-4 text-center border-b-2 whitespace-nowrap transition-colors ${
              activeTab === 'return'
                ? 'border-[#C9A96E] text-[#1A1614] bg-white'
                : 'border-transparent text-[#8C827A] hover:text-[#1A1614]'
            }`}
          >
            Kebijakan Retur 7 Hari
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[65vh] overflow-y-auto text-xs space-y-4 leading-relaxed">
          
          {activeTab === 'faq' && (
            <div className="space-y-3">
              <div className="p-4 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2]">
                <strong className="block text-[#1A1614] font-bold text-sm mb-1">
                  1. Apakah batik UNO mudah luntur saat dicuci?
                </strong>
                <p className="text-[#6E645E]">
                  Batik UNO menggunakan bahan kain katun primisima premium & viscose sutra pilihan. Pencucian pertama disarankan menggunakan Lerak atau shampoo lembut secara manual (hand wash) tanpa diperas keras untuk menjaga keaslian warna motif.
                </p>
              </div>

              <div className="p-4 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2]">
                <strong className="block text-[#1A1614] font-bold text-sm mb-1">
                  2. Bisakah saya pesan seragam batik khusus keluarga atau kantor?
                </strong>
                <p className="text-[#6E645E]">
                  Tentu! Kami menyediakan layanan penjahitan seragam custom mulai dari minimal 5 pcs dengan diskon kuantitas khusus hingga 25%.
                </p>
              </div>

              <div className="p-4 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2]">
                <strong className="block text-[#1A1614] font-bold text-sm mb-1">
                  3. Berapa lama pengiriman pesanan batik?
                </strong>
                <p className="text-[#6E645E]">
                  Untuk wilayah Jabodetabek pengiriman membutuhkan waktu 1-2 hari kerja. Untuk luar Pulau Jawa berkisar 2-4 hari kerja dengan ekspedisi JNE/J&T Express.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'order' && (
            <div className="space-y-4">
              <div className="flex gap-3 items-start p-3 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2]">
                <div className="w-8 h-8 rounded-full bg-[#1A1614] text-[#C9A96E] font-serif font-bold flex items-center justify-center shrink-0">1</div>
                <div>
                  <strong className="block text-[#1A1614] font-bold">Pilih Motif & Ukuran</strong>
                  <p className="text-[#6E645E] mt-0.5">Pilih produk favorit Anda dari katalog batik wanita, pria, atau couple set. Gunakan Simulator Ukuran untuk memastikan ukuran S/M/L/XL/XXL yang paling pas.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start p-3 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2]">
                <div className="w-8 h-8 rounded-full bg-[#1A1614] text-[#C9A96E] font-serif font-bold flex items-center justify-center shrink-0">2</div>
                <div>
                  <strong className="block text-[#1A1614] font-bold">Checkout Web atau WhatsApp</strong>
                  <p className="text-[#6E645E] mt-0.5">Klik "Tambah ke Keranjang" untuk checkout langsung di website, atau klik "Pesan via WhatsApp" untuk berkonsultasi langsung dengan Fashion Advisor kami.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start p-3 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2]">
                <div className="w-8 h-8 rounded-full bg-[#1A1614] text-[#C9A96E] font-serif font-bold flex items-center justify-center shrink-0">3</div>
                <div>
                  <strong className="block text-[#1A1614] font-bold">Pembayaran & Pengiriman</strong>
                  <p className="text-[#6E645E] mt-0.5">Lakukan pembayaran via QRIS, Transfer Bank (BCA, Mandiri, BRI), atau e-Wallet. Pesanan Anda dikemas dalam kotak boutique eksklusif & dikirim hari yang sama.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'return' && (
            <div className="space-y-3">
              <div className="p-4 bg-[#25D366]/10 border border-[#25D366] rounded-xl text-[#1A1614] space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm text-[#20bd5a]">
                  <RefreshCw className="w-5 h-5" />
                  <span>Jaminan Garansi Tukar Ukuran 7 Hari</span>
                </div>
                <p className="text-[#6E645E]">
                  Kami memahami kenyamanan potongan batik sangat penting. Jika batik yang Anda terima terlalu besar atau terlalu kecil, Anda berhak melakukan penukaran size gratis dalam kurun waktu 7 hari setelah barang diterima.
                </p>
              </div>

              <div className="p-4 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2] space-y-2">
                <strong className="block font-bold text-[#1A1614]">Syarat & Ketentuan Retur:</strong>
                <ul className="list-disc pl-4 space-y-1 text-[#6E645E]">
                  <li>Batik belum pernah dicuci atau digunakan untuk acara.</li>
                  <li>Tag/label merek UNO BATIK masih terpasang utuh pada pakaian.</li>
                  <li>Konfirmasikan nomor pesanan Anda ke Customer Support WA kami.</li>
                </ul>
              </div>
            </div>
          )}

        </div>

        {/* Footer WhatsApp direct help */}
        <div className="p-4 bg-[#1A1614] text-white flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#2A2420]">
          <span className="text-xs text-[#E5DCD2]">Membutuhkan bantuan lain atau konsultasi batik?</span>
          <a
            href="https://wa.me/6281542010451?text=Halo%20UNO%20BATIK%2C%20saya%20butuh%20bantuan%20mengenai%20layanan"
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-4 bg-[#25D366] text-white rounded-xl text-xs font-bold hover:bg-[#20bd5a] transition-colors flex items-center gap-2 shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Chat CS WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};
