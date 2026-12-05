import React from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  ShieldCheck,
  Home,
  Grid,
  CalendarCheck,
} from 'lucide-react';
import { CONTACT_INFO, CORE_SERVICES } from '../../data/services';

interface FooterProps {
  onBookClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBookClick }) => {
  return (
    <>
      <footer className="bg-[#102b46] text-white pt-14 pb-24 md:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            {/* Brand Summary */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                  <img
                    src="/images/sahayata-brand.webp"
                    alt="SAHAYATA Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight text-white">
                    SAHAYATA
                  </h3>
                  <p className="text-[11px] font-semibold tracking-wider text-[#0f9f9a] uppercase">
                    {CONTACT_INFO.tagline}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {CONTACT_INFO.philosophy} A centrally coordinated home assistance platform
                built for households across Burdwan, West Bengal.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                <ShieldCheck className="w-4 h-4 text-[#0f9f9a]" />
                <span>Privacy-First Household Coordination</span>
              </div>
            </div>

            {/* Five Core Services */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#0f9f9a] mb-4">
                Core Services
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {CORE_SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      className="hover:text-white transition-colors flex items-center gap-2"
                    >
                      <span className="text-xs font-mono text-[#0f9f9a]">{service.number}.</span>
                      <span>{service.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#0f9f9a] mb-4">
                Platform
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    Why Choose SAHAYATA
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white transition-colors">
                    How Booking Works
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition-colors">
                    Burdwan Household Feedback
                  </a>
                </li>
                <li>
                  <a href="#trust" className="hover:text-white transition-colors">
                    Data Privacy &amp; Safety Standards
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onBookClick}
                    className="text-[#0f9f9a] hover:text-white font-semibold transition-colors cursor-pointer"
                  >
                    Submit Service Request →
                  </button>
                </li>
              </ul>
            </div>

            {/* Official Contact & Location */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#0f9f9a]">
                Burdwan Support Desk
              </h4>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0f9f9a] shrink-0 mt-0.5" />
                  <span>{CONTACT_INFO.location}</span>
                </div>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors font-semibold text-white"
                >
                  <Phone className="w-4 h-4 text-[#0f9f9a] shrink-0" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f9f9a] hover:bg-[#0b827e] text-white font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} SAHAYATA Home Assistance. Burdwan, West Bengal.</p>
            <p>Connecting Burdwan households with trusted helping hands.</p>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-2 py-1.5 shadow-[0_-4px_12px_rgba(16,43,70,0.06)]"
      >
        <div className="grid grid-cols-4 gap-1">
          <a
            href="#"
            className="flex flex-col items-center justify-center py-1.5 text-slate-600 hover:text-[#102b46]"
          >
            <Home className="w-5 h-5" />
            <span className="text-[11px] font-semibold mt-0.5">Home</span>
          </a>
          <a
            href="#services"
            className="flex flex-col items-center justify-center py-1.5 text-slate-600 hover:text-[#102b46]"
          >
            <Grid className="w-5 h-5" />
            <span className="text-[11px] font-semibold mt-0.5">Services</span>
          </a>
          <button
            type="button"
            onClick={onBookClick}
            className="flex flex-col items-center justify-center py-1.5 text-[#0f9f9a] font-bold"
          >
            <CalendarCheck className="w-5 h-5" />
            <span className="text-[11px] mt-0.5">Book Now</span>
          </button>
          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-1.5 text-emerald-700"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-[11px] font-semibold mt-0.5">WhatsApp</span>
          </a>
        </div>
      </nav>
    </>
  );
};