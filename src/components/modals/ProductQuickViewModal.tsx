import React, { useState } from 'react';
import { X, Heart, MessageCircle, ShoppingBag, Check, ShieldCheck, Ruler, Truck } from 'lucide-react';
import { Product } from '../../types';
import { Badge } from '../ui/Badge';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, selectedSize: string, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onOpenSizeGuide: () => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onOpenSizeGuide,
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [quantity, setQuantity] = useState<number>(1);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);

  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(product.price);

  const formattedOriginalPrice = product.originalPrice
    ? new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
      }).format(product.originalPrice)
    : null;

  const handleAddCart = () => {
    onAddToCart(product, selectedSize, quantity);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  const handleDirectWA = () => {
    const totalMsgPrice = new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(product.price * quantity);

    const message = encodeURIComponent(
      `Halo UNO BATIK, saya ingin pesan langsung produk ini:\n\n*${product.name}*\n• Ukuran: ${selectedSize}\n• Jumlah: ${quantity} pcs\n• Total: ${totalMsgPrice}\n• Motif Batik: ${product.batikMotif}\n• Bahan: ${product.material}\n\nMohon petunjuk pembayaran & alamat pengiriman. Terima kasih!`
    );
    window.open(`https://wa.me/6281542010451?text=${message}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row my-auto border border-[#E5DCD2]">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 text-[#1A1614] hover:bg-[#1A1614] hover:text-white transition-colors shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Images */}
        <div className="w-full md:w-1/2 bg-[#FBF6F1] p-4 flex flex-col justify-between">
          <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3 bg-white border border-[#E5DCD2]">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute top-3 left-3 flex flex-col gap-1">
              {product.isBestSeller && <Badge variant="accent">Best Seller</Badge>}
              <Badge variant="outline">{product.subcategory}</Badge>
            </div>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-16 h-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImage === idx ? 'border-[#C9A96E] scale-105 shadow-md' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Product Details & Purchase Form */}
        <div className="w-full md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between max-h-[90vh] md:max-h-none">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-semibold">
                UNO BATIK • {product.batikMotif}
              </span>
              <button
                onClick={() => onToggleWishlist(product)}
                className="flex items-center gap-1 text-xs text-[#6E645E] hover:text-[#1A1614]"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#E8B9B0] text-[#E8B9B0]' : ''}`} />
                <span>{isWishlisted ? 'Tersimpan' : 'Wishlist'}</span>
              </button>
            </div>

            <h2 className="font-serif text-2xl font-bold text-[#1A1614] mb-2">
              {product.name}
            </h2>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-2xl font-bold text-[#1A1614]">{formattedPrice}</span>
              {formattedOriginalPrice && (
                <span className="text-sm text-gray-400 line-through">{formattedOriginalPrice}</span>
              )}
              <span className="text-xs text-[#25D366] bg-[#25D366]/10 px-2 py-0.5 rounded font-medium ml-auto">
                Stok Tersedia ({product.stock} pcs)
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-[#4A423C] mb-4 leading-relaxed">
              {product.description}
            </p>

            {/* Material & Spec Box */}
            <div className="bg-[#FBF6F1] p-3 rounded-lg border border-[#E5DCD2] text-xs text-[#211D1B] space-y-1.5 mb-5">
              <div className="flex justify-between">
                <span className="text-[#8C827A]">Bahan Utama:</span>
                <span className="font-semibold">{product.material}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C827A]">Motif Batik:</span>
                <span className="font-semibold">{product.batikMotif}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C827A]">Kategori:</span>
                <span className="font-semibold uppercase">{product.category}</span>
              </div>
            </div>

            {/* Size Picker */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-[#1A1614] uppercase tracking-wider">
                  Pilih Ukuran:
                </label>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="text-xs text-[#C9A96E] hover:underline flex items-center gap-1 font-medium"
                >
                  <Ruler className="w-3.5 h-3.5" /> Panduan & Simulator Size
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all ${
                      selectedSize === size
                        ? 'bg-[#1A1614] text-white border-[#1A1614] shadow-md'
                        : 'bg-white text-[#211D1B] border-[#E5DCD2] hover:border-[#C9A96E]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6 flex items-center gap-4">
              <label className="text-xs font-bold text-[#1A1614] uppercase tracking-wider">
                Jumlah:
              </label>
              <div className="flex items-center border border-[#E5DCD2] rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-base font-bold text-[#1A1614] hover:bg-[#FBF6F1]"
                >
                  -
                </button>
                <span className="px-4 py-1.5 text-sm font-semibold text-[#1A1614]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-base font-bold text-[#1A1614] hover:bg-[#FBF6F1]"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-2.5 pt-4 border-t border-[#E5DCD2]">
            <button
              type="button"
              onClick={handleDirectWA}
              className="w-full py-3 px-4 bg-[#25D366] text-white rounded-xl font-bold text-sm hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Pesan Langsung via WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={handleAddCart}
              className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 border ${
                addedSuccess
                  ? 'bg-[#1A1614] text-[#E8B9B0] border-[#1A1614]'
                  : 'bg-[#1A1614] text-white border-[#1A1614] hover:bg-[#211D1B]'
              }`}
            >
              {addedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-[#25D366]" />
                  <span>Berhasil Ditambahkan ke Keranjang!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Tambah ke Keranjang Belanja</span>
                </>
              )}
            </button>

            {/* Guarantees micro-copy */}
            <div className="pt-2 flex items-center justify-between text-[11px] text-[#8C827A]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9A96E]" /> Garansi Tukar Size
              </span>
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#C9A96E]" /> Kirim Seluruh Indonesia
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
