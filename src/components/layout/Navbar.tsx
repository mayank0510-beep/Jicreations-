'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  Wand2,
  Calendar,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import { CATEGORIES, PRODUCTS } from '@/data/products';
import { Product } from '@/types';
import { formatINR } from '@/lib/utils';

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [liveProducts, setLiveProducts] = useState<Product[]>(PRODUCTS);
  const hasFetchedRef = useRef(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const { openCart, getCartCount, wishlist } = useStore();
  const cartCount = getCartCount();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (hasFetchedRef.current) return;
    hasFetchedRef.current = true;
    fetch('/api/products')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.products?.length > 0) {
          setLiveProducts(data.products);
        }
      })
      .catch(() => {});
  }, []);

  // Filter products for predictive search
  const searchResults = searchQuery.trim()
    ? liveProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 6)
    : [];

  return (
    <header className="sticky top-0 z-40 transition-all duration-300">
      <div className={`w-full ${isScrolled ? 'glass-nav shadow-sm py-2' : 'bg-white py-3 border-b border-[#EDE8DF]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#1E1E24] hover:text-[#9D1B28] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-[#9D1B28]/20 shadow-sm bg-[#FAF7F2]">
                <Image
                  src="/logo.jpeg"
                  alt="JiCreations Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif-title text-xl md:text-2xl font-bold tracking-tight text-[#9D1B28] leading-tight">
                  Ji Creations
                </span>
                <span className="text-[11px] font-medium tracking-widest text-[#5A5A66] uppercase">
                  Crafting Happiness
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links - Cohesive Categorical Header */}
            <nav className="hidden xl:flex items-center space-x-4 2xl:space-x-5 text-xs font-semibold text-[#1E1E24] shrink-0">
              <Link
                href="/"
                className={`whitespace-nowrap transition-colors hover:text-[#9D1B28] py-2 ${
                  pathname === '/' ? 'text-[#9D1B28] font-bold border-b-2 border-[#9D1B28]' : ''
                }`}
              >
                Home
              </Link>

              {/* MDF & Paper Cutouts */}
              <div className="relative group">
                <Link
                  href="/category/mdf-paper-cutouts"
                  className={`flex items-center gap-1 hover:text-[#9D1B28] py-2 transition-colors whitespace-nowrap ${
                    pathname.includes('mdf-paper-cutouts') ? 'text-[#9D1B28] font-bold' : ''
                  }`}
                >
                  <span>MDF &amp; Paper</span>
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 text-gray-400" />
                </Link>

                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-[#EDE8DF] p-3 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 pb-1.5 border-b border-gray-100">
                    MDF &amp; Paper Elements
                  </div>
                  <div className="pt-1 space-y-1">
                    <Link
                      href="/category/mdf-boards-cutouts"
                      className="block p-2 rounded-lg hover:bg-[#FAF7F2] text-[#1E1E24] hover:text-[#9D1B28] transition-colors"
                    >
                      <span className="font-semibold block text-xs">MDF Boards &amp; Cutouts</span>
                      <span className="text-[10px] text-gray-500">Circle, square, rectangle &amp; bandarwal</span>
                    </Link>
                    <Link
                      href="/category/platters"
                      className="block p-2 rounded-lg hover:bg-[#FAF7F2] text-[#1E1E24] hover:text-[#9D1B28] transition-colors"
                    >
                      <span className="font-semibold block text-xs">MDF Platters &amp; Trays</span>
                      <span className="text-[10px] text-gray-500">Palette shapes &amp; tika platters</span>
                    </Link>
                    <Link
                      href="/category/tea-light-holders"
                      className="block p-2 rounded-lg hover:bg-[#FAF7F2] text-[#1E1E24] hover:text-[#9D1B28] transition-colors"
                    >
                      <span className="font-semibold block text-xs">MDF Tea Light Holders</span>
                      <span className="text-[10px] text-gray-500">Pillar sets &amp; festive coasters</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Handmade Art */}
              <div className="relative group">
                <Link
                  href="/category/handmade-art"
                  className={`flex items-center gap-1 hover:text-[#9D1B28] py-2 transition-colors whitespace-nowrap ${
                    pathname.includes('handmade-art') ? 'text-[#9D1B28] font-bold' : ''
                  }`}
                >
                  <span>Handmade Art</span>
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 text-gray-400" />
                </Link>

                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-[#EDE8DF] p-3 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 pb-1.5 border-b border-gray-100">
                    Artisan Artworks
                  </div>
                  <div className="pt-1 space-y-1">
                    <Link
                      href="/category/dot-mandalas"
                      className="block p-2 rounded-lg hover:bg-[#FAF7F2] text-[#1E1E24] hover:text-[#9D1B28] transition-colors"
                    >
                      <span className="font-semibold block text-xs">Dot Mandala Art</span>
                      <span className="text-[10px] text-gray-500">Wall panels, mirrors &amp; coasters</span>
                    </Link>
                    <Link
                      href="/category/lippan-art"
                      className="block p-2 rounded-lg hover:bg-[#FAF7F2] text-[#1E1E24] hover:text-[#9D1B28] transition-colors"
                    >
                      <span className="font-semibold block text-xs">Lippan Mud &amp; Mirror Art</span>
                      <span className="text-[10px] text-gray-500">Kutch clay relief &amp; mirror work</span>
                    </Link>
                    <Link
                      href="/category/wall-art"
                      className="block p-2 rounded-lg hover:bg-[#FAF7F2] text-[#1E1E24] hover:text-[#9D1B28] transition-colors"
                    >
                      <span className="font-semibold block text-xs">3D Texture &amp; Relief Wall Art</span>
                      <span className="text-[10px] text-gray-500">Custom interior statement pieces</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Candles */}
              <Link
                href="/category/candles"
                className={`whitespace-nowrap hover:text-[#9D1B28] transition-colors py-2 ${
                  pathname.includes('candles') ? 'text-[#9D1B28] font-bold' : ''
                }`}
              >
                Candles
              </Link>

              {/* DIY Kits */}
              <Link
                href="/category/diy-kits"
                className={`whitespace-nowrap hover:text-[#9D1B28] transition-colors py-2 ${
                  pathname.includes('diy-kits') ? 'text-[#9D1B28] font-bold' : ''
                }`}
              >
                DIY Kits
              </Link>

              {/* Personalised Stationery */}
              <Link
                href="/category/personalised-stationery"
                className={`whitespace-nowrap hover:text-[#9D1B28] transition-colors py-2 ${
                  pathname.includes('personalised-stationery') ? 'text-[#9D1B28] font-bold' : ''
                }`}
              >
                Personalised
              </Link>

              {/* Festive Collections */}
              <Link
                href="/category/festive-collections"
                className={`whitespace-nowrap hover:text-[#9D1B28] transition-colors py-2 ${
                  pathname.includes('festive-collections') ? 'text-[#9D1B28] font-bold' : ''
                }`}
              >
                Festive 2026
              </Link>

              {/* Workshops Link */}
              <Link
                href="/workshops"
                className={`whitespace-nowrap flex items-center gap-1 hover:text-[#9D1B28] transition-colors py-2 ${
                  pathname.includes('workshops') ? 'text-[#9D1B28] font-bold' : ''
                }`}
              >
                <Calendar className="w-3.5 h-3.5 text-[#3FA796]" />
                <span>Workshops</span>
              </Link>

              {/* Customizer Link Badge */}
              <Link
                href="/customizer"
                className="whitespace-nowrap flex items-center gap-1.5 text-[#9D1B28] font-bold hover:bg-rose-100 transition-colors bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-full text-xs shadow-2xs"
              >
                <Wand2 className="w-3.5 h-3.5 text-[#F47B6E]" />
                <span>Live Studio</span>
              </Link>
            </nav>

            {/* Right Actions: Search, Wishlist, Cart */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              
              {/* Search Bar (Desktop) */}
              <div className="relative hidden md:block" ref={searchRef}>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    placeholder="Search MDF, Resin, Kits..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setIsSearchOpen(true);
                    }}
                    onFocus={() => setIsSearchOpen(true)}
                    className="w-48 lg:w-64 pl-9 pr-4 py-1.5 text-xs rounded-full bg-[#FAF7F2] border border-[#EDE8DF] focus:outline-none focus:border-[#9D1B28] focus:bg-white transition-all text-[#1E1E24]"
                  />
                  <Search className="w-4 h-4 text-[#8E8E9A] absolute left-3 pointer-events-none" />
                </div>

                {/* Predictive Search Dropdown */}
                {isSearchOpen && searchQuery.trim().length > 0 && (
                  <div className="absolute top-full right-0 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-[#EDE8DF] p-3 mt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 pb-2 border-b border-gray-100 flex justify-between items-center">
                      <span>Search Results</span>
                      <button
                        onClick={() => setIsSearchOpen(false)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {searchResults.length > 0 ? (
                      <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
                        {searchResults.map((product) => (
                          <Link
                            key={product.id}
                            href={`/product/${product.slug}`}
                            onClick={() => {
                              setIsSearchOpen(false);
                              setSearchQuery('');
                            }}
                            className="flex items-center gap-3 p-2 hover:bg-[#FAF7F2] rounded-lg transition-colors"
                          >
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-12 h-12 rounded-md object-cover shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-[#1E1E24] truncate">
                                {product.name}
                              </p>
                              <p className="text-[11px] text-[#8E8E9A]">{product.categoryName}</p>
                              <p className="text-xs font-bold text-[#9D1B28]">
                                {formatINR(product.price)}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 text-center text-xs text-gray-500">
                        No products found for &ldquo;{searchQuery}&rdquo;. Try &ldquo;Mandala&rdquo;, &ldquo;MDF&rdquo;, or &ldquo;Resin&rdquo;.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Wishlist Link */}
              <Link
                href="/category/handmade-art"
                className="relative p-2 text-[#1E1E24] hover:text-[#9D1B28] transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#F47B6E] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart Drawer Trigger */}
              <button
                onClick={openCart}
                className="relative flex items-center gap-2 bg-[#9D1B28] hover:bg-[#7F1520] text-white px-3.5 py-2 rounded-full font-semibold text-xs transition-transform active:scale-95 shadow-sm"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="bg-amber-300 text-[#1E1E24] font-bold text-[10px] px-1.5 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[65px] bg-black/50 z-50 backdrop-blur-sm">
          <div className="bg-white w-4/5 max-w-sm h-full p-5 overflow-y-auto flex flex-col justify-between shadow-2xl">
            <div className="space-y-4">
              <div className="border-b border-[#EDE8DF] pb-3">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-3 pr-3 py-2 text-sm rounded-lg bg-[#FAF7F2] border border-[#EDE8DF] text-[#1E1E24]"
                />
              </div>

              <nav className="space-y-1">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#1E1E24] hover:bg-[#FAF7F2]"
                >
                  Home
                </Link>

                <div className="pt-2">
                  <span className="px-3 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Categories
                  </span>
                  <div className="mt-1 space-y-1">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={cat.slug === 'workshops' ? '/workshops' : `/category/${cat.slug}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[#5A5A66] hover:bg-[#FAF7F2] hover:text-[#9D1B28]"
                      >
                        <span>{cat.icon}</span>
                        <span>{cat.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#EDE8DF] space-y-2">
                  <Link
                    href="/customizer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-rose-50 text-[#9D1B28] font-bold text-sm"
                  >
                    <Wand2 className="w-4 h-4" />
                    <span>Live Product Customizer</span>
                  </Link>

                  <Link
                    href="/workshops"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-[#3FA796] font-semibold text-sm"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Masterclass Workshops</span>
                  </Link>
                </div>
              </nav>
            </div>

            <div className="border-t border-[#EDE8DF] pt-4 text-xs text-[#8E8E9A]">
              <p>📍 Crafted with ❤️ in India</p>
              <p className="mt-1">📞 WhatsApp: +91 98765 43210</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
