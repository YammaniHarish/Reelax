import React, { useState, useEffect } from 'react';
import { Building2, Mail, Hash, MapPin, Landmark, CheckCircle, ChevronDown } from 'lucide-react';

const STATE_CITIES = {
  "Delhi": ["New Delhi", "Dwarka", "Rohini"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane"],
  "Karnataka": ["Bengaluru", "Mysore", "Hubli", "Mangalore"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Trichy"],
  "Uttar Pradesh": ["Noida", "Lucknow", "Kanpur", "Ghaziabad"],
};

export default function BillingForm({ onSave, initialData }) {
  const [formData, setFormData] = useState({
    companyName: initialData?.companyName || 'abhigyan',
    email: initialData?.email || 'abhigyan.pandey@getreelax.com',
    gstNumber: initialData?.gstNumber || '',
    panNumber: initialData?.panNumber || '',
    premise: initialData?.premise || '',
    street: initialData?.street || '',
    state: initialData?.state || '',
    city: initialData?.city || '',
    country: initialData?.country || 'India',
    pincode: initialData?.pincode || '',
  });

  const [errors, setErrors] = useState({});
  const [isSaved, setIsSaved] = useState(false);

  // Available cities dependent on selected State
  const [cities, setCities] = useState([]);

  useEffect(() => {
    if (formData.state && STATE_CITIES[formData.state]) {
      setCities(STATE_CITIES[formData.state]);
    } else {
      setCities([]);
    }
  }, [formData.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // Clear city if state changes
      ...(name === 'state' ? { city: '' } : {})
    }));
    
    // Clear error
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setIsSaved(false);
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.companyName.trim()) tempErrors.companyName = 'Company name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.premise.trim()) tempErrors.premise = 'Premise/House no. is required';
    if (!formData.street.trim()) tempErrors.street = 'Street is required';
    if (!formData.state) tempErrors.state = 'State selection is required';
    if (!formData.city) tempErrors.city = 'City selection is required';
    
    if (!formData.pincode.trim()) {
      tempErrors.pincode = 'Pin code is required';
    } else if (!/^\d{6}$/.test(formData.pincode.trim())) {
      tempErrors.pincode = 'Pin code must be exactly 6 digits';
    }

    if (formData.gstNumber && !/^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/.test(formData.gstNumber)) {
      tempErrors.gstNumber = 'Invalid GST format (e.g. 22AAAAA1111A1Z1)';
    }

    if (formData.panNumber && !/^[A-Z]{5}\d{4}[A-Z]{1}$/.test(formData.panNumber)) {
      tempErrors.panNumber = 'Invalid PAN format (e.g. ABCDE1234F)';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSaved(true);
      if (onSave) {
        onSave(formData);
      }
      // Temporary auto dismiss for premium UX feel
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  const handleCancel = () => {
    setFormData({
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
    setErrors({});
    setIsSaved(false);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-figma-xl border border-slate-200/80 shadow-sm relative overflow-hidden transition-all duration-300 hover:shadow-md">
      {/* Visual background indicator for success */}
      {isSaved && (
        <div className="absolute inset-x-0 top-0 h-1 bg-accent-green animate-pulse" />
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold font-heading text-slate-800">Billing Information</h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">Please provide your official billing coordinates below.</p>
        </div>
        {isSaved && (
          <div className="flex items-center gap-1.5 text-xs font-semibold text-accent-green bg-emerald-50 px-2.5 py-1 rounded-full animate-fade-in">
            <CheckCircle className="h-3.5 w-3.5" />
            <span>Details Saved</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Company Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">Company Name</label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Building2 className="h-4 w-4" />
              </div>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Company Name"
                className={`w-full rounded-figma-md border bg-[#f8fafc] py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition-all focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 ${
                  errors.companyName ? 'border-accent-rose focus:border-accent-rose focus:ring-accent-rose/15 bg-rose-50/10' : 'border-slate-200/80'
                }`}
              />
            </div>
            {errors.companyName && <p className="text-xs font-medium text-accent-rose">{errors.companyName}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">Email Address</label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Mail className="h-4 w-4" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="email@example.com"
                className={`w-full rounded-figma-md border bg-[#f8fafc] py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition-all focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 ${
                  errors.email ? 'border-accent-rose focus:border-accent-rose focus:ring-accent-rose/15 bg-rose-50/10' : 'border-slate-200/80'
                }`}
              />
            </div>
            {errors.email && <p className="text-xs font-medium text-accent-rose">{errors.email}</p>}
          </div>

          {/* GST Number */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">GST Number <span className="text-slate-400 font-normal lowercase">(optional)</span></label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Hash className="h-4 w-4" />
              </div>
              <input
                type="text"
                name="gstNumber"
                value={formData.gstNumber}
                onChange={handleChange}
                placeholder="GST Number"
                className={`w-full rounded-figma-md border bg-[#f8fafc] py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition-all focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 ${
                  errors.gstNumber ? 'border-accent-rose focus:border-accent-rose focus:ring-accent-rose/15 bg-rose-50/10' : 'border-slate-200/80'
                }`}
              />
            </div>
            {errors.gstNumber && <p className="text-xs font-medium text-accent-rose">{errors.gstNumber}</p>}
          </div>

          {/* PAN Number */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">PAN Number <span className="text-slate-400 font-normal lowercase">(optional)</span></label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Landmark className="h-4 w-4" />
              </div>
              <input
                type="text"
                name="panNumber"
                value={formData.panNumber}
                onChange={handleChange}
                placeholder="PAN Number"
                className={`w-full rounded-figma-md border bg-[#f8fafc] py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition-all focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 ${
                  errors.panNumber ? 'border-accent-rose focus:border-accent-rose focus:ring-accent-rose/15 bg-rose-50/10' : 'border-slate-200/80'
                }`}
              />
            </div>
            {errors.panNumber && <p className="text-xs font-medium text-accent-rose">{errors.panNumber}</p>}
          </div>

          {/* Premise/House no */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">Premise/House no.</label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <MapPin className="h-4 w-4" />
              </div>
              <input
                type="text"
                name="premise"
                value={formData.premise}
                onChange={handleChange}
                placeholder="Premise/House no."
                className={`w-full rounded-figma-md border bg-[#f8fafc] py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition-all focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 ${
                  errors.premise ? 'border-accent-rose focus:border-accent-rose focus:ring-accent-rose/15 bg-rose-50/10' : 'border-slate-200/80'
                }`}
              />
            </div>
            {errors.premise && <p className="text-xs font-medium text-accent-rose">{errors.premise}</p>}
          </div>

          {/* Street */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">Street</label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <MapPin className="h-4 w-4" />
              </div>
              <input
                type="text"
                name="street"
                value={formData.street}
                onChange={handleChange}
                placeholder="Street"
                className={`w-full rounded-figma-md border bg-[#f8fafc] py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition-all focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 ${
                  errors.street ? 'border-accent-rose focus:border-accent-rose focus:ring-accent-rose/15 bg-rose-50/10' : 'border-slate-200/80'
                }`}
              />
            </div>
            {errors.street && <p className="text-xs font-medium text-accent-rose">{errors.street}</p>}
          </div>

          {/* State */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">State</label>
            <div className="relative">
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className={`w-full rounded-figma-md border bg-[#f8fafc] py-2.5 px-4 text-sm text-slate-900 outline-none appearance-none transition-all focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 ${
                  errors.state ? 'border-accent-rose focus:border-accent-rose focus:ring-accent-rose/15' : 'border-slate-200/80'
                }`}
              >
                <option value="">Select state</option>
                {Object.keys(STATE_CITIES).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
                <ChevronDown className="h-4 w-4" />
              </div>
            </div>
            {errors.state && <p className="text-xs font-medium text-accent-rose">{errors.state}</p>}
          </div>

          {/* City */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">City</label>
            <div className="relative">
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                disabled={!formData.state}
                className={`w-full rounded-figma-md border bg-[#f8fafc] py-2.5 px-4 text-sm text-slate-900 outline-none appearance-none transition-all disabled:opacity-60 disabled:cursor-not-allowed focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 ${
                  errors.city ? 'border-accent-rose focus:border-accent-rose focus:ring-accent-rose/15' : 'border-slate-200/80'
                }`}
              >
                <option value="">Select city</option>
                {cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
                <ChevronDown className="h-4 w-4" />
              </div>
            </div>
            {errors.city && <p className="text-xs font-medium text-accent-rose">{errors.city}</p>}
          </div>

          {/* Country */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">Country</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              readOnly
              className="w-full rounded-figma-md border border-slate-200 bg-slate-100 py-2.5 px-4 text-sm text-slate-500 outline-none cursor-not-allowed"
            />
          </div>

          {/* Pin Code */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">Pin Code</label>
            <input
              type="text"
              name="pincode"
              maxLength={6}
              value={formData.pincode}
              onChange={handleChange}
              placeholder="Pincode"
              className={`w-full rounded-figma-md border bg-[#f8fafc] py-2.5 px-4 text-sm text-slate-900 outline-none transition-all focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 ${
                errors.pincode ? 'border-accent-rose focus:border-accent-rose focus:ring-accent-rose/15 bg-rose-50/10' : 'border-slate-200/80'
              }`}
            />
            {errors.pincode && <p className="text-xs font-medium text-accent-rose">{errors.pincode}</p>}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3.5 pt-4 mt-6 border-t border-slate-100">
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-figma-md border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 bg-white hover:bg-slate-50 hover:text-slate-800 transition-all active:scale-98"
          >
            Cancel
          </button>
          
          <button
            type="submit"
            className="rounded-figma-md bg-brand-blue px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/10 hover:bg-brand-blue-hover hover:shadow-brand-blue/20 transition-all active:scale-98"
          >
            Save Details
          </button>
        </div>
      </form>
    </div>
  );
}
