import React from 'react';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { useTheme } from '../context/ThemeContext';

interface FooterProps {
  setTab: (tab: string) => void;
  onOpenQuoteModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setTab, onOpenQuoteModal: _onOpenQuoteModal }) => {
  const { isDark } = useTheme();

  const handleNav = (tab: string) => {
    setTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const gmapUrl = COMPANY_INFO.gmapUrl;

  return (
    <footer
      className={`border-t pt-16 pb-12 transition-colors duration-200 ${
        isDark
          ? 'bg-[#060b1c] text-gray-300 border-white/10'
          : 'bg-slate-50 text-gray-700 border-gray-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b ${
            isDark ? 'border-white/10' : 'border-gray-200'
          }`}
        >
          
          {/* =========================================================================
              Col 1: Left Section (Logo, Description, Location Map)
             ========================================================================= */}
          <div className="lg:col-span-5 space-y-5">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="VVK Industries Logo"
                className="h-10 sm:h-11 w-auto object-contain drop-shadow-[0_4px_12px_rgba(37,99,235,0.25)]"
              />
              <span
                className={`text-xl sm:text-2xl font-black tracking-widest uppercase font-sans ${
                  isDark ? 'text-white' : 'text-gray-950'
                }`}
              >
                VVK <span className={`font-light ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>INDUSTRIES</span>
              </span>
            </div>

            {/* Short Company Description */}
            <p className={`text-xs sm:text-sm leading-relaxed max-w-md ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Delivering world-class industrial machinery engineered for reliability, efficiency, and long-term performance. Specialized in Special Purpose Machines (SPMs), tyre building machinery, and industrial energy solutions.
            </p>

            {/* Location Map Preview Card */}
            <div
              className={`rounded-xl p-3 border overflow-hidden shadow-sm transition max-w-md ${
                isDark
                  ? 'bg-[#0b1226] border-white/10 hover:border-blue-500/40'
                  : 'bg-white border-gray-200 hover:border-blue-400 shadow-sm'
              }`}
            >
              <div className="relative h-28 rounded-lg overflow-hidden bg-slate-900">
                <iframe
                  title="VVK Industries Factory Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.225708828956!2d80.2291!3d13.1495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52652a2335f6a9%3A0x7d6a524e931d6837!2sMadhavaram%20Milk%20Colony%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0 filter grayscale contrast-125 opacity-80 group-hover:opacity-100 group-hover:filter-none transition-all duration-300"
                  loading="lazy"
                ></iframe>
                <div
                  className={`absolute bottom-2 left-2 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] border flex items-center gap-1.5 pointer-events-none font-mono ${
                    isDark
                      ? 'bg-[#060b1c]/90 text-gray-200 border-white/10'
                      : 'bg-white/95 text-gray-900 border-gray-200 shadow-xs'
                  }`}
                >
                  <MapPin className="w-3 h-3 text-red-500 shrink-0" />
                  <span>Chennai Facility</span>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className={`truncate pr-2 font-mono ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Madhavaram Milk Colony, Chennai
                </span>
                <a
                  href={gmapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-semibold text-[11px] flex items-center gap-0.5 shrink-0 transition ${
                    isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'
                  }`}
                >
                  View Map <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* =========================================================================
              Col 2: Navigation Section
             ========================================================================= */}
          <div className="lg:col-span-3 space-y-4">
            <h4
              className={`text-xs font-bold uppercase tracking-widest font-mono ${
                isDark ? 'text-gray-400' : 'text-gray-900'
              }`}
            >
              Navigation
            </h4>
            <ul className="space-y-4 text-sm font-bold">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className={`text-sm font-bold transition-all duration-200 inline-flex items-center gap-1 cursor-pointer ${
                    isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-700 hover:text-blue-900 font-extrabold'
                  }`}
                >
                  <span>Home</span>
                  <span className="text-xs opacity-70">→</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className={`text-sm font-bold transition-all duration-200 inline-flex items-center gap-1 cursor-pointer ${
                    isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-700 hover:text-blue-900 font-extrabold'
                  }`}
                >
                  <span>About</span>
                  <span className="text-xs opacity-70">→</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('service')}
                  className={`text-sm font-bold transition-all duration-200 inline-flex items-center gap-1 cursor-pointer ${
                    isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-700 hover:text-blue-900 font-extrabold'
                  }`}
                >
                  <span>Service</span>
                  <span className="text-xs opacity-70">→</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('projects')}
                  className={`text-sm font-bold transition-all duration-200 inline-flex items-center gap-1 cursor-pointer ${
                    isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-700 hover:text-blue-900 font-extrabold'
                  }`}
                >
                  <span>Projects</span>
                  <span className="text-xs opacity-70">→</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products')}
                  className={`text-sm font-bold transition-all duration-200 inline-flex items-center gap-1 cursor-pointer ${
                    isDark
                      ? 'text-blue-400 hover:text-blue-300 drop-shadow-[0_0_8px_rgba(96,165,250,0.3)]'
                      : 'text-blue-700 hover:text-blue-900 font-extrabold'
                  }`}
                >
                  <span>Our Products</span>
                  <span className="text-xs">→</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('album')}
                  className={`text-sm font-bold transition-all duration-200 inline-flex items-center gap-1 cursor-pointer ${
                    isDark
                      ? 'text-blue-400 hover:text-blue-300 drop-shadow-[0_0_8px_rgba(96,165,250,0.3)]'
                      : 'text-blue-700 hover:text-blue-900 font-extrabold'
                  }`}
                >
                  <span>Our Albums</span>
                  <span className="text-xs">→</span>
                </button>
              </li>
            </ul>
          </div>

          {/* =========================================================================
              Col 3: Contact Section
             ========================================================================= */}
          <div className="lg:col-span-4 space-y-4">
            <h4
              className={`text-xs font-bold uppercase tracking-widest font-mono ${
                isDark ? 'text-gray-400' : 'text-gray-900'
              }`}
            >
              Contact
            </h4>

            {/* Phone Capsule */}
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className={`flex items-center gap-3 p-2.5 rounded-xl border transition group ${
                isDark
                  ? 'bg-[#0b1226] border-white/10 hover:border-blue-500/50 hover:bg-[#101a35]'
                  : 'bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50/40 shadow-xs'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition ${
                  isDark ? 'bg-white text-gray-950' : 'bg-blue-600 text-white'
                }`}
              >
                <Phone className="w-4 h-4 fill-current" />
              </div>
              <span
                className={`text-sm font-semibold tracking-wide font-mono transition ${
                  isDark
                    ? 'text-white group-hover:text-blue-300'
                    : 'text-gray-950 group-hover:text-blue-600'
                }`}
              >
                {COMPANY_INFO.phoneDisplay}
              </span>
            </a>

            {/* Email Capsule */}
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className={`flex items-center gap-3 p-2.5 rounded-xl border transition group ${
                isDark
                  ? 'bg-[#0b1226] border-white/10 hover:border-blue-500/50 hover:bg-[#101a35]'
                  : 'bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50/40 shadow-xs'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition ${
                  isDark ? 'bg-white text-gray-950' : 'bg-[#0e172e] text-white'
                }`}
              >
                <Mail className="w-4 h-4" />
              </div>
              <span
                className={`text-sm font-medium truncate max-w-[220px] transition ${
                  isDark
                    ? 'text-white group-hover:text-blue-300'
                    : 'text-gray-950 group-hover:text-blue-600'
                }`}
              >
                {COMPANY_INFO.email}
              </span>
            </a>

            {/* Address Block */}
            <div
              className={`pt-2 text-xs leading-relaxed font-sans ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              <h5
                className={`font-bold text-sm mb-1.5 font-sans ${
                  isDark ? 'text-white' : 'text-gray-950'
                }`}
              >
                Address
              </h5>
              <p className={isDark ? 'text-gray-400 leading-relaxed' : 'text-gray-600 leading-relaxed'}>
                {COMPANY_INFO.address.line1},<br />
                {COMPANY_INFO.address.line2},<br />
                {COMPANY_INFO.address.city}, Greater Chennai,<br />
                {COMPANY_INFO.address.state} – {COMPANY_INFO.address.pincode}
              </p>
            </div>

          </div>

        </div>

        {/* Bottom Bar: Copyright notice removed as requested */}
        <div
          className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="font-semibold">{COMPANY_INFO.name}</span>
            <span>•</span>
            <span>Chennai, Tamil Nadu</span>
          </div>

          <div className="flex items-center space-x-4 text-[11px]">
            <span>
              Website:{' '}
              <a
                href={COMPANY_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`hover:underline font-mono ${isDark ? 'text-blue-400' : 'text-blue-600'}`}
              >
                {COMPANY_INFO.website}
              </a>
            </span>
            <span>•</span>
            <span className="font-mono">CIN: {COMPANY_INFO.cin}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
