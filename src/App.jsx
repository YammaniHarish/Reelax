import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import BillingForm from './components/dashboard/BillingForm';
import OrderSummary from './components/dashboard/OrderSummary';
import PaymentSuccessModal from './components/dashboard/PaymentSuccessModal';
import { ArrowLeft, Sparkles, CreditCard, Shield } from 'lucide-react';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  
  // Shared billing details state
  const [billingDetails, setBillingDetails] = useState({
    companyName: 'abhigyan',
    email: 'abhigyan.pandey@getreelax.com',
    gstNumber: '',
    panNumber: '',
    premise: '',
    street: '',
    state: '',
    city: '',
    country: 'India',
    pincode: '',
  });

  const handleSaveBilling = (data) => {
    setBillingDetails(data);
  };

  const handleProceedPayment = () => {
    setIsPaymentModalOpen(true);
  };

  // Base Quarterly Calculation for App level reference
  // Plan price is ₹4,999/mo, billed quarterly (3 months) = ₹14,999.00
  // Default coupon applied: WELCOME20 (-₹1,000.00)
  // Tax = ₹1,079.64
  // Net Due = ₹16,078.64
  const currentTotal = 16078.64;

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans selection:bg-brand-blue/20 selection:text-brand-blue-hover">
      
      {/* Top Navbar */}
      <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

      {/* Side slide-over drawer */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        activeTab="billing" 
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 animate-fade-in">
        
        {/* Back navigation link */}
        <div className="flex items-center mb-6">
          <button 
            onClick={() => alert("Redirecting back to plan selections...")}
            className="flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to plans</span>
          </button>
        </div>

        {/* Page Title Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 font-heading tracking-tight">
            Review your details
          </h1>
          <p className="text-sm text-slate-500 font-sans mt-1">
            Ensure your billing coordinates match your registered organization details before completing payment.
          </p>
        </div>

        {/* Two Column Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Billing Information Form (Takes 7 columns on large screens) */}
          <div className="lg:col-span-7 space-y-6">
            <BillingForm 
              initialData={billingDetails} 
              onSave={handleSaveBilling} 
            />
            
            {/* Added Value / Premium Security Badge for pixel-perfect trust UX */}
            <div className="flex items-start gap-3.5 bg-white p-4.5 rounded-figma-lg border border-slate-200/80 shadow-sm">
              <div className="p-2 bg-emerald-50 rounded-full text-accent-green mt-0.5">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">Secure Payment Processing</h4>
                <p className="text-xs text-slate-500 font-sans mt-0.5 leading-relaxed">
                  All transactions are encrypted with AES-256 standard and processed through secure token channels. Your credit card information is never stored on our systems.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Checkout Summary (Takes 5 columns on large screens) */}
          <div className="lg:col-span-5">
            <OrderSummary 
              onProceedPayment={handleProceedPayment} 
            />
          </div>

        </div>
      </main>

      {/* Payment simulated multi-stage Success Modal */}
      <PaymentSuccessModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        billingDetails={billingDetails}
        paymentAmount={currentTotal}
      />
      
      {/* Dynamic footer matching a premium design */}
      <footer className="w-full bg-white border-t border-slate-200/80 py-6 px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-sans">
          <p>© {new Date().getFullYear()} Reelax Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
