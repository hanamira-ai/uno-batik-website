import React, { useState } from 'react';
import { X, User, ShoppingBag, ShieldCheck, Award, Heart, Key, CheckCircle } from 'lucide-react';

interface UserAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UserAccountModal: React.FC<UserAccountModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'login'>('profile');
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [phone, setPhone] = useState('081234567890');
  const [name, setName] = useState('Ibu Pertiwi');
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#E5DCD2] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-5 bg-[#1A1614] text-white flex items-center justify-between border-b border-[#2A2420]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#261F1B] border border-[#C9A96E] text-[#C9A96E] flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-[#F5EFE8]">
                {isLoggedIn ? `Halo, ${name}` : 'Akun Pelanggan UNO BATIK'}
              </h3>
              <p className="text-[11px] text-[#C9A96E]">
                {isLoggedIn ? 'VIP Gold Member • 120 Poin Batik' : 'Masuk untuk mengecek pesanan & voucher'}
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
        <div className="flex border-b border-[#E5DCD2] bg-[#FBF6F1] text-xs font-bold">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 text-center border-b-2 transition-colors ${
              activeTab === 'profile'
                ? 'border-[#C9A96E] text-[#1A1614] bg-white'
                : 'border-transparent text-[#8C827A] hover:text-[#1A1614]'
            }`}
          >
            Profil & Alamat
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 text-center border-b-2 transition-colors ${
              activeTab === 'orders'
                ? 'border-[#C9A96E] text-[#1A1614] bg-white'
                : 'border-transparent text-[#8C827A] hover:text-[#1A1614]'
            }`}
          >
            Riwayat Pesanan (2)
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
          
          {activeTab === 'profile' && (
            <div className="space-y-4 text-xs">
              {isSaved && (
                <div className="p-3 bg-[#25D366]/10 border border-[#25D366] rounded-xl text-[#1A1614] flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Profil dan alamat berhasil diperbarui!</span>
                </div>
              )}

              <div>
                <label className="block font-bold text-[#1A1614] mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FBF6F1] border border-[#E5DCD2] rounded-xl focus:outline-none focus:border-[#C9A96E] text-[#1A1614]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#1A1614] mb-1">Nomor WhatsApp</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FBF6F1] border border-[#E5DCD2] rounded-xl focus:outline-none focus:border-[#C9A96E] text-[#1A1614]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#1A1614] mb-1">Alamat Utama Pengiriman</label>
                <textarea
                  rows={3}
                  defaultValue="Jl. Wijaya II No. 45, Kebayoran Baru, Jakarta Selatan 12160"
                  className="w-full px-3 py-2 bg-[#FBF6F1] border border-[#E5DCD2] rounded-xl focus:outline-none focus:border-[#C9A96E] text-[#1A1614]"
                />
              </div>

              <div className="p-3 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#C9A96E]" />
                  <div>
                    <strong className="block text-[#1A1614]">Status Member VIP Gold</strong>
                    <span className="text-[10px] text-[#8C827A]">Dapatkan cashback 5% tiap belanja</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-[#1A1614] text-[#C9A96E] rounded-lg text-[10px] font-bold">
                  AKTIF
                </span>
              </div>

              <button
                onClick={() => {
                  setIsSaved(true);
                  setTimeout(() => setIsSaved(false), 3000);
                }}
                className="w-full py-3 bg-[#1A1614] hover:bg-[#C9A96E] hover:text-[#1A1614] text-white rounded-xl font-bold uppercase tracking-widest text-xs transition-colors"
              >
                Simpan Perubahan
              </button>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-3">
              {/* Order 1 */}
              <div className="p-4 bg-[#FBF6F1] rounded-2xl border border-[#E5DCD2] space-y-2 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#E5DCD2]">
                  <div>
                    <span className="font-bold text-[#1A1614]">#UNO-20260715-08</span>
                    <span className="block text-[10px] text-[#8C827A]">15 Juli 2026</span>
                  </div>
                  <span className="px-2.5 py-1 bg-[#25D366]/20 text-[#20bd5a] font-bold rounded-lg text-[10px]">
                    Selesai & Terkirim
                  </span>
                </div>
                
                <div className="flex items-center gap-3 py-1">
                  <div className="w-10 h-10 rounded-lg bg-gray-200 shrink-0 overflow-hidden border border-[#E5DCD2]">
                    <img src="https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&q=80&w=200" alt="Batik" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <strong className="block text-[#1A1614]">Griya Parang Silk Dress (Size M)</strong>
                    <span className="text-[10px] text-[#C9A96E]">Qty: 1 • Rp 485.000</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E5DCD2] flex justify-between items-center text-[11px]">
                  <span className="text-[#6E645E]">Resi: JNT-8823901928</span>
                  <a
                    href="https://wa.me/6281542010451?text=Halo%20UNO%20BATIK%2C%20mau%20tanya%20pesanan%20UNO-20260715-08"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C9A96E] font-bold hover:underline"
                  >
                    Bantuan Pesanan
                  </a>
                </div>
              </div>

              {/* Order 2 */}
              <div className="p-4 bg-[#FBF6F1] rounded-2xl border border-[#E5DCD2] space-y-2 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#E5DCD2]">
                  <div>
                    <span className="font-bold text-[#1A1614]">#UNO-20260728-12</span>
                    <span className="block text-[10px] text-[#8C827A]">28 Juli 2026</span>
                  </div>
                  <span className="px-2.5 py-1 bg-[#C9A96E]/20 text-[#C9A96E] font-bold rounded-lg text-[10px]">
                    Dalam Pengiriman
                  </span>
                </div>

                <div className="flex items-center gap-3 py-1">
                  <div className="w-10 h-10 rounded-lg bg-gray-200 shrink-0 overflow-hidden border border-[#E5DCD2]">
                    <img src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=200" alt="Batik" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <strong className="block text-[#1A1614]">Prabu Sekar Lengan Panjang (Size XL)</strong>
                    <span className="text-[10px] text-[#C9A96E]">Qty: 1 • Rp 395.000</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E5DCD2] flex justify-between items-center text-[11px]">
                  <span className="text-[#6E645E]">Kurir: JNE YES</span>
                  <a
                    href="https://wa.me/6281542010451?text=Halo%20UNO%20BATIK%2C%20mau%20lacak%20pesanan%20UNO-20260728-12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C9A96E] font-bold hover:underline"
                  >
                    Lacak Pengiriman
                  </a>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
