'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid, Wand2, Calendar, ShoppingBag } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function MobileNav() {
  const pathname = usePathname();
  const { openCart, getCartCount } = useStore();
  const cartCount = getCartCount();

  const NAV_ITEMS = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Categories', href: '/category/mdf-paper-cutouts', icon: Grid },
    { label: 'Customizer', href: '/customizer', icon: Wand2, highlight: true },
    { label: 'Workshops', href: '/workshops', icon: Calendar },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EDE8DF] px-2 py-1.5 shadow-lg">
      <div className="flex items-center justify-around">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-lg text-[10px] font-medium transition-colors ${
                item.highlight
                  ? 'text-[#9D1B28] font-bold'
                  : isActive
                  ? 'text-[#9D1B28] font-bold'
                  : 'text-[#5A5A66] hover:text-[#9D1B28]'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${item.highlight ? 'text-[#F47B6E] animate-bounce' : ''}`} />
              </div>
              <span className="mt-0.5">{item.label}</span>
            </Link>
          );
        })}

        {/* Cart Item */}
        <button
          onClick={openCart}
          className="flex flex-col items-center justify-center py-1 px-3 rounded-lg text-[10px] font-medium text-[#5A5A66] hover:text-[#9D1B28] transition-colors relative"
          aria-label="Open Shopping Cart"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-[#9D1B28]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-amber-400 text-[#1E1E24] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="mt-0.5">Cart</span>
        </button>
      </div>
    </nav>
  );
}
