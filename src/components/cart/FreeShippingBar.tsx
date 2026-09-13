'use client';

import { useStore, FREE_SHIPPING_THRESHOLD } from '@/lib/store';
import { Truck, CheckCircle2 } from 'lucide-react';
import { formatINR } from '@/lib/utils';

export default function FreeShippingBar() {
  const { getCartSubtotal } = useStore();
  const subtotal = getCartSubtotal();

  const isFree = subtotal >= FREE_SHIPPING_THRESHOLD;
  const difference = FREE_SHIPPING_THRESHOLD - subtotal;
  const percent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div className="bg-[#FAF7F2] p-3.5 rounded-xl border border-[#EDE8DF]">
      <div className="flex items-center justify-between text-xs mb-2">
        {isFree ? (
          <span className="font-bold text-[#3FA796] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            🎉 You unlocked FREE Express Shipping!
          </span>
        ) : (
          <span className="font-medium text-[#1E1E24] flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-[#9D1B28]" />
            Add <strong className="text-[#9D1B28]">{formatINR(difference)}</strong> more for <strong>FREE Delivery</strong>
          </span>
        )}
        <span className="text-[11px] font-bold text-gray-500">{percent}%</span>
      </div>

      {/* Progress Track */}
      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isFree ? 'bg-[#3FA796]' : 'bg-[#9D1B28]'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
