import React, { useState } from 'react';
import { 
  Building2, 
  Award, 
  ArrowUpRight, 
  ShieldCheck,
  Cpu,
  Users,
  Target,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Phone
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface AboutPageProps {
  setTab: (tab: string) => void;
  onOpenQuoteModal: (product?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setTab, onOpenQuoteModal }) => {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const capabilities = [
    {
      title: "Automation & Industrial Machinery",
      image: "https://images.pexels.com/photos/9242211/pexels-photo-9242211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      desc: "Special Purpose Machines (SPMs), automotive tyre building machinery, testing and traceability equipment, gauges, jigs, and fixtures.",
    },
    {
      title: "Energy Solutions (LiFePO4 & Enzolt)",
      image: "https://images.pexels.com/photos/18471453/pexels-photo-18471453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      desc: "Manufactures and supplies lithium-ion and inverter batteries (including LiFePO4 and the Enzolt series).",
    },
    {
      title: "Packaging & Processing Equipment",
      image: "https://images.pexels.com/photos/13095187/pexels-photo-13095187.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      desc: "Produces automatic bottle labelling machines, industrial scissor lifts, and band building equipment.",
    },
    {
      title: "Safety Chuck Systems",
      image: "https://images.pexels.com/photos/8956445/pexels-photo-8956445.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      desc: "High-torque sliding and foot-mounted chucks with instant automated locking.",
    },
  ];

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev === 0 ? capabilities.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCarouselIndex((prev) => (prev === capabilities.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-white transition-colors">
      
      {/* =========================================================================
          HERO BANNER (Strictly matching Screenshot 2 layout)
          - Dark architectural building header with warm timber slats / bronze panels
          - Text: "ABOUT US"
          - Subtext: "Engineering Excellence That Drives Industrial Progress"
         ========================================================================= */}
      <section className="relative min-h-[420px] lg:min-h-[480px] flex items-center justify-center overflow-hidden px-4 text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/about-building.jpg"
            alt="VVK Industries Architecture"
            className="w-full h-full object-cover object-center filter brightness-[0.65] contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/70"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white uppercase">
            About Us
          </h1>
          <p className="text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Engineering Excellence That Drives Industrial Progress
          </p>
        </div>
      </section>

      {/* =========================================================================
          OUR MISSION (Strictly matching Screenshot 2 layout)
          - 3 White/Clean cards with numbered badge pills (1, 2, 3)
          - Card 1: Quality First
          - Card 2: Drive Innovation
          - Card 3: Customer Success
         ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white">
              Our Mission
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xl mx-auto font-light">
              Built on 40 years of precision craftsmanship and relentless commitment to operational perfection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Quality First */}
            <div className="bg-white dark:bg-[#121b30] rounded-2xl p-8 border border-gray-100 dark:border-white/10 shadow-xl shadow-gray-200/60 dark:shadow-none flex flex-col items-center text-center space-y-5 hover:-translate-y-1 transition duration-300">
              <div className="w-10 h-10 rounded-full bg-[#0a1226] text-white flex items-center justify-center font-bold text-sm shadow-md">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-950 dark:text-white">
                Quality First
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                We believe that precision is non-negotiable. Every machine and component we produce meets rigorous international standards, ensuring unmatched reliability and micro-tolerance consistency.
              </p>
            </div>

            {/* Card 2: Drive Innovation */}
            <div className="bg-white dark:bg-[#121b30] rounded-2xl p-8 border border-gray-100 dark:border-white/10 shadow-xl shadow-gray-200/60 dark:shadow-none flex flex-col items-center text-center space-y-5 hover:-translate-y-1 transition duration-300">
              <div className="w-10 h-10 rounded-full bg-[#0a1226] text-white flex items-center justify-center font-bold text-sm shadow-md">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-950 dark:text-white">
                Drive Innovation
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                We continuously innovate through advanced CAD/FEA engineering and precision manufacturing workflows to create machine solutions that solve real factory floor challenges.
              </p>
            </div>

            {/* Card 3: Customer Success */}
            <div className="bg-white dark:bg-[#121b30] rounded-2xl p-8 border border-gray-100 dark:border-white/10 shadow-xl shadow-gray-200/60 dark:shadow-none flex flex-col items-center text-center space-y-5 hover:-translate-y-1 transition duration-300">
              <div className="w-10 h-10 rounded-full bg-[#0a1226] text-white flex items-center justify-center font-bold text-sm shadow-md">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-950 dark:text-white">
                Customer Success
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                We partner with our clients through long-term technical support, on-site commissioning, quick spare supply, and responsive preventive maintenance programs.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          WHAT WE DO (Strictly matching Screenshot 2 layout)
          - Left: What We Do + paragraph + pill button "Contact Us ->"
          - Right: Horizontal image gallery with navigation arrows < and >
         ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-white border-t border-gray-100 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white">
                What We Do
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                We specialize in the design, manufacturing, installation, and maintenance of industrial machinery tailored to the unique requirements of our clients. Our comprehensive solutions are developed to enhance manufacturing processes while maintaining the highest standards of quality, safety, and efficiency.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setTab('contact')}
                  className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#0e172e] hover:bg-[#162347] shadow-lg transition-all duration-200"
                >
                  <span>Contact Us</span>
                  <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>

            {/* Right Horizontal Image Cards matching screenshot */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[0, 1, 2].map((offset) => {
                  const cap = capabilities[(carouselIndex + offset) % capabilities.length];
                  return (
                    <div key={cap.title} className="rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-white/10 group relative">
                      <div className="h-56 overflow-hidden">
                        <img
                          src={cap.image}
                          alt={cap.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                        <div className="absolute bottom-3 left-3 right-3 text-[11px] font-semibold text-white">
                          {cap.title}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Slider Arrows matching screenshot bottom right */}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={handlePrev}
                  className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/10 hover:bg-gray-300 dark:hover:bg-white/20 text-gray-700 dark:text-white flex items-center justify-center transition"
                  aria-label="Previous capability"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-8 h-8 rounded-full bg-[#0a1226] hover:bg-[#162347] text-white flex items-center justify-center transition"
                  aria-label="Next capability"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY CHOOSE US (Strictly matching Screenshot 2 layout)
          - Left: Architectural worm's-eye view of tall skyscrapers / factory buildings
          - Right: 4 Feature items with dark round icons
         ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-white border-t border-gray-100 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Skyscraper / Architectural Photo matching screenshot */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-white/10 relative max-h-[460px]">
                <img
                  src="https://images.pexels.com/photos/416435/pexels-photo-416435.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Industrial Architecture"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-950/10"></div>
              </div>
            </div>

            {/* Right Features List */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white">
                Why Choose Us
              </h2>

              <div className="space-y-6">
                
                {/* Item 1 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#0a1226] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Target className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-950 dark:text-white">
                      Precision Engineering
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
                      Every machine is designed with exceptional attention to detail for maximum reliability and performance.
                    </p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#0a1226] text-white flex items-center justify-center shrink-0 shadow-md">
                    <ShieldCheck className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-950 dark:text-white">
                      Superior Quality
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
                      We use premium materials and strict quality control processes to ensure lasting durability.
                    </p>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#0a1226] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Cpu className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-950 dark:text-white">
                      Innovative Technology
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
                      Our engineering team continuously develops advanced manufacturing solutions to meet industry demands.
                    </p>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#0a1226] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Users className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-950 dark:text-white">
                      Customer-Centric Approach
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
                      We work closely with every client to deliver customized solutions backed by dedicated technical support.
                    </p>
                  </div>
                </div>

              </div>

              <div className="pt-2">
                <button
                  onClick={() => setTab('contact')}
                  className="group inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#0e172e] hover:bg-[#162347] shadow-md transition-all duration-200"
                >
                  <span>Contact Us</span>
                  <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          KEY NUMBERS / METRICS (Strictly matching Screenshot 2 layout)
         ========================================================================= */}
      <section className="py-20 bg-gray-50 dark:bg-[#0e1424] border-t border-gray-200 dark:border-white/10 text-gray-900 dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            
            <div className="bg-white dark:bg-[#121b30] rounded-2xl p-8 border border-gray-100 dark:border-white/10 shadow-md text-center space-y-2 hover:shadow-lg transition">
              <div className="text-3xl sm:text-5xl font-black text-gray-950 dark:text-white font-mono">
                15+
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
                Years of Industry Experience
              </div>
            </div>

            <div className="bg-white dark:bg-[#121b30] rounded-2xl p-8 border border-gray-100 dark:border-white/10 shadow-md text-center space-y-2 hover:shadow-lg transition">
              <div className="text-3xl sm:text-5xl font-black text-gray-950 dark:text-white font-mono">
                500+
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
                Machines Delivered
              </div>
            </div>

            <div className="bg-white dark:bg-[#121b30] rounded-2xl p-8 border border-gray-100 dark:border-white/10 shadow-md text-center space-y-2 hover:shadow-lg transition">
              <div className="text-3xl sm:text-5xl font-black text-gray-950 dark:text-white font-mono">
                250+
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
                Satisfied Clients
              </div>
            </div>

            <div className="bg-white dark:bg-[#121b30] rounded-2xl p-8 border border-gray-100 dark:border-white/10 shadow-md text-center space-y-2 hover:shadow-lg transition">
              <div className="text-3xl sm:text-5xl font-black text-gray-950 dark:text-white font-mono">
                30+
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
                Skilled Engineers
              </div>
            </div>

            <div className="bg-white dark:bg-[#121b30] rounded-2xl p-8 border border-gray-100 dark:border-white/10 shadow-md text-center space-y-2 hover:shadow-lg transition">
              <div className="text-3xl sm:text-5xl font-black text-gray-950 dark:text-white font-mono">
                20+
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
                Industry Sectors Served
              </div>
            </div>

            <div className="bg-white dark:bg-[#121b30] rounded-2xl p-8 border border-gray-100 dark:border-white/10 shadow-md text-center space-y-2 hover:shadow-lg transition">
              <div className="text-3xl sm:text-5xl font-black text-gray-950 dark:text-white font-mono">
                99%
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
                Customer Satisfaction
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          DETAILED STATUTORY PROFILE & FACTSHEET (Clean Light Corporate Theme)
         ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-white border-t border-gray-200 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 tracking-widest uppercase">
                Company Overview & Profile
              </span>
              <h2 className="text-3xl font-extrabold text-gray-950 dark:text-white mt-1">
                Official Corporate Information
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                VVK Industries Private Limited • Based in Chennai, Tamil Nadu
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-800 dark:text-white text-xs font-mono transition border border-gray-200 dark:border-white/10"
              >
                <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <button
                onClick={() => onOpenQuoteModal()}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0e172e] hover:bg-[#162347] text-xs font-bold uppercase tracking-wider text-white transition shadow-md"
              >
                <span>Contact Supplier</span>
                <ArrowUpRight className="w-4 h-4 text-blue-400" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Box 1: Company Overview */}
            <div className="bg-gray-50 dark:bg-[#121b30] p-6 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 text-sm font-semibold">
                <Building2 className="w-4 h-4" />
                <span>Company Overview</span>
              </div>
              <ul className="text-xs space-y-2.5 text-gray-700 dark:text-gray-300">
                <li className="flex justify-between py-1 border-b border-gray-200 dark:border-white/10">
                  <span className="text-gray-500 dark:text-gray-400">Official Name:</span>
                  <span className="font-semibold text-gray-950 dark:text-white">{COMPANY_INFO.name}</span>
                </li>
                <li className="flex justify-between py-1 border-b border-gray-200 dark:border-white/10">
                  <span className="text-gray-500 dark:text-gray-400">Website:</span>
                  <a href={COMPANY_INFO.websiteUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
                    <span>{COMPANY_INFO.website}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li className="flex justify-between py-1 border-b border-gray-200 dark:border-white/10">
                  <span className="text-gray-500 dark:text-gray-400">Established:</span>
                  <span className="font-semibold text-gray-950 dark:text-white">Since 1984</span>
                </li>
                <li className="flex justify-between py-1 border-b border-gray-200 dark:border-white/10">
                  <span className="text-gray-500 dark:text-gray-400">CIN:</span>
                  <span className="font-mono text-gray-950 dark:text-white text-[11px]">{COMPANY_INFO.cin}</span>
                </li>
                <li className="flex justify-between py-1">
                  <span className="text-gray-500 dark:text-gray-400">Contact Number:</span>
                  <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">{COMPANY_INFO.phoneDisplay}</span>
                </li>
              </ul>
            </div>

            {/* Box 2: Key Leadership & Address */}
            <div className="bg-gray-50 dark:bg-[#121b30] p-6 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-sm font-semibold">
                <Users className="w-4 h-4" />
                <span>Key Leadership</span>
              </div>
              <ul className="text-xs space-y-2 text-gray-700 dark:text-gray-300">
                {COMPANY_INFO.leadership.map((l, i) => (
                  <li key={i} className="flex justify-between py-1 border-b border-gray-200 dark:border-white/10">
                    <span className="font-semibold text-gray-950 dark:text-white">{l.name}</span>
                    <span className="text-gray-500 dark:text-gray-400 text-[11px]">{l.role}</span>
                  </li>
                ))}
                <li className="pt-2 text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed font-sans">
                  <span className="font-bold text-gray-950 dark:text-white block mb-0.5">Registered Address:</span>
                  {COMPANY_INFO.address.full}
                </li>
              </ul>
            </div>

            {/* Box 3: Products & Services & Major Clientele */}
            <div className="bg-gray-50 dark:bg-[#121b30] p-6 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 text-sm font-semibold">
                <Award className="w-4 h-4" />
                <span>Products & Major Clientele</span>
              </div>
              <div className="space-y-2 text-xs text-gray-700 dark:text-gray-300">
                <div className="pb-1 border-b border-gray-200 dark:border-white/10">
                  <span className="font-bold text-gray-950 dark:text-white block">Automation & Industrial Machinery:</span>
                  <span className="text-gray-600 dark:text-gray-400 text-[11px]">Special Purpose Machines (SPMs), automotive tyre building machinery, testing and traceability equipment, gauges, jigs, and fixtures.</span>
                </div>
                <div className="pb-1 border-b border-gray-200 dark:border-white/10">
                  <span className="font-bold text-gray-950 dark:text-white block">Energy Solutions:</span>
                  <span className="text-gray-600 dark:text-gray-400 text-[11px]">Lithium-ion and inverter batteries (including LiFePO4 and the Enzolt series).</span>
                </div>
                <div className="pb-1 border-b border-gray-200 dark:border-white/10">
                  <span className="font-bold text-gray-950 dark:text-white block">Packaging & Processing:</span>
                  <span className="text-gray-600 dark:text-gray-400 text-[11px]">Bottle labelling machines, scissor lifts, and band building equipment.</span>
                </div>
                <div className="pt-1">
                  <span className="font-bold text-blue-700 dark:text-blue-400 block">Major Clientele:</span>
                  <span className="font-semibold text-gray-950 dark:text-white">Serves industrial clients such as MRF, Apollo, and Oronite.</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
