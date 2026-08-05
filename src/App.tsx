import React, { useState } from 'react';
import { Product, CartItem, CategoryType } from './types';
import { PRODUCTS } from './data/products';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WhatsAppFloatingButton } from './components/layout/WhatsAppFloatingButton';

import { Hero } from './components/sections/Hero';
import { TrustBar } from './components/sections/TrustBar';
import { CategoryGrid } from './components/sections/CategoryGrid';
import { ShopByCategory } from './components/sections/ShopByCategory';
import { NewArrivals } from './components/sections/NewArrivals';
import { ProductGrid } from './components/sections/ProductGrid';
import { CustomUniformCalculator } from './components/sections/CustomUniformCalculator';
import { PromoBanner } from './components/sections/PromoBanner';
import { HowToOrder } from './components/sections/HowToOrder';
import { Testimonials } from './components/sections/Testimonials';
import { InstagramFeed } from './components/sections/InstagramFeed';
import { Newsletter } from './components/sections/Newsletter';

import { ProductQuickViewModal } from './components/modals/ProductQuickViewModal';
import { CartDrawer } from './components/modals/CartDrawer';
import { SizeCalculatorModal } from './components/modals/SizeCalculatorModal';
import { UserAccountModal } from './components/modals/UserAccountModal';
import { HelpModal } from './components/modals/HelpModal';
import { Heart, X } from 'lucide-react';

export default function App() {
  const [products] = useState<Product[]>(PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // State for Cart
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // State for Wishlist
  const [wishlistIds, setWishlistIds] = useState<string[]>(['uno-w-01']);
  const [isWishlistModalOpen, setIsWishlistModalOpen] = useState<boolean>(false);

  // State for Quick View, Size Calculator, User Account, & Help Center
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState<boolean>(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState<boolean>(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState<boolean>(false);
  const [helpTab, setHelpTab] = useState<'faq' | 'order' | 'return' | 'size'>('faq');

  // Cart Operations
  const handleAddToCart = (product: Product, selectedSize: string = 'M', quantity: number = 1) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === selectedSize
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevItems, { product, selectedSize, quantity }];
      }
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  // Wishlist Toggle
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  const handleOpenHelpTab = (tab: 'faq' | 'order' | 'return' | 'size' = 'faq') => {
    if (tab === 'size') {
      setIsSizeGuideOpen(true);
    } else {
      setHelpTab(tab);
      setIsHelpModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF6F1] text-[#211D1B] font-sans flex flex-col selection:bg-[#E8B9B0] selection:text-[#1A1614]">
      
      {/* 6.2 Navbar Header (Sticky) */}
      <Navbar
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistModalOpen(true)}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        onOpenAccount={() => setIsAccountModalOpen(true)}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        />

        {/* 2. Trust Pillars */}
        <TrustBar />

        {/* 3. Category Grid (Segmentasi Koleksi) */}
        <CategoryGrid
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setSearchQuery('');
          }}
        />

        {/* 6.5 Shop by Category (Motif/Jenis Produk) */}
        <ShopByCategory
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setSearchQuery('');
          }}
        />

        {/* 6.6 New Arrivals / Produk Terbaru */}
        <NewArrivals
          products={products}
          onSelectCategory={(cat, searchKeyword) => {
            setSelectedCategory(cat);
            if (searchKeyword !== undefined) {
              setSearchQuery(searchKeyword);
            }
          }}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistIds}
        />

        {/* 4. Promo Banner Countdown */}
        <PromoBanner
          onSelectCategory={(cat) => setSelectedCategory(cat)}
        />

        {/* 5. Main Product Catalog Grid */}
        <ProductGrid
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          searchQuery={searchQuery}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistIds}
        />

        {/* 6. Custom Uniform & Seragam Calculator */}
        <CustomUniformCalculator />

        {/* 7. How To Order Steps */}
        <HowToOrder />

        {/* 8. Customer Testimonials */}
        <Testimonials />

        {/* 9. Instagram Lookbook Feed */}
        <InstagramFeed />

        {/* 10. Newsletter Voucher Claim */}
        <Newsletter />
      </main>

      {/* 6.13 Footer */}
      <Footer
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        onOpenHelp={handleOpenHelpTab}
        onSearchChange={(q) => setSearchQuery(q)}
      />

      {/* 6.14 Floating WhatsApp Button */}
      <WhatsAppFloatingButton />

      {/* Modals & Slide-overs */}
      {/* 1. Product Quick View Modal */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* 2. Shopping Cart Slide-over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
      />

      {/* 3. Size Calculator & Guide Modal */}
      <SizeCalculatorModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      {/* 4. User Account Profile Modal */}
      <UserAccountModal
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
      />

      {/* 5. Help / FAQ Center Modal */}
      <HelpModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
        defaultTab={helpTab}
      />

      {/* 6. Wishlist Drawer Modal */}
      {isWishlistModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#E5DCD2] p-6 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5DCD2]">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#E8B9B0] fill-[#E8B9B0]" />
                <h3 className="font-serif text-lg font-bold text-[#1A1614]">
                  Koleksi Favorit Saya ({wishlistedProducts.length})
                </h3>
              </div>
              <button
                onClick={() => setIsWishlistModalOpen(false)}
                className="p-1 rounded-full hover:bg-[#FBF6F1] text-[#1A1614]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {wishlistedProducts.length === 0 ? (
                <p className="text-xs text-center text-[#8C827A] py-8">
                  Belum ada produk favorit yang disimpan. Klik ikon hati pada produk batik untuk menyimpannya di sini.
                </p>
              ) : (
                wishlistedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 p-3 bg-[#FBF6F1] rounded-xl border border-[#E5DCD2]"
                  >
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-20 object-cover object-top rounded-lg bg-white border border-[#E5DCD2]"
                    />
                    <div className="flex-1">
                      <h4 className="font-serif text-sm font-bold text-[#1A1614] line-clamp-1">
                        {p.name}
                      </h4>
                      <p className="text-xs text-[#C9A96E] font-medium">
                        {p.batikMotif}
                      </p>
                      <p className="text-xs font-bold text-[#1A1614] mt-1">
                        Rp {p.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <button
                        onClick={() => {
                          setIsWishlistModalOpen(false);
                          setQuickViewProduct(p);
                        }}
                        className="px-3 py-1.5 bg-[#1A1614] text-white rounded-lg text-xs font-bold hover:bg-[#C9A96E] transition-colors"
                      >
                        Detail
                      </button>
                      <button
                        onClick={() => handleToggleWishlist(p)}
                        className="text-[11px] text-red-500 hover:underline text-center"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
