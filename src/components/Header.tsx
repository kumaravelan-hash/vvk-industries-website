import React, { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  currentTab: string;
  setTab: (tab: string) => void;
  onOpenQuoteModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setTab, onOpenQuoteModal: _onOpenQuoteModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toggleTheme, isDark } = useTheme();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'service', label: 'Service' },
    { id: 'projects', label: 'Projects' },
    { id: 'products', label: 'Our Products' },
    { id: 'album', label: 'Our Albums' },
  ];

  const handleNavClick = (id: string) => {
    setTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 backdrop-blur-md ${
        isDark
          ? 'bg-[#080d1a]/90 text-white border-b border-white/10'
          : 'bg-white/95 text-gray-900 border-b border-gray-200 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: VVK Industries Metallic Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="cursor-pointer flex items-center space-x-3 group py-1"
          >
            <img
              src={COMPANY_INFO.logoUrl}
              alt="VVK Industries Logo"
              className="h-10 sm:h-11 w-auto object-contain drop-shadow-[0_4px_10px_rgba(37,99,235,0.25)] group-hover:scale-105 transition-transform duration-200"
            />
            <div className="flex items-center gap-1.5">
              <span
                className={`text-lg font-bold tracking-tight font-sans uppercase transition-colors ${
                  isDark ? 'text-white' : 'text-gray-950'
                }`}
              >
                VVK <span className={`font-light ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>Industries</span>
              </span>
            </div>
          </div>

          {/* Center: Translucent Capsule Pill Navigation */}
          <nav
            className={`hidden md:flex items-center rounded-full px-2 py-1 shadow-inner backdrop-blur-md transition-colors ${
              isDark
                ? 'bg-[#151e34]/75 border border-white/15'
                : 'bg-gray-100/90 border border-gray-200/90'
            }`}
          >
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-1.5 text-xs rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? isDark
                        ? 'bg-blue-600 text-white shadow-md font-extrabold'
                        : 'bg-[#0e172e] text-white shadow-md font-extrabold'
                      : isDark
                        ? 'text-blue-400 font-bold hover:text-white hover:bg-blue-500/20'
                        : 'text-blue-700 font-bold hover:text-blue-900 hover:bg-blue-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Theme Toggle + "Contact Us ->" Pill Button */}
          <div className="hidden md:flex items-center gap-3">
            {/* Multi-theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              title={`Switch to ${isDark ? 'white light theme' : 'dark navy theme'}`}
              className={`p-2 rounded-full border transition-all duration-200 flex items-center justify-center ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20 text-amber-300 border-white/15'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-950 border-gray-200 shadow-xs'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Contact Us Button */}
            <button
              onClick={() => handleNavClick('contact')}
              className={`group inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-md active:scale-95 ${
                isDark
                  ? 'text-white bg-[#0e172e] hover:bg-[#162347] border border-blue-500/40 hover:border-blue-400'
                  : 'text-white bg-[#0e172e] hover:bg-[#162347] border border-transparent hover:shadow-lg'
              }`}
            >
              <span>Contact Us</span>
              <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          {/* Mobile Right Controls: Theme Toggle + Contact + Hamburger */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className={`p-2 rounded-full border transition ${
                isDark
                  ? 'bg-white/10 text-amber-300 border-white/15'
                  : 'bg-gray-100 text-gray-700 border-gray-200'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#0e172e] text-white"
            >
              Contact
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition ${
                isDark
                  ? 'text-gray-300 hover:text-white hover:bg-white/10'
                  : 'text-gray-700 hover:text-gray-950 hover:bg-gray-100'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden px-4 pt-3 pb-6 space-y-2 animate-fadeIn border-b ${
            isDark
              ? 'bg-[#0a0f1d] border-white/10'
              : 'bg-white border-gray-200 shadow-lg'
          }`}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm transition font-bold ${
                currentTab === item.id
                  ? 'bg-blue-600 text-white font-extrabold'
                  : isDark
                    ? 'text-blue-400 hover:bg-blue-950/40'
                    : 'text-blue-700 hover:bg-blue-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition ${
              currentTab === 'contact'
                ? 'bg-blue-600 text-white font-semibold'
                : isDark
                  ? 'text-gray-300 hover:bg-white/5'
                  : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
};
