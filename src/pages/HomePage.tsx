import React from 'react';
import { 
  ArrowUpRight, 
  ChevronRight, 
  ArrowRight
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface HomePageProps {
  setTab: (tab: string) => void;
  onOpenQuoteModal: (product?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ setTab, onOpenQuoteModal }) => {
  return (
    <div className="bg-white dark:bg-[#000000] text-gray-900 dark:text-white transition-colors">

      {/* =========================================================================
          HERO SECTION (Strictly matching reference screenshot)
          - Large industrial-themed background image
          - Dark overlay ensuring readable text
          - Main heading, supporting description, and white CTA button "Contact Us ->"
          - Bottom Right micro: "Visit Online" indicator
         ========================================================================= */}
      <section className="relative min-h-[calc(100vh-5rem)] flex items-end justify-start overflow-hidden px-4 sm:px-6 lg:px-8 pb-16 pt-20">
        {/* Background Image with Strong Directional Scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-building.jpg"
            alt="VVK Industries Private Limited manufacturing facility in Chennai"
            className="w-full h-full object-cover object-center filter brightness-[0.65] contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="max-w-2xl space-y-5 text-white">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-blue-300 bg-slate-950/60 border border-white/15 px-3.5 py-1 rounded-full backdrop-blur-sm">
              Heritage Since 1984 • Incorporated 2022 • Chennai, India
            </span>

            {/* Main Hero Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-white">
              Powering Industries with Precision.{' '}
              <span>Manufacturing Machines You Can Trust.</span>
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal max-w-xl">
              Delivering world-class Special Purpose Machines, tyre-building machinery, and industrial automation engineered for reliability, efficiency, and long-term performance.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setTab('contact')}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-gray-950 bg-white hover:bg-gray-100 shadow-xl transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <span>Contact Us</span>
                <span className="text-gray-950 group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <button
                onClick={() => setTab('products')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-sm transition-all duration-200 cursor-pointer"
              >
                <span>Explore Products</span>
              </button>
              <button
                onClick={() => onOpenQuoteModal()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 shadow-lg transition-all duration-200 cursor-pointer"
              >
                <span>Request a Quote</span>
              </button>
            </div>

            {/* Compact Industrial Proof Strip */}
            <div className="pt-6 mt-6 border-t border-white/15 grid grid-cols-3 gap-4 max-w-xl">
              {[
                { value: '1984', label: 'Group Heritage' },
                { value: '500+', label: 'Projects Delivered' },
                { value: '250+', label: 'Trusted Partners' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl sm:text-2xl font-bold text-white tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-300">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          B2B PRODUCT DISCOVERY: CORE MACHINERY CATEGORIES
         ========================================================================= */}
      <section className="py-16 bg-slate-50 dark:bg-[#0a0a0a] text-gray-900 dark:text-white border-b border-gray-200/80 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 block">
                Core Capabilities
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950 dark:text-white mt-1">
                What VVK Industries Builds
              </h2>
            </div>
            <button
              onClick={() => setTab('products')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              <span>View Full Product Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Special Purpose Machines (SPMs)',
                industry: 'Automotive & Industrial',
                capability: 'Custom-engineered assembly, testing, and traceability systems.',
                product: 'Special Purpose Machines (SPMs)',
              },
              {
                title: 'Tyre-Building Machinery',
                industry: 'Tyre & Rubber Manufacturing',
                capability: 'Band builders, bead flippers, splicing windups, and ply units.',
                product: 'Tyre Building Machinery',
              },
              {
                title: 'Industrial Automation',
                industry: 'Process & Packaging Plants',
                capability: 'PLC-controlled conveyors, handling lines, and automated cells.',
                product: 'Industrial Automation',
              },
              {
                title: 'CNC & Precision Tooling',
                industry: 'Tier-1 OEMs & Aerospace',
                capability: 'Calibrated gauges, jigs, fixtures, and tight-tolerance components.',
                product: 'CNC & Precision Tooling',
              },
            ].map((cat) => (
              <div
                key={cat.title}
                className="bg-white dark:bg-[#141414] rounded-2xl border border-gray-200/90 dark:border-white/10 p-6 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition"
              >
                <div className="space-y-2.5">
                  <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    {cat.industry}
                  </span>
                  <h3 className="text-lg font-bold text-gray-950 dark:text-white">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {cat.capability}
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => onOpenQuoteModal(cat.product)}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    Request Quote →
                  </button>
                  <button
                    onClick={() => setTab('products')}
                    className="text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          ( 01 ) COMPANY OVERVIEW (Strictly matching reference screenshot)
          - Clean light / white background (adaptive dark support)
          - Left: [ 01 ] Company Overview + pill button "About Us ->"
          - Right: Founded description paragraph
         ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#000000] text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Header Column */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono font-semibold text-gray-400 tracking-widest block">
                [ 01 ]
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white">
                Company Overview
              </h2>

              <div className="pt-4">
                <button
                  onClick={() => setTab('about')}
                  className="group inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#0e172e] hover:bg-[#162347] transition-all duration-200 shadow-md"
                >
                  <span>About Us</span>
                  <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>

            {/* Right Paragraph Column matching reference screenshot */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                Founded with a vision to advance industrial manufacturing, our company specializes in designing and manufacturing high-performance machinery that delivers precision, durability, and operational efficiency. With a strong focus on innovation, quality, and customer satisfaction, we provide reliable engineering solutions tailored to the evolving needs of industries worldwide. Every machine is built to meet the highest standards of performance, helping businesses improve productivity, reduce downtime, and achieve long-term success.
              </p>

              {/* Clean Company Fact Summary */}
              <div className="pt-4 border-t border-gray-100 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400 font-mono space-y-1.5">
                <p>
                  <span className="font-semibold text-gray-900 dark:text-white">Official Name:</span> {COMPANY_INFO.name} • <span className="font-semibold text-gray-900 dark:text-white">Heritage:</span> Group since 1984 (Incorporated 2022, CIN: {COMPANY_INFO.cin})
                </p>
                <p>
                  <span className="font-semibold text-gray-900 dark:text-white">Registered Address:</span> {COMPANY_INFO.address.full}
                </p>
                <p>
                  <span className="font-semibold text-gray-900 dark:text-white">Leadership:</span> {COMPANY_INFO.leadershipSummary}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          ( 02 ) PROJECTS (Strictly matching reference screenshot)
          - Clean light / white background (adaptive dark support)
          - Header: [ 02 ] Projects
          - Main Banner: Full-width dark machine card "Engineering the Future"
          - Two-column bottom cards:
            1) Dark blue brand card "VVK Industries" with metallic logo
            2) Highlight card with industrial yellow piping / facility "Excellence in Industrial Innovation"
         ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#000000] text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div>
            <span className="text-xs font-mono font-semibold text-gray-400 tracking-widest block">
              [ 02 ]
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white mt-1">
              Projects
            </h2>
          </div>

          {/* Big Featured Project Card matching reference */}
          <div className="relative rounded-2xl overflow-hidden group min-h-[360px] sm:min-h-[420px] flex items-end p-8 sm:p-12 shadow-2xl">
            <img
              src="/images/project-hero.jpg"
              alt="Engineering the Future - VVK Industrial Machinery"
              className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.75] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            
            {/* Top badges inside card */}
            <div className="absolute top-6 left-6 flex items-center space-x-2">
              <span className="text-xs font-bold font-mono tracking-widest text-white/90 bg-black/40 px-3.5 py-1 rounded-full border border-white/10 backdrop-blur-sm">
                Logo
              </span>
            </div>

            <div className="absolute top-6 right-6 hidden sm:block">
              <span className="text-xs font-mono text-white/80 bg-black/40 px-3.5 py-1 rounded-full border border-white/10 backdrop-blur-sm">
                500+ Projects • 250+ Trusted Partners
              </span>
            </div>

            {/* Bottom Card Content */}
            <div className="relative z-10 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-white">
              <div className="max-w-xl space-y-2">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Engineering the Future
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 font-light">
                  Precision-built industrial machines trusted for performance, reliability, and long-term productivity.
                </p>
              </div>

              <button
                onClick={() => setTab('projects')}
                className="inline-flex items-center gap-2 text-xs font-mono font-medium text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-full backdrop-blur-sm transition shrink-0"
              >
                <span>View Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Two-Column Sub Cards matching reference screenshot */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* Left Card: Stylized VVK Industries Dark Navy Branding Card */}
            <div className="rounded-2xl p-8 sm:p-10 bg-[#08122d] text-white flex flex-col justify-between min-h-[300px] shadow-xl relative overflow-hidden group">
              <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                <span>VVK Industries</span>
                <span className="text-[10px] text-gray-400 max-w-[200px] text-right">
                  Precision-built industrial machines engineered for reliability
                </span>
              </div>

              {/* Center VVK Emblem matching screenshot typography */}
              <div className="my-8 text-center space-y-2">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="VVK Logo"
                  className="w-20 h-auto mx-auto object-contain drop-shadow-[0_4px_12px_rgba(59,130,246,0.4)]"
                />
                <div className="text-4xl sm:text-5xl font-black tracking-widest text-white font-mono">
                  VVK
                </div>
                <div className="text-xs uppercase font-mono tracking-[0.3em] text-blue-400">
                  Industries
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-gray-400 font-mono">
                <span>Special Purpose Machines</span>
                <button
                  onClick={() => setTab('about')}
                  className="text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                  Learn More <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Card: Facility Highlight card with progress bar + yellow pipes photo */}
            <div className="rounded-2xl overflow-hidden bg-[#10172a] text-white flex flex-col justify-between shadow-xl group border border-gray-200/20 dark:border-white/10">
              <div className="p-4 pb-2 space-y-2 bg-[#0c1222]">
                {/* 3 Progress Bars matching screenshot */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="h-1 bg-white/80 rounded-full"></div>
                  <div className="h-1 bg-white/40 rounded-full"></div>
                  <div className="h-1 bg-white/20 rounded-full"></div>
                </div>
              </div>

              <div className="relative h-44 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/10166802/pexels-photo-10166802.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Industrial Innovation Facility"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] font-mono text-gray-300 border border-white/10">
                  Highlight
                </div>
              </div>

              <div className="p-6 space-y-3 bg-[#0e1628]">
                <h4 className="text-base sm:text-lg font-bold text-white">
                  Excellence in Industrial Innovation
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed font-light">
                  Recognized for delivering innovative manufacturing solutions with uncompromised quality and engineering precision.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setTab('service')}
                    className="text-xs font-mono text-blue-400 hover:text-blue-300 flex items-center gap-1"
                  >
                    Explore Service Portfolio <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          ( 03 ) OUR TRUSTED PARTNERS (Strictly matching reference screenshot)
          - Clean light / white background (adaptive dark support)
          - Header: [ 03 ] Our Trusted Partner's
          - 3x3 Grid of white cards with light borders
         ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#000000] text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div>
            <span className="text-xs font-mono font-semibold text-gray-400 tracking-widest block">
              [ 03 ]
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white mt-1">
              Our Trusted Partners
            </h2>
          </div>

          {/* Partner cards: MRF, CEAT, Apollo Tyres, Oronite, JK Tyres, Gulf Oil, Enzolt Energy, Valvoline, Prasol Chemicals, Excel Industries */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { name: 'MRF', logo: '/images/mrf-madras-rubber-factory-logo.webp', url: 'https://www.mrftyres.com/' },
              { name: 'CEAT', logo: '/images/partners/ceat.svg', url: 'https://www.ceat.com/' },
              { name: 'Apollo Tyres', logo: '/images/apollo-logo-enhanced.webp', url: 'https://www.apollotyres.com/en-in/' },
              { name: 'Chevron Oronite', logo: '/images/chevron-oronite-logo-enhanced.webp', url: 'https://www.oronite.com/' },
              { name: 'JK Tyres', logo: '/images/jk-tyre-logo-enhanced.webp', url: 'https://www.jktyre.com/' },
              { name: 'Gulf Oil', logo: '/images/gulf-logo-enhanced.webp', url: 'https://india.gulfoilltd.com/' },
              { name: 'Enzolt Energy', logo: '/images/enzolt-energy-logo-enhanced.webp', url: 'https://www.enzolt.com/' },
              { name: 'Valvoline', logo: '/images/valvoline-logo-enhanced.webp', url: 'https://www.valvolineglobal.com/en-in/vlsipl/' },
              { name: 'Prasol Chemicals', logo: '/images/prasol-logo-enhanced.webp', url: 'https://www.prasolchem.com/' },
              { name: 'Excel Industries', logo: '/images/excel-logo-enhanced.webp', url: 'https://www.excelind.co.in/' },
            ].map((partner) => (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${partner.name} website`}
                className="bg-white dark:bg-[#141414] rounded-2xl border border-gray-200/80 dark:border-white/10 p-6 sm:p-8 flex items-center justify-center min-h-[140px] shadow-sm hover:shadow-md transition duration-200 group"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          ( 04 ) OUR SERVICE (Strictly matching reference screenshot)
          - Clean light / white background (adaptive dark support)
          - Left: [ 04 ] Our Service + description + dark pill button "Contact Us ->"
          - Right: 3-image collage (1 tall left, 2 stacked right)
         ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#000000] text-gray-900 dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-semibold text-gray-400 tracking-widest block">
                [ 04 ]
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white">
                Our Service
              </h2>

              <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                We provide end-to-end industrial machinery solutions, from custom machine design and precision manufacturing to installation, maintenance, and after-sales support. With a focus on quality, reliability, and innovation, our expert team delivers tailored solutions that help businesses improve productivity, maximize efficiency, and achieve long-term operational success.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setTab('contact')}
                  className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#0e172e] hover:bg-[#162347] transition-all duration-200 shadow-md"
                >
                  <span>Contact Us</span>
                  <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>

            {/* Right Column: 3-Image Collage strictly matching screenshot layout */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              
              {/* Big left vertical image (tall, spanning 2 rows) */}
              <div className="row-span-2 rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-lg relative min-h-[380px]">
                <img
                  src="https://images.pexels.com/photos/9242211/pexels-photo-9242211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="VVK Precision Tooling Technician"
                  className="w-full h-full object-cover object-center filter contrast-110"
                />
              </div>

              {/* Top right image */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-md relative h-[180px]">
                <img
                  src="https://images.pexels.com/photos/32845679/pexels-photo-32845679.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Industrial Workshop Assembly"
                  className="w-full h-full object-cover object-center filter contrast-110"
                />
              </div>

              {/* Bottom right image */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-md relative h-[180px]">
                <img
                  src="https://images.pexels.com/photos/9242202/pexels-photo-9242202.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="CNC Precision Workshop"
                  className="w-full h-full object-cover object-center filter contrast-110"
                />
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
