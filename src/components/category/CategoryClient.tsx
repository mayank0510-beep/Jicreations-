'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { CATEGORIES } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import { ChevronRight, ArrowUpDown } from 'lucide-react';

interface CategoryMeta {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
}

interface CategoryClientProps {
  slug: string;
  currentCategory: CategoryMeta;
  products: Product[];
}

export default function CategoryClient({
  slug,
  currentCategory,
  products,
}: CategoryClientProps) {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const categoryProducts = useMemo(() => {
    let list = [...products];

    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }

    if (selectedTag !== 'all') {
      list = list.filter((p) => p.tags.includes(selectedTag));
    }

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [products, sortBy, inStockOnly, selectedTag]);

  const availableTags = useMemo(() => {
    const rawTags = products.flatMap((p) => p.tags);
    return Array.from(new Set(rawTags)).slice(0, 12);
  }, [products]);

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-6 md:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-[#8E8E9A] mb-6">
          <Link href="/" className="hover:text-[#9D1B28]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/category/all" className="hover:text-[#9D1B28]">Categories</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1E1E24] font-semibold">{currentCategory.name}</span>
        </nav>

        {/* Category Hero Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#EDE8DF] shadow-xs mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-3xl sm:text-4xl block">{currentCategory.icon}</span>
            <h1 className="font-serif-title text-2xl sm:text-4xl font-bold text-[#1E1E24]">
              {currentCategory.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#5A5A66] leading-relaxed">
              {currentCategory.tagline}
            </p>
          </div>

          {/* Category Switcher Pill List */}
          <div className="flex flex-wrap gap-2">
            <Link
              href="/category/all"
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                slug === 'all'
                  ? 'bg-[#9D1B28] text-white shadow-xs'
                  : 'bg-[#FAF7F2] text-[#5A5A66] hover:bg-rose-50 hover:text-[#9D1B28] border border-[#EDE8DF]'
              }`}
            >
              All Products
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={cat.slug === 'workshops' ? '/workshops' : `/category/${cat.slug}`}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  cat.slug === slug
                    ? 'bg-[#9D1B28] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#5A5A66] hover:bg-rose-50 hover:text-[#9D1B28] border border-[#EDE8DF]'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Filter & Sort Bar */}
        <div className="bg-white rounded-2xl p-4 border border-[#EDE8DF] mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

          {/* Tags / Sub-pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 sm:pb-0 no-scrollbar">
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                selectedTag === 'all'
                  ? 'bg-[#1E1E24] text-white'
                  : 'bg-[#FAF7F2] text-[#5A5A66] hover:text-[#1E1E24]'
              }`}
            >
              All Items ({categoryProducts.length})
            </button>
            {availableTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  selectedTag === tag
                    ? 'bg-[#9D1B28] text-white'
                    : 'bg-[#FAF7F2] text-[#5A5A66] hover:text-[#9D1B28]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Sort & In-stock toggle */}
          <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
            <label className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-[#9D1B28] rounded"
              />
              <span>In-Stock Only</span>
            </label>

            <div className="flex items-center gap-1.5 border-l border-gray-200 pl-3">
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-xs bg-transparent border-0 font-semibold text-[#1E1E24] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

        </div>

        {/* Product Grid */}
        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-16 text-center border border-[#EDE8DF] space-y-3">
            <span className="text-4xl">🔍</span>
            <h3 className="font-serif-title text-lg font-bold text-[#1E1E24]">
              No Products Found in this Filter
            </h3>
            <p className="text-xs text-gray-500">
              Try resetting your tag selection or unchecking the in-stock filter.
            </p>
            <button
              onClick={() => {
                setSelectedTag('all');
                setInStockOnly(false);
              }}
              className="bg-[#9D1B28] text-white px-5 py-2 rounded-full text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
