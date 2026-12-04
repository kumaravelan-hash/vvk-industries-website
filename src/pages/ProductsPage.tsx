import React, { useState } from 'react';
import { Search, ArrowUpRight, Check, Phone, MessageSquare } from 'lucide-react';
import { PRODUCTS_CATALOG, PRODUCT_CATEGORIES_DATA, COMPANY_INFO } from '../data/companyData';

interface ProductsPageProps {
  onOpenQuoteModal: (product?: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onOpenQuoteModal }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [activeModalProduct, setActiveModalProduct] = useState<typeof PRODUCTS_CATALOG[0] | null>(null);

  const categories = [
    'All',
    ...PRODUCT_CATEGORIES_DATA.map((c) => c.name),
  ];

  const filtered = PRODUCTS_CATALOG.filter((p) => {
    const matchCat = selectedCat === 'All' || p.category.toLowerCase().includes(selectedCat.toLowerCase());
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-white py-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="border-b border-gray-200 dark:border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
              Manufactured Machinery & Energy Storage (Est. 1984)
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-gray-950 dark:text-white">
              Our Products
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xl">
              Precision machinery for tyre manufacturing, converting lines, custom SPM automation, and high-capacity battery solutions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search catalog..."
                className="w-full pl-9 pr-4 py-2 rounded-full bg-gray-100 dark:bg-[#151f38] border border-gray-200 dark:border-white/10 text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
            </div>
            <button
              onClick={() => onOpenQuoteModal()}
              className="px-5 py-2 rounded-full bg-[#0e172e] hover:bg-[#162347] text-xs font-semibold text-white whitespace-nowrap shadow-md transition"
            >
              Get Bulk Quote
            </button>
          </div>
        </div>

        {/* Category Pills with counts from user prompt */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((c) => {
            const catMeta = PRODUCT_CATEGORIES_DATA.find((item) => item.name === c);
            return (
              <button
                key={c}
                onClick={() => setSelectedCat(c)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition flex items-center gap-1.5 ${
                  selectedCat === c
                    ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                    : 'bg-gray-100 dark:bg-[#121a30] text-gray-700 dark:text-gray-300 hover:text-gray-950 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-[#182342] border border-gray-200 dark:border-white/5'
                }`}
              >
                <span>{c}</span>
                {catMeta && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${selectedCat === c ? 'bg-black/30 text-white' : 'bg-gray-200 dark:bg-white/10 text-gray-600 dark:text-gray-300'}`}>
                    {catMeta.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((prod) => (
            <div
              key={prod.id}
              className="bg-white dark:bg-[#10172e] rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 flex flex-col justify-between shadow-md hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-500/50 transition duration-300 group"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-gray-100 dark:bg-slate-900">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-mono px-2.5 py-1 rounded-full font-semibold backdrop-blur-sm shadow-sm">
                    {prod.category}
                  </span>
                  <span className="absolute top-3 right-3 bg-black/70 text-white text-[10px] font-mono px-2.5 py-1 rounded-full font-semibold backdrop-blur-sm">
                    {prod.countLabel}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-bold text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                    {prod.description}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    {prod.features.slice(0, 3).map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300">
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Quick specs pill */}
                  <div className="pt-2 border-t border-gray-100 dark:border-white/5 flex flex-wrap gap-2 text-[10px] font-mono text-gray-500 dark:text-gray-400">
                    {Object.entries(prod.specs).slice(0, 2).map(([k, v]) => (
                      <span key={k} className="bg-gray-50 dark:bg-white/5 px-2 py-1 rounded border border-gray-100 dark:border-white/5">
                        {k}: <span className="text-gray-900 dark:text-gray-200 font-semibold">{v}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-gray-100 dark:border-white/5 mt-4">
                <button
                  onClick={() => setActiveModalProduct(prod)}
                  className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 flex items-center gap-1 font-semibold"
                >
                  <span>Full Datasheet</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onOpenQuoteModal(prod.name)}
                  className="px-4 py-2 rounded-full bg-[#0e172e] hover:bg-[#162347] text-xs font-bold uppercase tracking-wider text-white shadow-sm transition"
                >
                  Contact Supplier
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Fast Action Bar */}
        <div className="p-6 rounded-2xl bg-gray-50 dark:bg-[#0e1628] border border-gray-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold text-gray-950 dark:text-white">Need Custom Dimensions or Bulk Quotation?</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400">Direct technical consultation with our engineering team in Chennai</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="px-4 py-2 rounded-full bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 text-gray-800 dark:text-white text-xs font-mono flex items-center gap-1.5 transition border border-gray-200 dark:border-white/10"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Call: {COMPANY_INFO.phoneDisplay}</span>
            </a>
            <button
              onClick={() => onOpenQuoteModal()}
              className="px-5 py-2 rounded-full bg-[#0e172e] hover:bg-[#162347] text-white text-xs font-bold uppercase tracking-wider transition shadow-sm"
            >
              Request RFQ
            </button>
          </div>
        </div>

      </div>

      {/* Datasheet Modal */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white dark:bg-[#0e162a] border border-gray-200 dark:border-white/20 rounded-2xl shadow-2xl p-6 sm:p-8 text-gray-900 dark:text-white max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 flex items-center justify-center text-gray-700 dark:text-white transition"
            >
              ✕
            </button>

            <span className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
              Technical Datasheet • {activeModalProduct.category}
            </span>
            <h2 className="text-2xl font-bold text-gray-950 dark:text-white mt-1 mb-3">
              {activeModalProduct.name}
            </h2>

            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {activeModalProduct.description}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                  Key Specifications
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(activeModalProduct.specs).map(([key, val]) => (
                    <div key={key} className="bg-gray-50 dark:bg-white/5 p-2.5 rounded-lg border border-gray-200 dark:border-white/5 flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">{key}:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                  Engineered Features
                </h4>
                <div className="space-y-1.5 text-xs text-gray-700 dark:text-gray-300">
                  {activeModalProduct.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 flex justify-end gap-3 border-t border-gray-200 dark:border-white/10">
                <button
                  onClick={() => {
                    const prodName = activeModalProduct.name;
                    setActiveModalProduct(null);
                    onOpenQuoteModal(prodName);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#0e172e] hover:bg-[#162347] text-white text-xs font-semibold uppercase tracking-wider shadow-md flex items-center gap-2 transition"
                >
                  <MessageSquare className="w-4 h-4 text-blue-400" />
                  <span>Contact Supplier for this Item</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
