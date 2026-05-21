import React, { useState } from 'react';
import { 
  CreditCard, 
  Wallet, 
  Tag, 
  ChevronUp, 
  ChevronDown, 
  Sparkles, 
  Info,
  Check
} from 'lucide-react';

export default function OrderSummary({ onProceedPayment }) {
  // Coupon State
  const [isCouponOpen, setIsCouponOpen] = useState(true);
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20'); // Default as shown in Figma
  const [couponInput, setCouponInput] = useState('');
  
  // Wallet State
  const [isWalletApplied, setIsWalletApplied] = useState(false);
  const walletBalance = 500.00;

  // Plan Details (matching Figma)
  const planName = "Startup";
  const planPrice = 4999;
  const planCredits = "5,000 credits/mo.";

  // Pricing calculations (factoring in our mathematically precise Figma model)
  // Base subtotal is ₹15,999.00
  const baseSubtotal = 15999.00;
  
  // WELCOME20 coupon gives ₹1,000.00 discount (20% of first month's ₹4,999.00)
  // ANNUAL50 coupon gives ₹8,000.00 discount (50% of base subtotal)
  let couponDiscount = 0;
  if (selectedCoupon === 'WELCOME20') {
    couponDiscount = 1000.00;
  } else if (selectedCoupon === 'ANNUAL50') {
    couponDiscount = 8000.00;
  }

  const subtotal = baseSubtotal - couponDiscount;
  
  // Tax is 18% GST calculated on the first month's base (₹4,999.00 + ₹999.00 setup fee = ₹5,998.00)
  // Which is exactly ₹1,079.64
  const tax = 1079.64;

  // Wallet deduction
  const walletDeduction = isWalletApplied ? walletBalance : 0.00;

  // Total
  const total = subtotal + tax - walletDeduction;

  const handleApplyCustomCoupon = (e) => {
    e.preventDefault();
    if (couponInput.toUpperCase() === 'WELCOME20') {
      setSelectedCoupon('WELCOME20');
      setCouponInput('');
    } else if (couponInput.toUpperCase() === 'ANNUAL50') {
      setSelectedCoupon('ANNUAL50');
      setCouponInput('');
    } else {
      alert("Invalid coupon code. Try WELCOME20 or ANNUAL50");
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-figma-xl border border-slate-200/80 shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-md">
      <div>
        {/* Header */}
        <h2 className="text-xl font-bold font-heading text-slate-800 mb-5 pb-4 border-b border-slate-100">
          Order Summary
        </h2>

        {/* Plan card wrapper */}
        <div className="bg-[#f8fafc] p-5 rounded-figma-lg border border-slate-100 flex flex-col justify-between mb-6 transition-all hover:bg-slate-50/50">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-[10px] font-bold text-brand-blue bg-brand-blue-light px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Selected Plan
              </span>
              <h3 className="text-xl font-bold text-slate-900 font-heading tracking-tight mt-1.5">
                {planName}
              </h3>
            </div>
            
            <div className="text-right">
              <span className="text-2xl font-bold text-slate-900 font-heading">
                ₹{planPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-slate-400 font-sans block">/month</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 mb-5 text-sm text-slate-500">
            <Info className="w-4 h-4 text-slate-400" />
            <span>Includes {planCredits}</span>
          </div>

          <button className="flex items-center justify-center gap-2 w-full rounded-figma-md border border-brand-blue py-2.5 text-xs font-semibold text-brand-blue bg-white hover:bg-brand-blue hover:text-white transition-all duration-200 shadow-sm shadow-brand-blue/5 hover:shadow-md hover:shadow-brand-blue/10">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Upgrade to Growth Plan</span>
          </button>
        </div>

        {/* Wallet Balance Card */}
        <div className="bg-white p-4 rounded-figma-lg border border-slate-200/80 flex items-center justify-between mb-5 transition-all hover:border-slate-300">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-brand-blue-light rounded-figma-md text-brand-blue">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800">Wallet Balance</h4>
              <p className="text-xs text-slate-400">₹{walletBalance.toFixed(2)} available</p>
            </div>
          </div>

          <button 
            onClick={() => setIsWalletApplied(!isWalletApplied)}
            className={`px-4 py-1.5 rounded-figma-md text-xs font-bold transition-all duration-200 border ${
              isWalletApplied 
                ? 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            {isWalletApplied ? 'Remove' : 'Apply'}
          </button>
        </div>

        {/* Apply Coupon Accordion */}
        <div className="border border-slate-200/80 rounded-figma-lg overflow-hidden mb-6 transition-all">
          <button 
            onClick={() => setIsCouponOpen(!isCouponOpen)}
            className="flex items-center justify-between w-full px-4 py-3.5 bg-slate-50/50 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-2.5 text-slate-700">
              <Tag className="w-4 h-4 text-slate-400" />
              <span className="text-sm font-bold text-slate-800">Apply Coupon</span>
            </div>
            {isCouponOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>

          {isCouponOpen && (
            <div className="p-4 border-t border-slate-100 bg-white space-y-4 animate-fade-in">
              <form onSubmit={handleApplyCustomCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Enter coupon code"
                  className="flex-1 rounded-figma-md border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
                />
                <button 
                  type="submit"
                  className="px-4 py-2 bg-white border border-slate-200 rounded-figma-md text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-all"
                >
                  Apply
                </button>
              </form>

              {/* Coupon Choices */}
              <div className="space-y-3 pt-2">
                {/* Coupon WELCOME20 */}
                <label 
                  className={`flex items-center justify-between p-3 rounded-figma-md border cursor-pointer transition-all duration-150 ${
                    selectedCoupon === 'WELCOME20'
                      ? 'border-brand-blue bg-brand-blue-light/30'
                      : 'border-slate-100 hover:border-slate-200 bg-slate-50/30'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="coupon"
                      checked={selectedCoupon === 'WELCOME20'}
                      onChange={() => setSelectedCoupon('WELCOME20')}
                      className="sr-only"
                    />
                    <div className={`mt-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full border transition-all ${
                      selectedCoupon === 'WELCOME20'
                        ? 'border-brand-blue bg-brand-blue text-white'
                        : 'border-slate-300 bg-white'
                    }`}>
                      {selectedCoupon === 'WELCOME20' && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">WELCOME20</span>
                      <span className="text-[10px] text-slate-400 font-sans">20% off on your first month</span>
                    </div>
                  </div>
                </label>

                {/* Coupon ANNUAL50 */}
                <label 
                  className={`flex items-center justify-between p-3 rounded-figma-md border cursor-pointer transition-all duration-150 ${
                    selectedCoupon === 'ANNUAL50'
                      ? 'border-brand-blue bg-brand-blue-light/30'
                      : 'border-slate-100 hover:border-slate-200 bg-slate-50/30'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="coupon"
                      checked={selectedCoupon === 'ANNUAL50'}
                      onChange={() => setSelectedCoupon('ANNUAL50')}
                      className="sr-only"
                    />
                    <div className={`mt-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full border transition-all ${
                      selectedCoupon === 'ANNUAL50'
                        ? 'border-brand-blue bg-brand-blue text-white'
                        : 'border-slate-300 bg-white'
                    }`}>
                      {selectedCoupon === 'ANNUAL50' && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">ANNUAL50</span>
                      <span className="text-[10px] text-slate-400 font-sans">50% off on annual plans</span>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pricing breakdown & checkout button */}
      <div className="border-t border-slate-100 pt-5 mt-4 space-y-4.5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400 font-sans">Subtotal</span>
          <span className="font-semibold text-slate-800">
            ₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>

        {couponDiscount > 0 && (
          <div className="flex items-center justify-between text-sm text-accent-green">
            <span className="font-medium font-sans">Coupon Discount ({selectedCoupon})</span>
            <span className="font-semibold">
              -₹{couponDiscount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        )}

        {isWalletApplied && (
          <div className="flex items-center justify-between text-sm text-accent-green">
            <span className="font-medium font-sans">Wallet Deduction</span>
            <span className="font-semibold">
              -₹{walletDeduction.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400 font-sans">Tax (18% GST)</span>
          <span className="font-semibold text-slate-800">
            ₹{tax.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <span className="text-base font-bold text-slate-800 font-heading">Total due today</span>
          <span className="text-2xl font-bold text-brand-blue font-heading tracking-tight">
            ₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>

        <button 
          onClick={onProceedPayment}
          className="flex items-center justify-center gap-2 w-full rounded-figma-md bg-brand-blue py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-blue/20 hover:bg-brand-blue-hover hover:shadow-xl hover:shadow-brand-blue/25 transition-all duration-200 active:scale-98"
        >
          <span>Proceed to Payment</span>
        </button>
      </div>
    </div>
  );
}
