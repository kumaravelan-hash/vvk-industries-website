import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle, 
  MessageCircle, 
  Share2, 
  Copy, 
  ExternalLink, 
  Building, 
  Users, 
  Globe
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { useTheme } from '../context/ThemeContext';

interface ContactPageProps {
  onOpenQuoteModal: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenQuoteModal: _onOpenQuoteModal }) => {
  const { isDark } = useTheme();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    receiveByEmail: true,
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleShare = (channel: string) => {
    const shareUrl = window.location.href;
    const text = `Contact VVK Industries Private Limited (Chennai) - Leading Manufacturers of Tyre Machineries & Industrial Solutions`;
    
    if (channel === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + shareUrl)}`, '_blank');
    } else if (channel === 'email') {
      window.open(`mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(shareUrl)}`, '_blank');
    } else if (channel === 'copy') {
      navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className={`transition-colors duration-200 ${isDark ? 'bg-[#0b0f19] text-white' : 'bg-white text-gray-900'}`}>

      {/* Hero Contact Card */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div
          className={`rounded-3xl overflow-hidden border shadow-xl transition-all duration-200 ${
            isDark
              ? 'bg-[#0e1628] border-white/10 text-white'
              : 'bg-white border-gray-200 text-gray-900 shadow-slate-200/60'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Left Metallic Abstract Graphic Card */}
            <div className="lg:col-span-5 relative min-h-[350px] lg:min-h-full overflow-hidden flex flex-col justify-between p-8 sm:p-10">
              <img
                src="/images/contact-abstract.jpg"
                alt="VVK Precision Engineering Curves"
                className="absolute inset-0 w-full h-full object-cover object-center filter contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/50"></div>

              {/* Logo on top left with metallic image */}
              <div className="relative z-10 flex items-center space-x-3">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="VVK Metallic Logo"
                  className="h-10 w-auto object-contain drop-shadow-md"
                />
                <span className="font-bold tracking-wider text-sm text-white uppercase font-sans">
                  VVK INDUSTRIES
                </span>
              </div>

              {/* Bottom quote */}
              <div className="relative z-10 space-y-3">
                <p className="text-xs text-gray-200 font-light leading-relaxed max-w-xs">
                  Recognized for delivering innovative manufacturing solutions with uncompromised quality and engineering precision since 1984.
                </p>
                <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Phone: {COMPANY_INFO.phoneDisplay}</span>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className={`lg:col-span-7 p-8 sm:p-12 space-y-6 ${isDark ? 'bg-[#0e1628]' : 'bg-white'}`}>
              <div>
                <span className={`text-xs font-mono uppercase tracking-widest font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                  Get in Touch With Us
                </span>
                <h2 className={`text-2xl sm:text-3xl font-extrabold mt-1 tracking-tight ${isDark ? 'text-white' : 'text-gray-950'}`}>
                  Send Us a Direct Message
                </h2>
                <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Fill out the parameters below and our engineering desk in Chennai will respond immediately.
                </p>
              </div>

              {submitted ? (
                <div
                  className={`py-12 rounded-2xl border text-center space-y-3 p-6 animate-fadeIn ${
                    isDark
                      ? 'bg-white/5 border-white/10'
                      : 'bg-slate-50 border-gray-200'
                  }`}
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-950'}`}>Message Dispatched!</h3>
                  <p className={`text-xs max-w-sm mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    Thank you, <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-950'}`}>{formState.name}</span>. We have registered your request and our technical coordinator in Chennai will contact you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline pt-2 inline-block cursor-pointer"
                  >
                    Send another query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  
                  {/* Name field */}
                  <div>
                    <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your Full Name"
                      className={`w-full px-4 py-2.5 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition placeholder-gray-400 ${
                        isDark
                          ? 'bg-[#151f38] text-white border-white/15'
                          : 'bg-slate-50 text-gray-900 border-gray-300 focus:bg-white'
                      }`}
                    />
                  </div>

                  {/* Email & Phone No */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="youremail@company.com"
                        className={`w-full px-4 py-2.5 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition placeholder-gray-400 ${
                          isDark
                            ? 'bg-[#151f38] text-white border-white/15'
                            : 'bg-slate-50 text-gray-900 border-gray-300 focus:bg-white'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Phone No *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91-8047547168"
                        className={`w-full px-4 py-2.5 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition placeholder-gray-400 ${
                          isDark
                            ? 'bg-[#151f38] text-white border-white/15'
                            : 'bg-slate-50 text-gray-900 border-gray-300 focus:bg-white'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      placeholder="e.g. Special Purpose Machine (SPM) / Tyre Machinery Quote"
                      className={`w-full px-4 py-2.5 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition placeholder-gray-400 ${
                        isDark
                          ? 'bg-[#151f38] text-white border-white/15'
                          : 'bg-slate-50 text-gray-900 border-gray-300 focus:bg-white'
                      }`}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Message *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Please specify machinery specifications, order volume, or technical requirements..."
                      className={`w-full px-4 py-2.5 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition placeholder-gray-400 ${
                        isDark
                          ? 'bg-[#151f38] text-white border-white/15'
                          : 'bg-slate-50 text-gray-900 border-gray-300 focus:bg-white'
                      }`}
                    ></textarea>
                  </div>

                  {/* Checkbox */}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="emailUpdates"
                      checked={formState.receiveByEmail}
                      onChange={(e) => setFormState({ ...formState, receiveByEmail: e.target.checked })}
                      className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 bg-white border-gray-300"
                    />
                    <label htmlFor="emailUpdates" className={`text-xs cursor-pointer select-none ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Receive engineering catalogs and updates on email
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className={`w-full py-3 rounded-lg font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 transition duration-200 active:scale-[0.99] cursor-pointer ${
                        isDark
                          ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/30'
                          : 'bg-[#0e172e] hover:bg-[#1a2850] text-white shadow-md'
                      }`}
                    >
                      <Send className="w-4 h-4" />
                      <span>Send a Message</span>
                    </button>
                  </div>

                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Reach Us & Quick Actions Section */}
      <section
        className={`py-12 border-t border-b transition-colors duration-200 ${
          isDark
            ? 'bg-[#080d1a] border-white/10'
            : 'bg-slate-50 border-gray-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className={`text-xs font-mono uppercase tracking-widest font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
              Reach Us Directly
            </span>
            <h2 className={`text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-gray-950'}`}>
              VVK Industries Private Limited
            </h2>
            <p className={`text-xs font-mono ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Chennai, Tamil Nadu • Since 1984 • {COMPANY_INFO.leadershipSummary}
            </p>
          </div>

          {/* Quick Action Pills Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            
            {/* Call Now */}
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className={`p-5 rounded-2xl border flex flex-col items-center justify-center text-center space-y-2 transition-all duration-200 group ${
                isDark
                  ? 'bg-[#0f172e] border-white/10 hover:border-blue-500/50 text-white shadow-lg'
                  : 'bg-white border-gray-200 hover:border-blue-500 text-gray-900 shadow-sm hover:shadow-md'
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition ${
                isDark ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-50 text-blue-600'
              }`}>
                <Phone className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-gray-950'}`}>
                Call Now
              </span>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-mono font-semibold">
                {COMPANY_INFO.phoneDisplay}
              </span>
            </a>

            {/* Send SMS */}
            <a
              href={`sms:${COMPANY_INFO.phone}?body=Hello%20VVK%20Industries,%20I%20am%20inquiring%20about%20your%20products.`}
              className={`p-5 rounded-2xl border flex flex-col items-center justify-center text-center space-y-2 transition-all duration-200 group ${
                isDark
                  ? 'bg-[#0f172e] border-white/10 hover:border-blue-500/50 text-white shadow-lg'
                  : 'bg-white border-gray-200 hover:border-blue-500 text-gray-900 shadow-sm hover:shadow-md'
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition ${
                isDark ? 'bg-indigo-600/20 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
              }`}>
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-gray-950'}`}>
                Send SMS
              </span>
              <span className={`text-[11px] font-mono ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {COMPANY_INFO.phoneDisplay}
              </span>
            </a>

            {/* Visit Website */}
            <a
              href={COMPANY_INFO.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-5 rounded-2xl border flex flex-col items-center justify-center text-center space-y-2 transition-all duration-200 group ${
                isDark
                  ? 'bg-[#0f172e] border-white/10 hover:border-blue-500/50 text-white shadow-lg'
                  : 'bg-white border-gray-200 hover:border-blue-500 text-gray-900 shadow-sm hover:shadow-md'
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition ${
                isDark ? 'bg-emerald-600/20 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
              }`}>
                <Globe className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-gray-950'}`}>
                Website
              </span>
              <span className="text-[11px] text-blue-600 dark:text-blue-400 font-mono font-semibold">
                {COMPANY_INFO.website}
              </span>
            </a>

            {/* Share Us Via */}
            <div
              className={`p-5 rounded-2xl border flex flex-col items-center justify-center text-center space-y-2 transition-all duration-200 ${
                isDark
                  ? 'bg-[#0f172e] border-white/10 text-white shadow-lg'
                  : 'bg-white border-gray-200 text-gray-900 shadow-sm'
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                isDark ? 'bg-purple-600/20 text-purple-400' : 'bg-purple-50 text-purple-600'
              }`}>
                <Share2 className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-gray-950'}`}>
                Share Us Via
              </span>
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => handleShare('whatsapp')}
                  className="px-2.5 py-1 rounded bg-emerald-600/15 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold hover:bg-emerald-600/30 transition cursor-pointer"
                >
                  WhatsApp
                </button>
                <button
                  onClick={() => handleShare('copy')}
                  className={`px-2.5 py-1 rounded text-[10px] font-semibold flex items-center gap-1 transition cursor-pointer ${
                    isDark
                      ? 'bg-white/10 text-gray-200 hover:bg-white/20'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Copy className="w-2.5 h-2.5" />
                  <span>{copiedLink ? 'Copied!' : 'Link'}</span>
                </button>
              </div>
            </div>

          </div>

          {/* Detailed Plant Address & Google Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6">
            
            {/* Address Details */}
            <div
              className={`lg:col-span-5 p-8 rounded-2xl border space-y-6 transition-all duration-200 ${
                isDark
                  ? 'bg-[#0e1628] border-white/10 text-white shadow-xl'
                  : 'bg-white border-gray-200 text-gray-900 shadow-lg shadow-slate-200/50'
              }`}
            >
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-xs font-mono uppercase tracking-wider font-bold">
                <Building className="w-4 h-4" />
                <span>Manufacturing Plant & Registered Office</span>
              </div>

              <div className="space-y-2">
                <h4 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-950'}`}>
                  {COMPANY_INFO.name}
                </h4>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-mono font-bold">
                  Since 1984
                </p>
                <p className={`text-xs leading-relaxed font-sans pt-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {COMPANY_INFO.address.line1},<br />
                  {COMPANY_INFO.address.line2},<br />
                  {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} – {COMPANY_INFO.address.pincode}, India
                </p>
              </div>

              <div className={`space-y-2 pt-2 border-t text-xs font-mono ${
                isDark ? 'border-white/10 text-gray-400' : 'border-gray-200 text-gray-600'
              }`}>
                <div className="flex justify-between py-1">
                  <span>Contact Number:</span>
                  <a href={`tel:${COMPANY_INFO.phone}`} className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline">
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex justify-between py-1">
                  <span>Website:</span>
                  <a href={COMPANY_INFO.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                    {COMPANY_INFO.website}
                  </a>
                </div>
                <div className="flex justify-between py-1">
                  <span>Industry:</span>
                  <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-950'}`}>{COMPANY_INFO.industry}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>CIN:</span>
                  <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-950'}`}>{COMPANY_INFO.cin}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Banker:</span>
                  <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-950'}`}>{COMPANY_INFO.banker}</span>
                </div>
              </div>

              {/* Leadership list */}
              <div className={`pt-2 border-t ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
                <div className="flex items-center gap-1.5 text-xs font-bold mb-2">
                  <Users className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span className={isDark ? 'text-white' : 'text-gray-950'}>Key Leadership:</span>
                </div>
                <div className="text-xs space-y-1.5">
                  {COMPANY_INFO.leadership.map((l, i) => (
                    <div key={i} className="flex justify-between text-[11px] items-center">
                      <span className={`font-bold ${isDark ? 'text-white' : 'text-gray-950'}`}>{l.name}</span>
                      <span className={`font-mono text-[10px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{l.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={COMPANY_INFO.gmapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition duration-200 shadow-sm cursor-pointer ${
                    isDark
                      ? 'bg-[#151f38] hover:bg-blue-600 text-white border border-white/15'
                      : 'bg-[#0e172e] hover:bg-[#1a2850] text-white shadow-md'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  <span>Open Directions in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Embedded Live Map */}
            <div
              className={`lg:col-span-7 p-3 rounded-2xl border overflow-hidden transition-all duration-200 ${
                isDark
                  ? 'bg-[#0e1628] border-white/10 shadow-xl'
                  : 'bg-white border-gray-200 shadow-lg shadow-slate-200/50'
              }`}
            >
              <div className="h-96 rounded-xl overflow-hidden relative">
                <iframe
                  title="VVK Industries Factory Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.225708828956!2d80.2291!3d13.1495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52652a2335f6a9%3A0x7d6a524e931d6837!2sMadhavaram%20Milk%20Colony%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0 filter grayscale contrast-125 opacity-90 hover:opacity-100 hover:filter-none transition-all duration-300"
                  loading="lazy"
                ></iframe>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};