'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { Truck, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function PincodeChecker() {
  const { pincode: storedPincode, setPincode } = useStore();
  const [inputPincode, setInputPincode] = useState(storedPincode || '');
  const [status, setStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
  const [city, setCity] = useState('');

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputPincode.length !== 6) {
      setStatus('invalid');
      return;
    }

    setStatus('checking');
    setTimeout(() => {
      // Pin code validation simulation with Indian cities
      const pinPrefix = inputPincode.slice(0, 2);
      let detectedCity = 'Metropolitan Area';
      if (pinPrefix === '11') detectedCity = 'Delhi NCR';
      else if (pinPrefix === '40') detectedCity = 'Mumbai';
      else if (pinPrefix === '56') detectedCity = 'Bengaluru';
      else if (pinPrefix === '60') detectedCity = 'Chennai';
      else if (pinPrefix === '50') detectedCity = 'Hyderabad';
      else detectedCity = 'India Tier-1/2 City';

      setCity(detectedCity);
      setStatus('valid');
      setPincode(inputPincode, detectedCity, true);
    }, 600);
  };

  return (
    <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#EDE8DF] space-y-2.5">
      <div className="flex items-center justify-between text-xs font-semibold text-[#1E1E24]">
        <span className="flex items-center gap-1.5">
          <Truck className="w-4 h-4 text-[#9D1B28]" />
          <span>Estimated Delivery &amp; PIN Code Check</span>
        </span>
        <span className="text-[10px] text-[#8E8E9A]">Shiprocket Express</span>
      </div>

      <form onSubmit={handleCheck} className="flex gap-2">
        <input
          type="text"
          maxLength={6}
          placeholder="Enter 6-digit PIN Code"
          value={inputPincode}
          onChange={(e) => {
            setInputPincode(e.target.value.replace(/\D/g, ''));
            if (status !== 'idle') setStatus('idle');
          }}
          className="flex-1 px-3 py-2 text-xs rounded-xl bg-white border border-[#EDE8DF] focus:border-[#9D1B28] outline-none font-mono"
        />
        <button
          type="submit"
          disabled={status === 'checking'}
          className="bg-[#1E1E24] hover:bg-[#9D1B28] text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
        >
          {status === 'checking' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Check'}
        </button>
      </form>

      {status === 'valid' && (
        <div className="text-[11px] text-[#3FA796] flex items-start gap-1.5 pt-1 animate-in fade-in">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <div>
            <strong>Available for Delivery to {city} ({inputPincode})</strong>
            <p className="text-gray-600 text-[10px]">
              Expected in <strong>2-4 business days</strong> • Cash on Delivery &amp; Prepaid available.
            </p>
          </div>
        </div>
      )}

      {status === 'invalid' && (
        <div className="text-[11px] text-rose-600 flex items-center gap-1.5 pt-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Please enter a valid 6-digit Indian PIN code.</span>
        </div>
      )}
    </div>
  );
}
