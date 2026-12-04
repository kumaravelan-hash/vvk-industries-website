import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicePage } from './pages/ServicePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProductsPage } from './pages/ProductsPage';
import { AlbumPage } from './pages/AlbumPage';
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
      if (['home', 'about', 'service', 'projects', 'products', 'album', 'contact'].includes(hash)) {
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

  const handleOpenQuote = (product?: string) => {
    setQuoteProduct(product || '');
    setIsQuoteOpen(true);
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-sans selection:bg-blue-600 selection:text-white antialiased transition-colors duration-200 ${
        isDark ? 'bg-[#0b0f19] text-white' : 'bg-white text-gray-900'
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
        {currentTab === 'projects' && (
          <ProjectsPage setTab={handleSetTab} onOpenQuoteModal={handleOpenQuote} />
        )}
        {currentTab === 'products' && (
          <ProductsPage onOpenQuoteModal={handleOpenQuote} />
        )}
        {currentTab === 'album' && (
          <AlbumPage setTab={handleSetTab} onOpenQuoteModal={handleOpenQuote} />
        )}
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

      {/* Floating Emergency Contact Bar */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        <a
          href={`https://wa.me/918047547168?text=Hello%20VVK%20Industries,%20I%20am%20interested%20in%20your%20industrial%20machinery.`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-2xl transition hover:scale-110 active:scale-95 group"
          aria-label="WhatsApp VVK Industries"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="sr-only">WhatsApp Inquiry</span>
        </a>

        <a
          href={`tel:${COMPANY_INFO.phone}`}
          className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border text-xs font-mono font-medium shadow-xl transition ${
            isDark
              ? 'bg-[#0a1226]/90 border-white/20 text-white hover:bg-blue-600'
              : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-100 shadow-md'
          }`}
        >
          <Phone className="w-3.5 h-3.5 text-blue-500" />
          <span>Call: {COMPANY_INFO.phoneDisplay}</span>
        </a>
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
