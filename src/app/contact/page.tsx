'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [inquiryType, setInquiryType] = useState('retail'); // retail | wholesale | workshop

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-10 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#9D1B28] block">
            We Love Talking Craft
          </span>
          <h1 className="font-serif-title text-3xl sm:text-4xl font-extrabold text-[#1E1E24]">
            Get In Touch With JiCreations
          </h1>
          <p className="text-xs sm:text-sm text-[#5A5A66]">
            Whether you need custom dimensions for laser cutouts, bulk B2B craft supplies, or corporate workshop bookings — our team is here for you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-[#1E1E24] text-white rounded-3xl p-8 sm:p-10 space-y-8 shadow-xl">
            <div>
              <h3 className="font-serif-title text-2xl font-bold text-white">
                Ji Creations Studio
              </h3>
              <p className="text-xs text-rose-200 mt-1 font-script text-base">
                Crafting Happiness Across India
              </p>
            </div>

            <div className="space-y-5 text-sm text-gray-300">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-800 text-[#F47B6E] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-white text-xs">WhatsApp &amp; Call Support</strong>
                  <span className="text-xs text-gray-400">+91 98765 43210</span>
                  <p className="text-[10px] text-gray-500">Mon - Sat: 10:00 AM - 7:00 PM IST</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-800 text-[#3FA796] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-white text-xs">Email Inquiries</strong>
                  <span className="text-xs text-gray-400">support@jicreations.com</span>
                  <p className="text-[10px] text-gray-500">Fast response within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-800 text-[#F6AE2D] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-white text-xs">Artisan Studio &amp; Fulfillment</strong>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    JiCreations Studio, Sector 62, Noida, Uttar Pradesh 201309, India.
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Direct CTA */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white py-3.5 px-4 rounded-2xl font-bold text-xs shadow-md transition-all active:scale-98"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat Directly on WhatsApp</span>
            </a>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-[#EDE8DF] shadow-xs">
            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <div className="w-14 h-14 bg-teal-100 text-[#3FA796] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif-title text-xl font-bold text-[#1E1E24]">
                  Message Received!
                </h3>
                <p className="text-xs text-[#5A5A66] max-w-sm mx-auto">
                  Thank you for reaching out. Our craft team will review your inquiry and message you on WhatsApp or Email within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1E24] mb-2">
                    Inquiry Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'retail', label: 'Order Inquiry' },
                      { id: 'wholesale', label: 'Bulk / Wholesale' },
                      { id: 'workshop', label: 'Private Workshop' },
                    ].map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setInquiryType(type.id)}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          inquiryType === type.id
                            ? 'border-[#9D1B28] bg-rose-50 text-[#9D1B28]'
                            : 'border-[#EDE8DF] text-[#5A5A66] hover:border-gray-300'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Shivika"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] focus:bg-white focus:border-[#9D1B28] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">WhatsApp Mobile No.</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] focus:bg-white focus:border-[#9D1B28] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. shivika@example.com"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] focus:bg-white focus:border-[#9D1B28] outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Your Requirements / Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe the product details, quantities, custom dimensions, or dates required..."
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] focus:bg-white focus:border-[#9D1B28] outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#9D1B28] hover:bg-[#7F1520] text-white py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
