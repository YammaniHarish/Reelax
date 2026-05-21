import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Loader2, 
  CheckCircle2, 
  ArrowRight, 
  Download, 
  Printer,
  Copy,
  Check
} from 'lucide-react';

export default function PaymentSuccessModal({ isOpen, onClose, billingDetails, paymentAmount }) {
  const [stage, setStage] = useState(1); // 1: Connecting, 2: Verifying, 3: Success
  const [copiedId, setCopiedId] = useState(false);
  const transactionId = "TXN" + Math.floor(Math.random() * 9000000000 + 1000000000);

  useEffect(() => {
    if (!isOpen) {
      setStage(1);
      return;
    }

    // Step-by-step gateway animation
    const timer1 = setTimeout(() => setStage(2), 1800);
    const timer2 = setTimeout(() => setStage(3), 3600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopyTransaction = () => {
    navigator.clipboard.writeText(transactionId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md transition-opacity duration-300">
      <div className="w-full max-w-lg bg-white rounded-figma-2xl border border-slate-200 shadow-2xl overflow-hidden animate-fade-in">
        
        {/* Stages 1 & 2: Connecting and Verifying */}
        {stage < 3 && (
          <div className="py-16 px-8 flex flex-col items-center justify-center text-center space-y-6">
            <div className="relative flex items-center justify-center">
              {/* Outer Pulsing Glow */}
              <span className="absolute inline-flex h-20 w-20 rounded-full bg-brand-blue/10 animate-ping" />
              
              <div className="relative h-20 w-20 rounded-full bg-brand-blue-light flex items-center justify-center text-brand-blue border border-brand-blue/20 shadow-inner">
                <Loader2 className="h-10 w-10 animate-spin stroke-[2.5]" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-800 font-heading">
                {stage === 1 ? "Connecting to Bank Gateway" : "Verifying Your Transaction"}
              </h3>
              <p className="text-sm text-slate-400 max-w-sm">
                {stage === 1 
                  ? "Establishing a secure encrypted connection. Please do not close or refresh this window." 
                  : "Double checking balance credentials and processing ledger receipts securely."}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
              <ShieldCheck className="h-4 w-4 text-brand-blue" />
              <span>Secured by 256-bit SSL Standard</span>
            </div>
          </div>
        )}

        {/* Stage 3: Payment Success Receipt Panel */}
        {stage === 3 && (
          <div className="animate-fade-in">
            {/* Success Top Banner */}
            <div className="bg-[#f0fdf4] px-6 py-8 border-b border-emerald-100 flex flex-col items-center text-center space-y-3">
              <div className="h-14 w-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
                <CheckCircle2 className="h-9 w-9 stroke-[2.5] animate-pulse" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-emerald-800 font-heading">Payment Successful!</h3>
                <p className="text-xs text-emerald-600/90 font-medium mt-0.5">Welcome aboard the Startup plan</p>
              </div>
            </div>

            {/* Receipt details */}
            <div className="p-6 md:p-8 space-y-6">
              {/* Receipt Columns */}
              <div className="bg-[#f8fafc] border border-slate-100 rounded-figma-lg p-5 space-y-4">
                <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-200/60">
                  <span className="text-slate-400 font-medium">RECEIPT TO</span>
                  <span className="font-bold text-slate-800 uppercase tracking-wide">
                    {billingDetails?.companyName || "Abhigyan"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                  <div>
                    <span className="text-xs text-slate-400 font-sans block">Amount Paid</span>
                    <span className="font-bold text-slate-800 font-heading text-base">
                      ₹{paymentAmount?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs text-slate-400 font-sans block">Date & Time</span>
                    <span className="font-semibold text-slate-700">
                      {new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                    </span>
                  </div>

                  <div className="col-span-2">
                    <span className="text-xs text-slate-400 font-sans block">Transaction ID</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="font-mono text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-2.5 py-1 rounded">
                        {transactionId}
                      </span>
                      <button 
                        onClick={handleCopyTransaction}
                        className="p-1 rounded bg-white border border-slate-200 text-slate-400 hover:text-slate-600 transition-colors"
                        title="Copy Transaction ID"
                      >
                        {copiedId ? <Check className="h-3.5 w-3.5 text-accent-green" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button 
                  onClick={handlePrint}
                  className="flex items-center justify-center gap-2 flex-1 rounded-figma-md border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all active:scale-98"
                >
                  <Printer className="h-4 w-4 text-slate-400" />
                  <span>Print Receipt</span>
                </button>
                
                <button 
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 flex-1 rounded-figma-md bg-brand-blue py-3 text-sm font-bold text-white shadow-lg shadow-brand-blue/15 hover:bg-brand-blue-hover hover:shadow-brand-blue/20 transition-all active:scale-98"
                >
                  <span>Go to Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
