import React, { useState } from 'react';
import { X, CheckCircle, Send } from 'lucide-react';
import { PRODUCTS_CATALOG } from '../data/companyData';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProduct?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  preselectedProduct = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    product: preselectedProduct || 'Lithium Ion Battery Packs & Storage Systems',
    quantity: '1 Unit',
    specifications: '',
    preferredContact: 'phone',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // after 3s reset or let user close
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-white dark:bg-[#0d1424] border border-gray-200 dark:border-white/20 rounded-2xl shadow-2xl p-6 sm:p-8 text-gray-900 dark:text-white overflow-hidden max-h-[90vh] overflow-y-auto transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-gray-950 dark:hover:text-white transition"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
              <CheckCircle className="w-9 h-9" />
            </div>
            <h3 className="text-2xl font-bold text-gray-950 dark:text-white">Quotation Request Received!</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm max-w-md mx-auto">
              Thank you, <span className="font-semibold text-gray-950 dark:text-white">{formData.name}</span>. Our technical sales engineering team at VVK Industries will evaluate your specifications and contact you within 2 hours.
            </p>
            <div className="pt-4 flex justify-center gap-4">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-full bg-[#0e172e] hover:bg-[#162347] text-white text-xs font-semibold uppercase tracking-wider"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6 border-b border-gray-200 dark:border-white/10 pb-4">
              <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
                Official RFQ Desk • 90% Response Rate
              </span>
              <h2 className="text-2xl font-black text-gray-950 dark:text-white mt-1">
                Request an Engineering Quote
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                Direct manufacturing dispatch from our Chennai facility. OEM & custom specifications welcomed.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ramesh Krishnan"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#151e33] border border-gray-300 dark:border-white/10 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Company / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Apollo Tyres / MRF Vendor"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#151e33] border border-gray-300 dark:border-white/10 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ramesh@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#151e33] border border-gray-300 dark:border-white/10 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Phone / Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91-8047547168"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#151e33] border border-gray-300 dark:border-white/10 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Product / Machinery of Interest
                  </label>
                  <select
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#151e33] border border-gray-300 dark:border-white/10 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition"
                  >
                    {PRODUCTS_CATALOG.map((p) => (
                      <option key={p.id} value={p.name} className="bg-white dark:bg-slate-900 text-gray-900 dark:text-white">
                        {p.name}
                      </option>
                    ))}
                    <option value="Custom SPM Automation" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-white">
                      Custom SPM Automation / Design
                    </option>
                    <option value="Band Building Machine" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-white">
                      Automotive Tyre Band Building Machine
                    </option>
                    <option value="Repair / Soldering Overhaul" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-white">
                      Repair / Soldering Maintenance Contract
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Estimated Quantity / Project Scope
                  </label>
                  <input
                    type="text"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder="e.g. 1 Machine / 50 Battery Packs"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#151e33] border border-gray-300 dark:border-white/10 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Detailed Technical Specifications / Requirements
                </label>
                <textarea
                  rows={3}
                  value={formData.specifications}
                  onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                  placeholder="Provide parameters such as payload, cycle rate, voltage, dimensions, or drawing references..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 dark:bg-[#151e33] border border-gray-300 dark:border-white/10 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 transition"
                ></textarea>
              </div>

              <div className="pt-2 flex items-center justify-between flex-wrap gap-3">
                <div className="text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  Quick WhatsApp / Call response available
                </div>
                <button
                  type="submit"
                  className="px-7 py-3 rounded-full bg-[#0e172e] hover:bg-[#162347] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md transition active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit RFP Request</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
