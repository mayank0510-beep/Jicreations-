'use client';

import { useState } from 'react';
import { useStore, FREE_SHIPPING_THRESHOLD } from '@/lib/store';
import { X, ShieldCheck, CheckCircle2, Lock, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { formatINR } from '@/lib/utils';

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    closeCheckout,
    cart,
    getCartSubtotal,
    clearCart,
    pincode: savedPincode,
    setPincode,
  } = useStore();

  const [formData, setFormData] = useState({
    name: 'Shivika Singhal',
    email: 'shivika@example.com',
    phone: '9876543210',
    address: 'Flat 402, Sunshine Heights, MG Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: savedPincode || '560001',
    paymentMethod: 'upi', // upi | card | netbanking | cod
    gstNumber: '',
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isCheckoutOpen) return null;

  const subtotal = getCartSubtotal();
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 80;
  const grandTotal = subtotal + shippingFee;

  const handleRazorpayPay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Razorpay Gateway Payment Flow
    setTimeout(() => {
      setIsProcessing(false);
      const generatedOrderId = 'JC-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedOrderId);
      setOrderSuccess(true);
      clearCart();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-[#EDE8DF] overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#EDE8DF] flex items-center justify-between bg-[#FAF7F2]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#9D1B28] text-white flex items-center justify-center font-bold text-xs">
              ⚡
            </div>
            <div>
              <h3 className="font-serif-title text-base sm:text-lg font-bold text-[#1E1E24]">
                JiCreations Express Checkout
              </h3>
              <p className="text-[11px] text-[#8E8E9A]">Powered by Razorpay & Shiprocket</p>
            </div>
          </div>

          <button
            onClick={closeCheckout}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {orderSuccess ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-teal-100 text-[#3FA796] rounded-full flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-[#3FA796]">
                  Order Placed Successfully!
                </span>
                <h3 className="font-serif-title text-2xl font-bold text-[#1E1E24]">
                  Thank You, {formData.name.split(' ')[0]}!
                </h3>
                <p className="text-xs text-[#5A5A66]">
                  Order ID: <strong className="text-[#9D1B28] font-mono">{orderId}</strong>
                </p>
              </div>

              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#EDE8DF] text-xs text-left max-w-md mx-auto space-y-2">
                <p className="font-bold text-[#1E1E24]">📦 Shipping Updates (Shiprocket):</p>
                <p className="text-gray-600">
                  Tracking AWB & WhatsApp confirmation dispatched to <strong>+91 {formData.phone}</strong>.
                </p>
                <p className="text-gray-600">
                  Estimated Delivery: <strong>3-4 business days</strong> to {formData.city} ({formData.pincode}).
                </p>
              </div>

              <button
                onClick={() => {
                  setOrderSuccess(false);
                  closeCheckout();
                }}
                className="inline-block bg-[#9D1B28] text-white px-8 py-3 rounded-full font-bold text-xs sm:text-sm shadow-md"
              >
                Continue Crafting & Shopping
              </button>
            </div>
          ) : (
            <form onSubmit={handleRazorpayPay} className="space-y-6">
              
              {/* Customer Contact */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#9D1B28] flex items-center gap-1.5">
                  <span>1. Contact & WhatsApp Updates</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-gray-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] focus:bg-white focus:border-[#9D1B28] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-700 block mb-1">Mobile Number (For WhatsApp AWB)</label>
                    <div className="flex">
                      <span className="inline-flex items-center px-2.5 rounded-l-xl border border-r-0 border-[#EDE8DF] bg-gray-100 text-xs font-semibold text-gray-600">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-r-xl bg-[#FAF7F2] border border-[#EDE8DF] focus:bg-white focus:border-[#9D1B28] outline-none font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#9D1B28] flex items-center gap-1.5">
                  <span>2. Delivery Address (Shiprocket Integrated)</span>
                </h4>
                <div>
                  <label className="text-[11px] font-semibold text-gray-700 block mb-1">Street Address / House No.</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] focus:bg-white focus:border-[#9D1B28] outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-gray-700 block mb-1">PIN Code</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={formData.pincode}
                      onChange={(e) => {
                        setFormData({ ...formData, pincode: e.target.value });
                        setPincode(e.target.value);
                      }}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] focus:bg-white focus:border-[#9D1B28] outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-700 block mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] focus:bg-white focus:border-[#9D1B28] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-700 block mb-1">State</label>
                    <input
                      type="text"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] focus:bg-white focus:border-[#9D1B28] outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Methods (Razorpay / UPI) */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#9D1B28] flex items-center gap-1.5">
                  <span>3. Payment Options (100% Encrypted)</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'upi', name: '⚡ UPI / GPay', desc: 'Instant 0% fee' },
                    { id: 'card', name: '💳 Card', desc: 'Visa / MC / RuPay' },
                    { id: 'netbanking', name: '🏦 NetBanking', desc: 'All Indian Banks' },
                    { id: 'cod', name: '💵 COD', desc: 'Cash on Delivery' },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentMethod: method.id })}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        formData.paymentMethod === method.id
                          ? 'border-[#9D1B28] bg-rose-50/50 shadow-xs font-bold'
                          : 'border-[#EDE8DF] hover:border-gray-300'
                      }`}
                    >
                      <span className="text-xs text-[#1E1E24] block">{method.name}</span>
                      <span className="text-[10px] text-gray-500 block">{method.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Order Summary & Submit */}
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE8DF] space-y-2">
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Cart Items ({cart.length})</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Shiprocket Shipping</span>
                  <span>{shippingFee === 0 ? <strong className="text-[#3FA796]">FREE</strong> : formatINR(shippingFee)}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-[#1E1E24] pt-2 border-t border-gray-200">
                  <span>Total Amount Payable</span>
                  <span className="text-[#9D1B28]">{formatINR(grandTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-[#9D1B28] hover:bg-[#7F1520] disabled:bg-gray-400 text-white py-3.5 px-4 rounded-xl font-bold text-sm shadow-md active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Connecting to Razorpay Secure Gateway...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Pay {formatINR(grandTotal)} with Razorpay</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
