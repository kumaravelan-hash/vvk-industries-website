import React, { useState } from 'react';
import { 
  Check, 
  Plus, 
  Minus,
  Cog, 
  Cpu, 
  Layers, 
  Wrench, 
  ShieldCheck, 
  Headphones, 
  ArrowRight
} from 'lucide-react';
import { SERVICES_LIST, FAQS_LIST, COMPANY_INFO } from '../data/companyData';

interface ServicePageProps {
  setTab: (tab: string) => void;
  onOpenQuoteModal: (product?: string) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({ setTab, onOpenQuoteModal }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cog': return <Cog className="w-5 h-5 text-gray-800 group-hover:text-white transition" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-gray-800 group-hover:text-white transition" />;
      case 'Layers': return <Layers className="w-5 h-5 text-gray-800 group-hover:text-white transition" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-gray-800 group-hover:text-white transition" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-gray-800 group-hover:text-white transition" />;
      case 'Headphones': return <Headphones className="w-5 h-5 text-gray-800 group-hover:text-white transition" />;
      default: return <Cog className="w-5 h-5 text-gray-800 group-hover:text-white transition" />;
    }
  };

  return (
    <div className="bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-white transition-colors">
      
      {/* =========================================================================
          HERO BANNER (Strictly matching Screenshot 3 layout)
          - White truck with "VVK INDUSTRIES" parked in front of high-tech plant
          - Headline: "Industrial Solutions Built for Performance"
          - Subtext: "From precision manufacturing to expert maintenance, we deliver end-to-end machinery solutions that improve productivity, efficiency, and long-term business growth."
         ========================================================================= */}
      <section className="relative min-h-[500px] lg:min-h-[580px] flex items-start justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-24 pb-16 bg-[#0a1020] text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/service-truck.jpg"
            alt="VVK Industries Commercial Logistics Truck"
            className="w-full h-full object-cover object-center filter brightness-[0.75] contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1020]/90 via-[#0a1020]/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto w-full text-center space-y-4 pt-4">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Industrial Solutions Built for Performance
          </h1>
          <p className="text-base sm:text-lg text-gray-200 font-light max-w-2xl mx-auto leading-relaxed">
            From precision manufacturing to expert maintenance, we deliver end-to-end machinery solutions that improve productivity, efficiency, and long-term business growth.
          </p>
        </div>
      </section>

      {/* =========================================================================
          OUR SERVICE - 6 NUMBERED WHITE CARDS (Strictly matching Screenshot 3 layout)
          - Header: "— Our Service —"
          - Title: "Complete Industrial Solutions for Every Business"
          - Paragraph: "We provide comprehensive manufacturing and engineering services tailored to meet the unique requirements of modern industries. Every solution is designed for reliability, efficiency, and long-term performance."
          - Two Buttons: "Contact Us ->" + "About Us"
         ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#0b0f19] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2">
              <span className="w-8 h-[1px] bg-gray-300 dark:bg-white/20"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Our Service
              </span>
              <span className="w-8 h-[1px] bg-gray-300 dark:bg-white/20"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white">
              Complete Industrial Solutions for Every Business
            </h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-light">
              We provide comprehensive manufacturing and engineering services tailored to meet the unique requirements of modern industries. Every solution is designed for reliability, efficiency, and long-term performance.
            </p>

            {/* Two Action Buttons matching screenshot */}
            <div className="pt-2 flex items-center justify-center gap-4">
              <button
                onClick={() => setTab('contact')}
                className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#0e172e] hover:bg-[#162347] shadow-md transition"
              >
                <span>Contact Us</span>
                <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button
                onClick={() => setTab('about')}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-gray-900 hover:bg-gray-800 shadow-md transition"
              >
                <span>About Us</span>
              </button>
            </div>
          </div>

          {/* 6 Clean White Numbered Cards matching Screenshot 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_LIST.map((srv) => (
              <div
                key={srv.number}
                className="bg-white dark:bg-[#121a30] rounded-2xl p-8 border border-gray-100 dark:border-white/10 shadow-xl shadow-gray-200/50 dark:shadow-none flex flex-col justify-between space-y-6 hover:-translate-y-1 hover:border-blue-300 dark:hover:border-blue-500/50 transition duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black font-mono text-gray-300 dark:text-gray-600 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                      {srv.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center group-hover:bg-[#0a1226] transition duration-300">
                      {getServiceIcon(srv.iconName)}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-950 dark:text-white mt-6 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                    {srv.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">
                    {srv.shortDesc}
                  </p>

                  {/* Bullet features */}
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/10 space-y-1.5">
                    {srv.features.slice(0, 2).map((feat, fi) => (
                      <div key={fi} className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onOpenQuoteModal(srv.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition"
                >
                  <span>Request Engineering Scope</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          WHY CHOOSE OUR SERVICES - ORBITAL / CIRCULAR INFOGRAPHIC
         ========================================================================= */}
      <section className="py-20 bg-gray-50 dark:bg-[#0e1424] border-t border-b border-gray-200 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2">
              <span className="w-8 h-[1px] bg-gray-300 dark:bg-white/20"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Why Choose Our Services
              </span>
              <span className="w-8 h-[1px] bg-gray-300 dark:bg-white/20"></span>
            </div>
          </div>

          {/* Diagram Layout strictly matching screenshot */}
          <div className="relative max-w-2xl mx-auto py-16 flex items-center justify-center min-h-[420px]">
            
            {/* Center Core Circle */}
            <div className="w-40 h-40 rounded-full bg-[#0a1226] text-white flex flex-col items-center justify-center shadow-2xl z-20 border-4 border-white dark:border-gray-700 p-3">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="VVK Logo"
                className="w-16 h-auto object-contain"
              />
              <span className="text-[11px] font-bold font-sans tracking-widest text-white mt-1">LOGO</span>
            </div>

            {/* 4 Surrounding Circles */}
            <div className="absolute top-2 left-2 sm:left-10 w-44 h-44 rounded-full bg-white dark:bg-[#121a30] border border-gray-200 dark:border-white/10 shadow-xl flex flex-col items-center justify-center p-4 text-center z-10 hover:border-blue-400 transition">
              <span className="text-xs sm:text-sm font-bold text-gray-950 dark:text-white">Certified Engineers</span>
              <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">30+ Years Precision Tooling Experience</span>
            </div>

            <div className="absolute top-2 right-2 sm:right-10 w-44 h-44 rounded-full bg-white dark:bg-[#121a30] border border-gray-200 dark:border-white/10 shadow-xl flex flex-col items-center justify-center p-4 text-center z-10 hover:border-blue-400 transition">
              <span className="text-xs sm:text-sm font-bold text-gray-950 dark:text-white">Premium Quality</span>
              <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">100% Calibrated ISO & Traceable QA</span>
            </div>

            <div className="absolute bottom-2 left-2 sm:left-10 w-44 h-44 rounded-full bg-white dark:bg-[#121a30] border border-gray-200 dark:border-white/10 shadow-xl flex flex-col items-center justify-center p-4 text-center z-10 hover:border-blue-400 transition">
              <span className="text-xs sm:text-sm font-bold text-gray-950 dark:text-white">Customized Solutions</span>
              <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">Tailored SPM Workflows & CAD Design</span>
            </div>

            <div className="absolute bottom-2 right-2 sm:right-10 w-44 h-44 rounded-full bg-white dark:bg-[#121a30] border border-gray-200 dark:border-white/10 shadow-xl flex flex-col items-center justify-center p-4 text-center z-10 hover:border-blue-400 transition">
              <span className="text-xs sm:text-sm font-bold text-gray-950 dark:text-white">Fast Support</span>
              <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">90% Verified Call Response Rate</span>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          OUR SERVICE PROCESS & SHOP-FLOOR IMAGE
         ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#0b0f19] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2">
              <span className="w-8 h-[1px] bg-gray-300 dark:bg-white/20"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Our Service Process
              </span>
              <span className="w-8 h-[1px] bg-gray-300 dark:bg-white/20"></span>
            </div>

            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-light">
              Our service process is designed to deliver reliable results from start to finish. We begin by understanding your requirements, followed by careful planning, precision manufacturing, professional installation, and dedicated after-sales support. Every step is focused on ensuring quality, efficiency, and long-term performance for your business.
            </p>

            <div className="pt-2 flex items-center justify-center gap-4">
              <button
                onClick={() => setTab('contact')}
                className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#0e172e] hover:bg-[#162347] shadow-md transition"
              >
                <span>Contact Us</span>
                <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button
                onClick={() => onOpenQuoteModal()}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-gray-900 hover:bg-gray-800 shadow-md transition"
              >
                <span>View More</span>
              </button>
            </div>
          </div>

          {/* Large CNC machine shopfloor photo */}
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-white/10 relative max-h-[520px]">
            <img
              src="https://images.pexels.com/photos/32845679/pexels-photo-32845679.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="VVK Industries Factory Floor CNC Machining Center"
              className="w-full h-full object-cover object-center"
            />
          </div>

        </div>
      </section>

      {/* =========================================================================
          FREQUENTLY ASKED QUESTIONS
         ========================================================================= */}
      <section className="py-20 bg-gray-50 dark:bg-[#0e1424] border-t border-gray-200 dark:border-white/10 transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2">
              <span className="w-8 h-[1px] bg-gray-300 dark:bg-white/20"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Frequently Asked Questions
              </span>
              <span className="w-8 h-[1px] bg-gray-300 dark:bg-white/20"></span>
            </div>
          </div>

          <div className="space-y-4">
            {FAQS_LIST.slice(0, 4).map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-[#121a30] rounded-xl border border-gray-200 dark:border-white/10 shadow-sm overflow-hidden transition"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition"
                  >
                    <span className="text-sm sm:text-base font-semibold">{faq.q}</span>
                    <span className="shrink-0 text-gray-500 dark:text-gray-400">
                      {isOpen ? <Minus className="w-5 h-5 text-gray-700 dark:text-gray-300" /> : <Plus className="w-5 h-5 text-gray-700 dark:text-gray-300" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-white/10 pt-4 animate-fadeIn">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
};
