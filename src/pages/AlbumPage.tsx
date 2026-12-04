import React, { useState } from 'react';
import { COMPANY_ALBUM, COMPANY_INFO } from '../data/companyData';
import { Camera, Video, ArrowUpRight, CheckCircle2, Building, Eye } from 'lucide-react';

interface AlbumPageProps {
  setTab: (tab: string) => void;
  onOpenQuoteModal: (product?: string) => void;
}

export const AlbumPage: React.FC<AlbumPageProps> = ({ setTab, onOpenQuoteModal }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeMediaModal, setActiveMediaModal] = useState<typeof COMPANY_ALBUM[0] | null>(null);

  const categories = [
    'All',
    'Signboard',
    'Infrastructure',
    'Entrance',
    'Manufacturing',
    'Service',
    'Images',
    'Videos',
  ];

  const filteredItems = selectedFilter === 'All'
    ? COMPANY_ALBUM
    : COMPANY_ALBUM.filter((item) => item.category === selectedFilter);

  return (
    <div className="bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-white transition-colors">
      {/* Hero Banner */}
      <section className="relative min-h-[420px] lg:min-h-[480px] flex items-center justify-center overflow-hidden px-4 text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-building.jpg"
            alt="VVK Manufacturing Infrastructure"
            className="w-full h-full object-cover object-center filter brightness-[0.55] contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/70"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.25em] text-blue-400 bg-white/10 px-4 py-1.5 rounded-full border border-white/10">
            Company Album & Facilities Tour
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase">
            Infrastructure & Manufacturing Facilities
          </h1>
          <p className="text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Take a visual tour of our registered signboard, entrance, precision CNC bays, assembly bays, and field service fleet in Madhavaram Milk Colony, Chennai.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setTab('contact')}
              className="px-6 py-2.5 rounded-full bg-white text-gray-950 font-semibold text-xs uppercase tracking-wider hover:bg-gray-100 transition shadow-lg"
            >
              Plan Factory Visit
            </button>
            <button
              onClick={() => onOpenQuoteModal()}
              className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider transition shadow-lg"
            >
              Inquire Capabilities
            </button>
          </div>
        </div>
      </section>

      {/* Main Album Section - Multi-theme Support */}
      <section className="py-20 bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header & Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 dark:border-white/10 pb-8">
            <div className="space-y-2">
              <span className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 tracking-widest uppercase">
                Facility Gallery (Est. 1984)
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white">
                Company Album
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xl">
                Browse our infrastructure, testing benches, certified Signboard, and on-site engineering services.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${
                    selectedFilter === cat
                      ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                      : 'bg-gray-100 dark:bg-[#151f38] text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#1e2c50] border border-gray-200 dark:border-white/10'
                  }`}
                >
                  {cat === 'Images' ? 'Company Images' : cat === 'Videos' ? 'Video Tour' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Album Grid - Adaptive Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-[#121a30] rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-md flex flex-col justify-between hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-500/50 transition duration-300 group"
              >
                <div>
                  <div className="relative h-60 overflow-hidden bg-gray-100 dark:bg-slate-900 cursor-pointer" onClick={() => setActiveMediaModal(item)}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                    
                    <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-mono px-2.5 py-1 rounded-full uppercase font-semibold backdrop-blur-sm shadow-sm flex items-center gap-1">
                      {item.category === 'Videos' ? <Video className="w-3 h-3" /> : <Camera className="w-3 h-3" />}
                      {item.badge}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMediaModal(item);
                      }}
                      className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition backdrop-blur-sm"
                      aria-label="Enlarge media"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-6 space-y-3">
                    <span className="text-[11px] font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider font-semibold">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between border-t border-gray-100 dark:border-white/10 mt-4">
                  <button
                    onClick={() => setActiveMediaModal(item)}
                    className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 flex items-center gap-1 font-semibold"
                  >
                    <span>View In High Res</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onOpenQuoteModal(item.title)}
                    className="px-3.5 py-1.5 rounded-full bg-[#0e172e] hover:bg-[#162347] text-[11px] font-medium text-white transition shadow-sm"
                  >
                    Inquire Facility
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Manufacturing Facility Specifications Strip */}
          <div className="bg-gray-50 dark:bg-[#10172e] rounded-2xl p-8 border border-gray-200 dark:border-white/10 space-y-6 text-gray-900 dark:text-white">
            <div className="flex items-center gap-3">
              <Building className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <div>
                <h3 className="text-xl font-bold text-gray-950 dark:text-white">Facility Operational Highlights</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">Standard operating practices calibrated per ISO & Indian industrial codes</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 text-xs text-gray-700 dark:text-gray-300">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-gray-950 dark:text-white block">Metrology & Calibration</span>
                  <span>All micrometers, verniers, gauges, jigs, and fixtures are calibrated with NABL traceability.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-gray-950 dark:text-white block">Raw Material Traceability</span>
                  <span>Standard practices include 100% heat-number logging from raw ingot to finished shaft.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-gray-950 dark:text-white block">Full Dynamic Testing</span>
                  <span>Trial run-offs, dynamic spin balancing, and cycle yield verification before plant handover.</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Media Zoom Modal */}
      {activeMediaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-white dark:bg-[#0e162a] border border-gray-200 dark:border-white/20 rounded-2xl shadow-2xl overflow-hidden text-gray-900 dark:text-white">
            <button
              onClick={() => setActiveMediaModal(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition"
            >
              ✕
            </button>

            <div className="relative max-h-[60vh] overflow-hidden bg-gray-900 flex items-center justify-center">
              <img
                src={activeMediaModal.image}
                alt={activeMediaModal.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-4 bg-white dark:bg-[#0e162a]">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono uppercase bg-blue-600 px-3 py-1 rounded-full text-white font-semibold">
                  {activeMediaModal.badge}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                  {COMPANY_INFO.address.city}, Tamil Nadu
                </span>
              </div>

              <h3 className="text-2xl font-bold text-gray-950 dark:text-white">{activeMediaModal.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{activeMediaModal.description}</p>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 dark:border-white/10">
                <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                  VVK Industries Private Limited • Plant Facility
                </span>
                <button
                  onClick={() => {
                    const title = activeMediaModal.title;
                    setActiveMediaModal(null);
                    onOpenQuoteModal(title);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#0e172e] hover:bg-[#162347] text-xs font-bold uppercase tracking-wider text-white shadow-md transition"
                >
                  Schedule Facility Inspection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
