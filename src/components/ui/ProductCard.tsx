import React from 'react';
import { Heart, ShoppingBag, Eye, MessageCircle, Star } from 'lucide-react';
import { Product } from '../../types';
import { generateWaLink } from '../../data/products';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  onAddToCart?: (product: Product, selectedSize?: string) => void;
  onToggleWishlist?: (product: Product) => void;
  isWishlisted?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false,
}) => {
  const imageUrl = product.image || (product.images && product.images[0]) || 'https://placehold.co/600x800/FBF6F1/1A1614?text=UNO+BATIK';
  
  const priceDisplay = product.priceFormatted || new Intl.NumberFormat('id-ID', {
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

  const colorList = product.colors || product.colorSwatches || [];

  const handlePesanWa = (e: React.MouseEvent) => {
    e.stopPropagation();
    const waUrl = generateWaLink(product.name, priceDisplay, typeof window !== 'undefined' ? window.location.href : '');
    window.open(waUrl, '_blank');
  };

  return (
    <div className="group relative bg-white rounded-xl overflow-hidden border border-[#E5DCD2] transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full">
      {/* Top Image Container - Aspect ratio 3:4, lazy load */}
      <div 
        className="relative aspect-[3/4] overflow-hidden bg-[#FBF6F1] cursor-pointer"
        onClick={() => onQuickView && onQuickView(product)}
      >
        <img
          src={imageUrl}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Overlay hover gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badge "BARU" if isNew=true (posisi kiri atas, background blush pink) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 items-start">
          {product.isNew && (
            <span className="bg-[#E8B9B0] text-[#1A1614] text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider shadow-sm">
              BARU
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-[#C9A96E] text-[#1A1614] text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist / heart outline icon at top right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (onToggleWishlist) onToggleWishlist(product);
          }}
          aria-label="Wishlist"
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-200 z-10 ${
            isWishlisted
              ? 'bg-[#E8B9B0] text-[#1A1614] shadow-md scale-110'
              : 'bg-white/80 text-[#1A1614] hover:bg-white hover:scale-110'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#1A1614]' : ''}`} />
        </button>

        {/* Quick View Button on Hover */}
        {onQuickView && (
          <div className="absolute bottom-3 inset-x-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-10">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="w-full py-2.5 px-3 bg-white/95 backdrop-blur-sm text-[#1A1614] rounded-lg text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#1A1614] hover:text-white transition-colors shadow-lg"
            >
              <Eye className="w-3.5 h-3.5" /> Detail & Ukuran
            </button>
          </div>
        )}
      </div>

      {/* Details Container */}
      <div className="p-4 flex flex-col flex-grow justify-between bg-white">
        <div>
          {/* Subcategory & Rating */}
          <div className="flex items-center justify-between text-xs text-[#8C827A] mb-1">
            <span className="uppercase tracking-widest text-[11px] font-semibold text-[#C9A96E]">
              {product.subcategory || product.category}
            </span>
            {product.rating && (
              <span className="flex items-center gap-1 text-[#C9A96E]">
                <Star className="w-3 h-3 fill-[#C9A96E]" />
                <span className="font-medium text-[#211D1B]">{product.rating}</span>
              </span>
            )}
          </div>

          {/* Product Name */}
          <h3 
            className="font-serif text-base font-semibold text-[#1A1614] line-clamp-1 group-hover:text-[#C9A96E] transition-colors cursor-pointer mb-1"
            onClick={() => onQuickView && onQuickView(product)}
            title={product.name}
          >
            {product.name}
          </h3>

          {/* Motif Tag / Description */}
          {product.batikMotif && (
            <p className="text-xs text-[#6E645E] mb-2 line-clamp-1 italic">
              Motif: <span className="font-medium not-italic text-[#1A1614]">{product.batikMotif}</span>
            </p>
          )}

          {/* Sizes & Color Swatches */}
          <div className="flex items-center justify-between gap-1 mb-3">
            {product.sizes && product.sizes.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {product.sizes.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] px-1.5 py-0.5 rounded border border-[#E5DCD2] bg-[#FBF6F1] text-[#6E645E]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            ) : <div />}

            {/* Color Swatches (bulatan warna varian) */}
            {colorList.length > 0 && (
              <div className="flex items-center gap-1 shrink-0" title="Varian Warna">
                {colorList.map((color, idx) => (
                  <span
                    key={idx}
                    className="w-3.5 h-3.5 rounded-full border border-black/20 shadow-2xs inline-block"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          {/* Price */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-base font-bold text-[#1A1614]">{priceDisplay}</span>
            {formattedOriginalPrice && (
              <span className="text-xs text-gray-400 line-through">
                {formattedOriginalPrice}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F1E8DF]">
            <button
              onClick={() => onAddToCart && onAddToCart(product, product.sizes ? product.sizes[0] : 'M')}
              className="py-2 px-2 border border-[#1A1614] rounded-lg text-xs font-semibold text-[#1A1614] hover:bg-[#1A1614] hover:text-white transition-all flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>+ Keranjang</span>
            </button>

            {/* Tombol Pesan via WhatsApp */}
            <button
              onClick={handlePesanWa}
              className="py-2 px-2 bg-[#D98C7F] hover:bg-[#B85C4E] text-white rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-xs"
              title="Pesan via WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>Pesan via WA</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
