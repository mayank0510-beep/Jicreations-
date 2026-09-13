'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Wand2, Star, Eye } from 'lucide-react';
import { Product } from '@/types';
import { useStore } from '@/lib/store';
import { formatINR } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();

  const isWishlisted = isInWishlist(product.id);
  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // If customizable, direct user to product page or customizer
    if (product.isCustomizable) {
      window.location.href = `/product/${product.slug}`;
      return;
    }

    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0],
      price: product.price,
      originalPrice: product.originalPrice,
      quantity: 1,
      category: product.category,
      variantName: product.variants ? product.variants[0].name : undefined,
      variantId: product.variants ? product.variants[0].id : undefined,
    });
  };

  return (
    <div
      className="group relative bg-white rounded-2xl border border-[#EDE8DF] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-[#9D1B28]/30"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#FAF7F2]">
        
        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1.5 items-start">
          {discountPercent > 0 && (
            <span className="bg-[#9D1B28] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-xs">
              {discountPercent}% OFF
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-[#F6AE2D] text-[#1E1E24] text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-xs">
              ★ Bestseller
            </span>
          )}
          {product.isCustomizable && (
            <span className="bg-[#3FA796] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
              <Wand2 className="w-2.5 h-2.5" />
              Customizable
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            isWishlisted
              ? 'bg-rose-50 text-[#9D1B28] shadow'
              : 'bg-white/80 backdrop-blur-xs text-[#5A5A66] hover:text-[#9D1B28] hover:bg-white shadow-xs'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#9D1B28]' : ''}`} />
        </button>

        {/* Product Image */}
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Quick Action Overlay on Desktop */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-[#9D1B28] hover:bg-[#7F1520] text-white py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all"
          >
            {product.isCustomizable ? (
              <>
                <Wand2 className="w-3.5 h-3.5" />
                <span>Personalise</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Quick Add</span>
              </>
            )}
          </button>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="w-8 h-8 rounded-xl bg-white hover:bg-gray-100 text-[#1E1E24] shadow flex items-center justify-center transition-colors shrink-0"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content & Details */}
      <div className="p-4 flex flex-col justify-between flex-1">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-[#8E8E9A]">
            <span>{product.categoryName}</span>
            <div className="flex items-center text-amber-500 font-bold gap-0.5">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-[#8E8E9A] font-normal">({product.reviewCount})</span>
            </div>
          </div>

          <Link href={`/product/${product.slug}`} className="block group-hover:text-[#9D1B28] transition-colors">
            <h3 className="font-semibold text-xs sm:text-sm text-[#1E1E24] truncate leading-snug" title={product.name}>
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Pricing & Stock status */}
        <div className="pt-3 mt-2 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm sm:text-base font-extrabold text-[#9D1B28]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-gray-400 line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Mobile Quick Add Button */}
          <button
            onClick={handleAddToCart}
            className="md:hidden p-1.5 bg-[#FAF7F2] text-[#9D1B28] rounded-lg hover:bg-[#9D1B28] hover:text-white transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
