import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, MessageCircle, Tag, Check, ShieldCheck } from 'lucide-react';
import { CartItem } from '../../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const discountAmount = appliedDiscount
    ? Math.round((subtotal * appliedDiscount.percent) / 100)
    : 0;

  const total = Math.max(0, subtotal - discountAmount);

  const formattedSubtotal = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(subtotal);

  const formattedDiscount = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(discountAmount);

  const formattedTotal = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(total);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = couponCode.trim().toUpperCase();
    if (cleanCode === 'UNOFREE' || cleanCode === 'WELCOME10') {
      setAppliedDiscount({ code: cleanCode, percent: 10 });
      setCouponError('');
    } else {
      setCouponError('Kode voucher tidak valid. Coba: UNOFREE atau WELCOME10');
    }
  };

  const handleCheckoutWA = () => {
    if (cartItems.length === 0) return;

    let itemsListText = '';
    cartItems.forEach((item, idx) => {
      const itemTotalFormatted = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
      }).format(item.product.price * item.quantity);

      itemsListText += `${idx + 1}. *${item.product.name}*\n   - Ukuran: ${item.selectedSize}\n   - Motif: ${item.product.batikMotif}\n   - Qty: ${item.quantity} pcs (${itemTotalFormatted})\n\n`;
    });

    const message = encodeURIComponent(
      `*PEMESANAN UNO BATIK WEB*\n-------------------------------\n\n*Daftar Pesanan:*\n${itemsListText}-------------------------------\nSubtotal: ${formattedSubtotal}\n` +
      (appliedDiscount ? `Voucher (${appliedDiscount.code}): -${formattedDiscount}\n` : '') +
      `*Total Akhir: ${formattedTotal}*\n\nHalo Min, saya mau selesaikan pesanan di atas. Mohon info nomor rekening & format alamat pengirimannya ya. Terima kasih!`
    );

    window.open(`https://wa.me/6281542010451?text=${message}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-[#E5DCD2]">
          
          {/* Header */}
          <div className="p-4 bg-[#1A1614] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C9A96E]" />
              <h2 className="font-serif text-lg font-semibold tracking-wide">
                Keranjang Belanja ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Banner Promo */}
          <div className="bg-[#E8B9B0]/20 px-4 py-2 border-b border-[#E5DCD2] text-xs text-[#1A1614] flex items-center gap-2">
            <Tag className="w-3.5 h-3.5 text-[#C9A96E] shrink-0" />
            <span>Gunakan voucher <strong className="font-bold">UNOFREE</strong> untuk diskon 10%!</span>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FBF6F1] flex items-center justify-center border border-[#E5DCD2]">
                  <ShoppingBag className="w-8 h-8 text-[#C9A96E]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1A1614]">
                  Keranjang Masih Kosong
                </h3>
                <p className="text-xs text-[#6E645E]">
                  Jelajahi koleksi batik wanita, pria, couple, dan keluarga pilihan kami untuk mengisi keranjang Anda.
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#1A1614] text-white rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-[#C9A96E] transition-colors"
                >
                  Mulai Belanja
                </button>
              </div>
            ) : (
              <>
                {cartItems.map((item, index) => {
                  const itemPrice = new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    maximumFractionDigits: 0,
                  }).format(item.product.price * item.quantity);

                  return (
                    <div
                      key={`${item.product.id}-${item.selectedSize}-${index}`}
                      className="flex gap-3 p-3 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2] relative group"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-24 object-cover object-top rounded-lg bg-white shrink-0 border border-[#E5DCD2]"
                      />

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="font-serif text-sm font-bold text-[#1A1614] line-clamp-1">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => onRemoveItem(index)}
                              className="text-gray-400 hover:text-red-600 transition-colors p-1"
                              title="Hapus barang"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-xs text-[#8C827A] mt-0.5">
                            Ukuran: <span className="font-bold text-[#1A1614]">{item.selectedSize}</span>
                          </p>
                          <p className="text-[11px] text-[#C9A96E] font-medium">
                            {item.product.batikMotif}
                          </p>
                        </div>

                        <div className="flex justify-between items-center mt-2">
                          {/* Quantity control */}
                          <div className="flex items-center border border-[#E5DCD2] rounded-md bg-white">
                            <button
                              onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                              className="px-2 py-0.5 text-xs font-bold text-[#1A1614] hover:bg-[#FBF6F1]"
                            >
                              -
                            </button>
                            <span className="px-2.5 py-0.5 text-xs font-semibold text-[#1A1614]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                              className="px-2 py-0.5 text-xs font-bold text-[#1A1614] hover:bg-[#FBF6F1]"
                            >
                              +
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[#1A1614]">
                            {itemPrice}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Coupon Form */}
                <form onSubmit={handleApplyCoupon} className="pt-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Masukkan Kode Voucher (cth: UNOFREE)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 px-3 py-2 bg-white border border-[#E5DCD2] rounded-lg text-xs uppercase placeholder:normal-case focus:outline-none focus:border-[#C9A96E]"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 bg-[#1A1614] text-white text-xs font-semibold rounded-lg hover:bg-[#C9A96E] transition-colors"
                    >
                      Gunakan
                    </button>
                  </div>
                  {appliedDiscount && (
                    <p className="text-xs text-[#25D366] font-medium mt-1 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Voucher {appliedDiscount.code} berhasil dipasang (-10%)
                    </p>
                  )}
                  {couponError && (
                    <p className="text-xs text-red-500 mt-1">{couponError}</p>
                  )}
                </form>
              </>
            )}
          </div>

          {/* Footer Summary & Direct WhatsApp Checkout */}
          {cartItems.length > 0 && (
            <div className="p-4 bg-[#FBF6F1] border-t border-[#E5DCD2] space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#6E645E]">
                  <span>Subtotal Produk:</span>
                  <span className="font-semibold text-[#1A1614]">{formattedSubtotal}</span>
                </div>
                {appliedDiscount && (
                  <div className="flex justify-between text-[#25D366]">
                    <span>Potongan Voucher ({appliedDiscount.code}):</span>
                    <span className="font-semibold">-{formattedDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#6E645E]">
                  <span>Estimasi Ongkir:</span>
                  <span className="font-semibold text-[#25D366]">Hitung Otomatis via WA</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#1A1614] pt-2 border-t border-[#E5DCD2]">
                  <span>Total Biaya:</span>
                  <span className="text-[#1A1614] font-serif">{formattedTotal}</span>
                </div>
              </div>

              <button
                onClick={handleCheckoutWA}
                className="w-full py-3.5 px-4 bg-[#25D366] text-white rounded-xl font-bold text-sm hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Checkout Pesanan via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#8C827A]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9A96E]" />
                <span>Respons Tercepat 08:00 - 22:00 WIB</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
