import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicePage } from './pages/ServicePage';
import { ProductsPage } from './pages/ProductsPage';
import { AlbumPage } from './pages/AlbumPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { QuoteModal } from './components/QuoteModal';
import { Phone, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from './data/companyData';
import { ThemeProvider, useTheme } from './context/ThemeContext';

function AppContent() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isQuoteOpen, setIsQuoteOpen] = useState<boolean>(false);
  const [quoteProduct, setQuoteProduct] = useState<string>('');
  const { isDark } = useTheme();

  // Handle URL hash changes or internal state navigation for true multipage experience
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'about', 'service', 'products', 'album', 'careers', 'contact'].includes(hash)) {
        setCurrentTab(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSetTab = (tab: string) => {
    setCurrentTab(tab);
    window.location.hash = tab;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const seoMap: Record<string, { title: string; description: string }> = {
      home: {
        title: 'VVK Industries Private Limited | Precision Automation & Tyre Machinery (Since 1984)',
        description:
          'VVK Industries Private Limited (group heritage since 1984, incorporated 2022) manufactures Special Purpose Machines (SPMs), tyre building machinery, and industrial automation in Chennai, India.',
      },
      about: {
        title: 'About Us | VVK Industries Private Limited | Chennai, India',
        description:
          'Learn about VVK Industries Private Limited (CIN: U29190TN2022PTC149865), our heritage since 1984, leadership team, and 11,000+ sq.ft. manufacturing facility in Chennai.',
      },
      service: {
        title: 'Industrial Engineering & Automation Services | VVK Industries',
        description:
          'Custom SPM design, precision CNC machining, installation, calibration, and after-sales maintenance for tyre and automotive manufacturers across India.',
      },
      projects: {
        title: 'Projects & Case Studies | VVK Industries Private Limited',
        description:
          '500+ delivered industrial machinery and automation projects for MRF, CEAT, Apollo Tyres, Chevron Oronite, JK Tyres, Gulf Oil, and leading manufacturers.',
      },
      products: {
        title: 'Industrial Machinery & SPM Products | VVK Industries Chennai',
        description:
          'Explore tyre building machinery, band building machines, bead flippers, splicing windup units, polymer shredders, and custom SPMs by VVK Industries.',
      },
      album: {
        title: 'Facility & Machinery Gallery | VVK Industries Private Limited',
        description:
          'View our Chennai manufacturing facility, infrastructure, precision machinery, and engineering operations in action.',
      },
      careers: {
        title: 'Careers | VMC Programmer cum Operator | VVK Industries Chennai',
        description:
          'Apply for VMC Programmer cum Operator at VVK Industries Private Limited in Madhavaram, Chennai. Package starts from 4 LPA with accommodation & lunch.',
      },
      contact: {
        title: 'Contact & Request a Quote | VVK Industries Private Limited',
        description:
          'Contact VVK Industries Private Limited in Manali / Madhavaram Milk Colony, Chennai. Call +91-9884041145 or email vvkindustries@gmail.com.',
      },
    };
    const meta = seoMap[currentTab] || seoMap.home;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [currentTab]);

  const handleOpenQuote = (product?: string) => {
    setQuoteProduct(product || '');
    setIsQuoteOpen(true);
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-sans selection:bg-blue-600 selection:text-white antialiased transition-colors duration-200 ${
        isDark ? 'bg-[#000000] text-white' : 'bg-white text-gray-900'
      }`}
    >
      {/* Multipage Header */}
      <Header
        currentTab={currentTab}
        setTab={handleSetTab}
        onOpenQuoteModal={() => handleOpenQuote()}
      />

      {/* Multipage Route Views matching the layout screenshots */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <HomePage setTab={handleSetTab} onOpenQuoteModal={handleOpenQuote} />
        )}
        {currentTab === 'about' && (
          <AboutPage setTab={handleSetTab} onOpenQuoteModal={() => handleOpenQuote()} />
        )}
        {currentTab === 'service' && (
          <ServicePage setTab={handleSetTab} onOpenQuoteModal={handleOpenQuote} />
        )}
        {currentTab === 'products' && (
          <ProductsPage onOpenQuoteModal={handleOpenQuote} />
        )}
        {currentTab === 'album' && (
          <AlbumPage setTab={handleSetTab} onOpenQuoteModal={handleOpenQuote} />
        )}
        {currentTab === 'careers' && <CareersPage />}
        {currentTab === 'contact' && (
          <ContactPage onOpenQuoteModal={() => handleOpenQuote()} />
        )}
      </main>

      {/* Multipage Footer */}
      <Footer setTab={handleSetTab} onOpenQuoteModal={() => handleOpenQuote()} />

      {/* Interactive Global Quote / RFQ Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        preselectedProduct={quoteProduct}
      />

      {/* Unified Non-Overlapping Contact Dock */}
      <div
        className={`fixed bottom-4 right-4 z-40 inline-flex items-center gap-1.5 p-1.5 rounded-full border backdrop-blur-md shadow-xl transition-colors ${
          isDark
            ? 'bg-[#0a0a0a]/90 border-white/15 text-white'
            : 'bg-white/95 border-gray-200 text-gray-900'
        }`}
        role="region"
        aria-label="Quick Contact Dock"
      >
        <a
          href={`https://wa.me/919884041145?text=Hello%20VVK%20Industries,%20I%20would%20like%20to%20inquire%20about%20your%20industrial%20machinery.`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
          aria-label="WhatsApp VVK Industries"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <a
          href={`tel:${COMPANY_INFO.phone}`}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-mono font-medium transition ${
            isDark
              ? 'hover:bg-white/10 text-slate-200'
              : 'hover:bg-gray-100 text-gray-800'
          }`}
          aria-label={`Call ${COMPANY_INFO.phone}`}
        >
          <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
          <span className="hidden md:inline">{COMPANY_INFO.phone}</span>
        </a>

        <button
          onClick={() => handleOpenQuote()}
          className="px-3.5 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition cursor-pointer"
        >
          Get Quote
        </button>
      </div>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
