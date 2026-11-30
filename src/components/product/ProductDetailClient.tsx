'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { useStore } from '@/lib/store';
import { formatINR } from '@/lib/utils';
import PincodeChecker from '@/components/product/PincodeChecker';
import ProductCard from '@/components/product/ProductCard';
import { ProductJsonLd } from '@/components/seo/JsonLdSchema';
import {
  Star,
  ShieldCheck,
  Truck,
  Sparkles,
  Heart,
  Plus,
  Minus,
  ShoppingBag,
  Wand2,
  ChevronRight,
} from 'lucide-react';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts?: Product[];
}

export default function ProductDetailClient({
  product,
  relatedProducts = [],
}: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants ? product.variants[0] : null
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'features' | 'shipping'>('description');

  const [customText, setCustomText] = useState('');
  const [customFont, setCustomFont] = useState('Calligraphy Script');
  const [customFinish, setCustomFinish] = useState('3D Gold Mirror');

  const { addToCart, toggleWishlist, isInWishlist, openCheckout } = useStore();
  const isWishlisted = isInWishlist(product.id);

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentOriginalPrice = selectedVariant?.originalPrice || product.originalPrice;
  const discountPercent =
    currentOriginalPrice > currentPrice
      ? Math.round(((currentOriginalPrice - currentPrice) / currentOriginalPrice) * 100)
      : 0;

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[selectedImage] || product.images[0],
      price: currentPrice,
      originalPrice: currentOriginalPrice,
      quantity,
      category: product.category,
      variantId: selectedVariant?.id,
      variantName: selectedVariant?.name,
      customization: product.isCustomizable
        ? {
            text: customText || 'Custom Name',
            fontFamily: customFont,
            color: customFinish,
            finish: customFinish,
          }
        : undefined,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    openCheckout();
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-6 md:py-10">
      <ProductJsonLd product={product} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs text-[#8E8E9A] mb-6">
          <Link href="/" className="hover:text-[#9D1B28]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href={`/category/${product.category}`} className="hover:text-[#9D1B28]">
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1E1E24] font-semibold truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Product Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white rounded-3xl p-5 sm:p-8 lg:p-10 border border-[#EDE8DF] shadow-xs">

          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#EDE8DF]">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {discountPercent > 0 && (
                <span className="absolute top-4 left-4 bg-[#9D1B28] text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md">
                  {discountPercent}% OFF
                </span>
              )}

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isWishlisted
                    ? 'bg-rose-50 text-[#9D1B28] shadow'
                    : 'bg-white/90 text-gray-600 hover:text-[#9D1B28] shadow-sm'
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#9D1B28]' : ''}`} />
              </button>
            </div>

            {/* Thumbnail Selectors */}
            {product.images.length > 1 && (
              <div className="flex flex-wrap items-center gap-2.5">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedImage === idx
                        ? 'border-[#9D1B28] shadow-md'
                        : 'border-[#EDE8DF] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust Badges under gallery */}
            <div className="pt-4 grid grid-cols-3 gap-3 text-center text-xs text-[#5A5A66]">
              <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#EDE8DF]">
                <Truck className="w-4 h-4 text-[#9D1B28] mx-auto mb-1" />
                <span className="font-bold block text-[#1E1E24]">Pan-India Shipping</span>
                <span className="text-[10px]">Via Shiprocket Express</span>
              </div>

              <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#EDE8DF]">
                <ShieldCheck className="w-4 h-4 text-[#3FA796] mx-auto mb-1" />
                <span className="font-bold block text-[#1E1E24]">100% Quality Checked</span>
                <span className="text-[10px]">Handcrafted Perfection</span>
              </div>

              <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#EDE8DF]">
                <Sparkles className="w-4 h-4 text-[#F6AE2D] mx-auto mb-1" />
                <span className="font-bold block text-[#1E1E24]">Artisan Crafted</span>
                <span className="text-[10px]">Made with ❤️ in India</span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Config & Buy Action */}
          <div className="lg:col-span-5 space-y-6">

            {/* Title & Ratings */}
            <div className="space-y-2 border-b border-gray-100 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#9D1B28]">
                {product.categoryName}
              </span>
              <h1 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#1E1E24] leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center text-amber-500 font-bold gap-1 bg-amber-50 px-2.5 py-1 rounded-md">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-gray-500">•</span>
                <span className="text-gray-600">{product.reviewCount} Verified Reviews</span>
                <span className="text-gray-500">•</span>
                <span className="text-[#3FA796] font-bold">
                  {product.inStock ? `In Stock (${product.stockCount} available)` : 'Made to Order'}
                </span>
              </div>
            </div>

            {/* Price Box */}
            <div className="space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[#9D1B28]">
                  {formatINR(currentPrice)}
                </span>
                {currentOriginalPrice > currentPrice && (
                  <span className="text-base text-gray-400 line-through">
                    {formatINR(currentOriginalPrice)}
                  </span>
                )}
                <span className="text-xs text-gray-500">(Inclusive of taxes)</span>
              </div>
              {product.pricingNote && (
                <p className="text-xs font-medium text-[#3FA796]">
                  {product.pricingNote}
                </p>
              )}
            </div>

            {/* Key Quick Specs */}
            {(product.material || product.dimensions) && (
              <div className="bg-[#FAF7F2] rounded-2xl p-4 border border-[#EDE8DF] space-y-1.5 text-xs text-[#5A5A66]">
                {product.material && (
                  <p>
                    <strong className="text-[#1E1E24]">Material:</strong> {product.material}
                  </p>
                )}
                {product.dimensions && (
                  <p>
                    <strong className="text-[#1E1E24]">Dimensions:</strong> {product.dimensions}
                  </p>
                )}
              </div>
            )}

            {/* Variants Switcher */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#1E1E24] block">
                  Select Option:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        selectedVariant?.id === v.id
                          ? 'border-[#9D1B28] bg-rose-50 text-[#9D1B28] shadow-xs'
                          : 'border-[#EDE8DF] text-[#1E1E24] hover:border-gray-400'
                      }`}
                    >
                      {v.name} - {formatINR(v.price)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customizer Box */}
            {product.isCustomizable && (
              <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-200 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#9D1B28]">
                  <Wand2 className="w-4 h-4" />
                  <span>Personalize This Item</span>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-gray-700 block mb-1">
                    Custom Text / Details:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Singhal Family"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-rose-200 focus:border-[#9D1B28] outline-none font-semibold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="text-[10px] text-gray-500 block mb-1">Font Style</label>
                    <select
                      value={customFont}
                      onChange={(e) => setCustomFont(e.target.value)}
                      className="w-full p-1.5 text-xs bg-white rounded-lg border border-rose-200"
                    >
                      <option>Calligraphy Script</option>
                      <option>Royal Serif</option>
                      <option>Bold Modern Sans</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 block mb-1">Finish Color</label>
                    <select
                      value={customFinish}
                      onChange={(e) => setCustomFinish(e.target.value)}
                      className="w-full p-1.5 text-xs bg-white rounded-lg border border-rose-200"
                    >
                      <option>3D Gold Mirror Acrylic</option>
                      <option>Rose Gold Metallic</option>
                      <option>Matte Charcoal Black</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Quantity Selector & Add To Cart CTAs */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[#EDE8DF] rounded-xl bg-[#FAF7F2]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2.5 hover:bg-gray-200 text-gray-600 rounded-l-xl cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-[#1E1E24]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2.5 hover:bg-gray-200 text-gray-600 rounded-r-xl cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-white hover:bg-[#FAF7F2] text-[#9D1B28] border-2 border-[#9D1B28] py-3 px-4 rounded-xl font-bold text-sm shadow-xs transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Bag</span>
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full bg-[#9D1B28] hover:bg-[#7F1520] text-white py-3.5 px-4 rounded-xl font-bold text-sm shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Buy Now with 1-Click Checkout</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pincode Serviceability Checker */}
            <PincodeChecker />

          </div>
        </div>

        {/* Bottom Tabs */}
        <div className="mt-10 bg-white rounded-3xl p-6 sm:p-10 border border-[#EDE8DF] shadow-xs space-y-6">
          <div className="flex items-center border-b border-gray-200 gap-6 overflow-x-auto pb-2">
            {[
              { id: 'description', label: 'Product Description' },
              { id: 'features', label: 'Key Features & Materials' },
              { id: 'shipping', label: 'Shipping & Returns' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-2 text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'text-[#9D1B28] border-b-2 border-[#9D1B28]'
                    : 'text-gray-400 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="text-sm text-[#5A5A66] leading-relaxed">
            {activeTab === 'description' && (
              <div className="space-y-4">
                <p>{product.description}</p>
                {product.dimensions && (
                  <p>
                    <strong>Dimensions:</strong> {product.dimensions}
                  </p>
                )}
                {product.material && (
                  <p>
                    <strong>Material:</strong> {product.material}
                  </p>
                )}
                {product.pricingNote && (
                  <p>
                    <strong>Pricing Details:</strong> {product.pricingNote}
                  </p>
                )}
              </div>
            )}

            {activeTab === 'features' && (
              <ul className="space-y-2.5 list-disc pl-5">
                {product.features.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-3">
                <p>
                  🚚 <strong>Dispatch Time:</strong> Orders are dispatched within 24-48 business hours from our workshop.
                </p>
                <p>
                  📦 <strong>Delivery Partner:</strong> Shiprocket (Delhivery, Bluedart, Ekart). Expected delivery in 3-5 business days across India.
                </p>
                <p>
                  ✨ <strong>Free Shipping:</strong> Automatically applied at checkout on all orders above ₹999.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 space-y-6">
            <h2 className="font-serif-title text-2xl font-bold text-[#1E1E24]">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
