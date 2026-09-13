'use client';

import { useStore, FREE_SHIPPING_THRESHOLD } from '@/lib/store';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Wand2, Calendar } from 'lucide-react';
import { formatINR } from '@/lib/utils';
import FreeShippingBar from './FreeShippingBar';
import Link from 'next/link';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    getCartSubtotal,
    openCheckout,
  } = useStore();

  if (!isCartOpen) return null;

  const subtotal = getCartSubtotal();
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 80;
  const grandTotal = subtotal + shippingFee;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      />

      {/* Slide-out Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#EDE8DF] flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#9D1B28]" />
              <h2 className="font-serif-title text-lg font-bold text-[#1E1E24]">
                Your Shopping Bag ({cart.length})
              </h2>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 rounded-full text-gray-400 hover:text-[#1E1E24] hover:bg-gray-100 transition-colors"
              aria-label="Close Cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            
            {/* Free Shipping Meter */}
            <FreeShippingBar />

            {/* Cart Items List */}
            {cart.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {cart.map((item) => (
                  <div key={item.id} className="py-4 flex gap-3.5 items-start">
                    
                    {/* Item Image */}
                    <div className="relative w-18 h-18 rounded-xl overflow-hidden bg-[#FAF7F2] border border-[#EDE8DF] shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <h4 className="text-xs sm:text-sm font-semibold text-[#1E1E24] leading-snug line-clamp-2">
                        {item.name}
                      </h4>

                      {/* Variant / Custom Tag */}
                      {item.variantName && (
                        <p className="text-[11px] text-[#8E8E9A]">Variant: {item.variantName}</p>
                      )}

                      {item.customization && (
                        <div className="text-[10px] bg-rose-50 text-[#9D1B28] p-1.5 rounded-md space-y-0.5">
                          <span className="font-bold flex items-center gap-1">
                            <Wand2 className="w-3 h-3" /> Custom Text:
                          </span>
                          <p className="font-mono truncate">{item.customization.text}</p>
                          <p className="text-gray-500">Style: {item.customization.fontFamily}</p>
                        </div>
                      )}

                      {item.isWorkshop && item.workshopDetails && (
                        <div className="text-[10px] bg-teal-50 text-[#3FA796] p-1.5 rounded-md space-y-0.5">
                          <span className="font-bold flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Live Workshop:
                          </span>
                          <p>{item.workshopDetails.date} ({item.workshopDetails.time})</p>
                          <p className="font-bold">
                            {item.workshopDetails.includesKit ? '✅ With Material Kit Delivered' : '🎟️ Workshop Only (No Kit)'}
                          </p>
                        </div>
                      )}

                      {/* Price & Quantity Controls */}
                      <div className="pt-2 flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-extrabold text-[#9D1B28]">
                          {formatINR(item.price * item.quantity)}
                        </span>

                        <div className="flex items-center gap-2">
                          <div className="flex items-center border border-[#EDE8DF] rounded-lg bg-[#FAF7F2]">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1 hover:bg-gray-200 text-gray-600 rounded-l-lg"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold text-[#1E1E24]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 hover:bg-gray-200 text-gray-600 rounded-r-lg"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-[#FAF7F2] text-[#9D1B28] mx-auto flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <h3 className="font-serif-title text-base font-bold text-[#1E1E24]">
                  Your Bag is Empty
                </h3>
                <p className="text-xs text-[#8E8E9A] max-w-xs mx-auto">
                  Looks like you haven&apos;t added any art or craft supplies yet.
                </p>
                <Link
                  href="/category/mdf-paper-cutouts"
                  onClick={closeCart}
                  className="inline-block bg-[#9D1B28] text-white px-5 py-2.5 rounded-full text-xs font-bold"
                >
                  Start Shopping
                </Link>
              </div>
            )}
          </div>

          {/* Footer Summary & Checkout CTA */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-[#EDE8DF] bg-[#FAF7F2] space-y-3">
              <div className="space-y-1.5 text-xs text-[#5A5A66]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1E1E24]">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping (Shiprocket)</span>
                  <span className="font-semibold text-[#1E1E24]">
                    {shippingFee === 0 ? <span className="text-[#3FA796] font-bold">FREE</span> : formatINR(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-[#1E1E24] pt-2 border-t border-gray-200">
                  <span>Grand Total (GST Incl.)</span>
                  <span className="text-[#9D1B28]">{formatINR(grandTotal)}</span>
                </div>
              </div>

              <button
                onClick={openCheckout}
                className="w-full bg-[#9D1B28] hover:bg-[#7F1520] text-white py-3.5 px-4 rounded-xl font-bold text-sm shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to 1-Click Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3FA796]" />
                <span>100% Secure Checkout powered by Razorpay & UPI</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
