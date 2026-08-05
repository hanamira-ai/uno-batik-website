import { CategoryInfo, SegmentInfo, Product } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  { slug: "dress-batik", name: "Dress Batik" },
  { slug: "kemeja-batik", name: "Kemeja Batik" },
  { slug: "couple-set", name: "Couple Set" },
  { slug: "outer-batik", name: "Outer Batik" },
  { slug: "batik-kerja", name: "Batik Kerja" },
  { slug: "batik-pesta", name: "Batik Pesta" },
];

export const SEGMENTS: SegmentInfo[] = [
  { slug: "wanita", name: "Untuk Wanita" },
  { slug: "pria", name: "Untuk Pria" },
  { slug: "couple", name: "Couple Set" },
  { slug: "keluarga", name: "Family Set" },
];

export const PRODUCTS: Product[] = [
  {
    id: "uno-001",
    name: "Dress Batik Wrap Kombinasi Prada",
    price: 349000,
    priceFormatted: "Rp 349.000",
    category: "dress-batik",
    segment: "wanita",
    isNew: true,
    colors: ["#8B4A3C", "#C9A96E", "#1A1614"],
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    description: "Dress wrap dengan motif kombinasi klasik-modern, bahan katun premium, nyaman untuk acara semi-formal.",
    sizes: ["S", "M", "L", "XL", "Custom Size"],
    batikMotif: "Prada Kombinasi",
    material: "Katun Primisima Premium",
    rating: 4.9,
    reviewCount: 28,
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 14
  },
  {
    id: "uno-002",
    name: "Dress Batik Midi Tiered Motif Parang",
    price: 429000,
    priceFormatted: "Rp 429.000",
    category: "dress-batik",
    segment: "wanita",
    isNew: true,
    colors: ["#1A1614", "#C9A96E"],
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
    description: "Dress midi bertingkat dengan motif parang, potongan A-line, cocok untuk acara keluarga & kerja.",
    sizes: ["S", "M", "L", "XL"],
    batikMotif: "Parang Kusumo",
    material: "Viscose Silk Premium",
    rating: 5.0,
    reviewCount: 34,
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 10
  },
  {
    id: "uno-003",
    name: "Kemeja Batik Pria Lengan Panjang Klasik",
    price: 299000,
    priceFormatted: "Rp 299.000",
    category: "kemeja-batik",
    segment: "pria",
    isNew: true,
    colors: ["#1A1614", "#8B4A3C"],
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
    description: "Kemeja batik pria lengan panjang, motif geometris halus, bahan katun adem, cocok untuk acara formal.",
    sizes: ["M", "L", "XL", "XXL"],
    batikMotif: "Parang Barong",
    material: "Katun Primisima Lapis Furing",
    rating: 4.8,
    reviewCount: 42,
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 18
  },
  {
    id: "uno-004",
    name: "Kemeja Batik Pria Slim Fit Motif Mega Mendung",
    price: 329000,
    priceFormatted: "Rp 329.000",
    category: "kemeja-batik",
    segment: "pria",
    isNew: false,
    colors: ["#3A4A5C", "#C9A96E"],
    image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800",
    description: "Kemeja slim fit dengan motif mega mendung khas Cirebon, cocok gaya kerja maupun santai.",
    sizes: ["S", "M", "L", "XL"],
    batikMotif: "Mega Mendung Royal",
    material: "Katun High Thread Count",
    rating: 4.9,
    reviewCount: 19,
    images: [
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 15
  },
  {
    id: "uno-005",
    name: "Couple Set Batik Selaras Motif Sekar Jagad",
    price: 599000,
    priceFormatted: "Rp 599.000",
    category: "couple-set",
    segment: "couple",
    isNew: true,
    colors: ["#E8B9B0", "#1A1614"],
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=800",
    description: "Set couple dress wanita & kemeja pria dengan motif senada, cocok untuk sesi foto & acara pasangan.",
    sizes: ["M", "L", "XL", "Custom Size"],
    batikMotif: "Sekar Jagad Harmony",
    material: "Viscose Sutra & Katun Furing",
    rating: 5.0,
    reviewCount: 56,
    images: [
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 8
  },
  {
    id: "uno-006",
    name: "Couple Set Batik Kasual Motif Kawung",
    price: 549000,
    priceFormatted: "Rp 549.000",
    category: "couple-set",
    segment: "couple",
    isNew: false,
    colors: ["#8B4A3C", "#FBF6F1"],
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
    description: "Set couple kasual harian, bahan ringan, motif kawung dengan warna earthtone.",
    sizes: ["S", "M", "L", "XL"],
    batikMotif: "Kawung Earthtone",
    material: "Katun Rayon Adem",
    rating: 4.7,
    reviewCount: 22,
    images: [
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 12
  },
  {
    id: "uno-007",
    name: "Outer Batik Kimono Motif Truntum",
    price: 279000,
    priceFormatted: "Rp 279.000",
    category: "outer-batik",
    segment: "wanita",
    isNew: true,
    colors: ["#C9A96E", "#1A1614"],
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    description: "Outer kimono ringan, cocok dipakai di atas dress polos atau kaos untuk tampilan kasual-elegan.",
    sizes: ["All Size Fit to XL"],
    batikMotif: "Truntum Bintang",
    material: "Katun Paris Halus",
    rating: 4.9,
    reviewCount: 31,
    images: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 20
  },
  {
    id: "uno-008",
    name: "Blazer Batik Wanita Motif Kontemporer",
    price: 459000,
    priceFormatted: "Rp 459.000",
    category: "batik-kerja",
    segment: "wanita",
    isNew: false,
    colors: ["#1A1614", "#8B4A3C"],
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&q=80&w=800",
    description: "Blazer batik untuk kebutuhan kerja formal, potongan tailored, motif kontemporer minimalis.",
    sizes: ["S", "M", "L", "XL"],
    batikMotif: "Modern Kontemporer",
    material: "Katun Premium Lapis Furing",
    rating: 4.8,
    reviewCount: 15,
    images: [
      "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 9
  },
  {
    id: "uno-009",
    name: "Setelan Batik Kerja Wanita Two Piece",
    price: 499000,
    priceFormatted: "Rp 499.000",
    category: "batik-kerja",
    segment: "wanita",
    isNew: false,
    colors: ["#3A4A5C", "#C9A96E"],
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800",
    description: "Setelan dua potong untuk kebutuhan kantor, motif batik halus dengan potongan modern.",
    sizes: ["S", "M", "L", "XL"],
    batikMotif: "Tunik Parang Modern",
    material: "Katun Primisima Soft",
    rating: 4.9,
    reviewCount: 27,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 11
  },
  {
    id: "uno-010",
    name: "Gaun Batik Pesta Motif Sidomukti",
    price: 799000,
    priceFormatted: "Rp 799.000",
    category: "batik-pesta",
    segment: "wanita",
    isNew: true,
    colors: ["#8B4A3C", "#C9A96E", "#1A1614"],
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&q=80&w=800",
    description: "Gaun batik untuk acara pesta/resepsi, motif sidomukti dengan detail payet halus di bagian dada.",
    sizes: ["S", "M", "L", "Custom Size"],
    batikMotif: "Sidomukti Luxury",
    material: "Sutra Viscose Lapis Furing Trikot",
    rating: 5.0,
    reviewCount: 40,
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 7
  },
  {
    id: "uno-011",
    name: "Family Set Batik Motif Senada 3 Pcs",
    price: 899000,
    priceFormatted: "Rp 899.000",
    category: "couple-set",
    segment: "keluarga",
    isNew: true,
    colors: ["#1A1614", "#E8B9B0", "#C9A96E"],
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=800",
    description: "Set keluarga (ayah, ibu, anak) motif senada, cocok untuk acara keluarga besar & sesi foto tahunan.",
    sizes: ["Custom Family Sizes"],
    batikMotif: "Griya Parang Family",
    material: "Katun Primisima Lapis Furing",
    rating: 5.0,
    reviewCount: 18,
    images: [
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 8
  },
  {
    id: "uno-012",
    name: "Family Set Batik Motif Senada 4 Pcs",
    price: 1199000,
    priceFormatted: "Rp 1.199.000",
    category: "couple-set",
    segment: "keluarga",
    isNew: false,
    colors: ["#3A4A5C", "#8B4A3C", "#C9A96E"],
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800",
    description: "Set keluarga lengkap 4 anggota, motif senada dengan variasi model sesuai usia.",
    sizes: ["Custom Family Sizes"],
    batikMotif: "Kawung Royal Set",
    material: "Katun Premium Ultra Soft",
    rating: 4.9,
    reviewCount: 24,
    images: [
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800"
    ],
    stock: 6
  }
];

// Helper: ambil produk terbaru untuk section "New Arrivals"
export const getNewArrivals = (): Product[] => PRODUCTS.filter((p) => p.isNew);

// Helper: ambil produk berdasarkan kategori (untuk "Shop by Category")
export const getProductsByCategory = (categorySlug: string): Product[] =>
  PRODUCTS.filter((p) => p.category === categorySlug);

// Helper: ambil produk berdasarkan segmen (Wanita/Pria/Couple/Keluarga)
export const getProductsBySegment = (segmentSlug: string): Product[] =>
  PRODUCTS.filter((p) => p.segment === segmentSlug);

// Helper: generate WhatsApp link
export const generateWaLink = (productName?: string, priceFormatted?: string, productUrl?: string): string => {
  const adminNumber = '6281542010451';
  if (!productName) {
    const defaultMsg = encodeURIComponent("Halo UNO BATIK, saya ingin bertanya tentang produk.");
    return `https://wa.me/${adminNumber}?text=${defaultMsg}`;
  }

  const currentUrl = productUrl || (typeof window !== 'undefined' ? window.location.href : '');
  const priceText = priceFormatted ? `\nHarga: ${priceFormatted}` : '';
  const urlText = currentUrl ? `\nLink: ${currentUrl}` : '';

  const message = `Halo UNO BATIK, saya ingin memesan:\nProduk: ${productName}${priceText}${urlText}\nMohon info ketersediaan ukuran & warna. Terima kasih.`;

  return `https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`;
};

export const TESTIMONIALS = [
  {
    id: "t-01",
    name: "Ibu Ratna Dewi",
    city: "Jakarta Selatan",
    rating: 5,
    comment: "Bahan viscose dress-nya sangat halus dan adem. Dipakai kondangan malam kelihatan mewah sekali. Terima kasih UNO BATIK!",
    productPurchased: "Dress Batik Wrap Prada",
    date: "14 Feb 2026",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "t-02",
    name: "Bpk. Hendra Wijaya",
    city: "Surabaya",
    rating: 5,
    comment: "Kemeja batik pria slimfit-nya pas banget di badan, furing-nya dingin tidak bikin gerah saat rapat harian.",
    productPurchased: "Kemeja Batik Pria Slim Fit",
    date: "20 Jan 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "t-03",
    name: "Dr. Maya & Suami",
    city: "Bandung",
    rating: 5,
    comment: "Beli couple set untuk acara lamaran saudara. Jahitannya rapi, warna persis seperti di foto catalog.",
    productPurchased: "Couple Set Sekar Jagad",
    date: "02 Jan 2026",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
  }
];

export const LOOKBOOK_IMAGES = [
  {
    id: "lb-01",
    url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600",
    likes: "1.2k",
    handle: "@ratnadewi_ootd",
    caption: "Anggun dalam balutan Dress Batik Wrap Prada UNO BATIK ✨"
  },
  {
    id: "lb-02",
    url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600",
    likes: "890",
    handle: "@hendraw_style",
    caption: "Kemeja batik pria slimfit untuk meeting formal kantor"
  },
  {
    id: "lb-03",
    url: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=600",
    likes: "2.4k",
    handle: "@mayastory",
    caption: "Sarimbit Batik Couple pas banget buat kondangan weekend ini"
  },
  {
    id: "lb-04",
    url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=600",
    likes: "1.5k",
    handle: "@fashion_batik_id",
    caption: "OOTD Batik modern kekinian dari UNO BATIK Boutique"
  },
  {
    id: "lb-05",
    url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600",
    likes: "3.1k",
    handle: "@dian.style",
    caption: "Blouse batik eksklusif nyaman dipake seharian dikantor"
  },
  {
    id: "lb-06",
    url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600",
    likes: "1.8k",
    handle: "@ananda_batik",
    caption: "Inspirasi kebaya & kain batik nusantara UNO BATIK"
  }
];
