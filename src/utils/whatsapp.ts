import { Product } from '../types';

const WA_NUMBER = "6281542010451";

/**
 * Generate WhatsApp link for a specific product
 */
export const generateWaLink = (product: Product, productUrl?: string): string => {
  const currentUrl = productUrl || (typeof window !== 'undefined' ? window.location.href : '');
  const priceFormatted = product.priceFormatted || new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(product.price);

  const message = `Halo UNO BATIK, saya ingin memesan:
Produk: ${product.name}
Harga: ${priceFormatted}${currentUrl ? `\nLink: ${currentUrl}` : ''}
Mohon info ketersediaan ukuran & warna. Terima kasih.`;

  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
};

/**
 * Generate default WhatsApp link for general inquiries / promo
 */
export const generateDefaultWaLink = (): string => {
  const message = "Halo UNO BATIK, saya ingin bertanya tentang produk & promo diskon 20% (Kode: UNO20).";
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
};

/**
 * Generate WhatsApp help / assistance link
 */
export const generateHelpWaLink = (): string => {
  const message = "Halo CS UNO BATIK, saya ada pertanyaan mengenai alur cara pemesanan / bantuan memilih ukuran.";
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
};
