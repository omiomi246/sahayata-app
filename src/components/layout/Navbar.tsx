import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X, CalendarCheck } from 'lucide-react';
import { CONTACT_INFO } from '../../data/services';

interface NavbarProps {
  onBookClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Why SAHAYATA', href: '#about' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Trust & Privacy', href: '#trust' },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Wordmark */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-xl bg-[#f4f8fa] border border-slate-200/80 p-1.5 flex items-center justify-center overflow-hidden shadow-2xs group-hover:border-[#0f9f9a]/50 transition-colors">
              <img
                src="/images/sahayata-brand.webp"
                alt="SAHAYATA Lotus Emblem"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-[#102b46] leading-none">
                SAHAYATA
              </span>
              <span className="text-[11px] font-semibold tracking-wider text-[#0f9f9a] uppercase mt-1">
                {CONTACT_INFO.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-600 hover:text-[#0f9f9a] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-[#102b46] hover:bg-slate-100 transition-colors"
              title="Call SAHAYATA Burdwan"
            >
              <Phone className="w-4 h-4 text-[#0f9f9a]" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>

            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#102b46] hover:bg-[#1a3f63] shadow-sm hover:shadow transition-all cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#0f9f9a]" />
              <span>Book a Service</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/80"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="p-2.5 rounded-xl text-[#102b46] hover:bg-slate-100 border border-slate-200/80"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-xl text-base font-semibold text-[#102b46] hover:bg-[#f4f8fa] hover:text-[#0f9f9a]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <a
              href={CONTACT_INFO.phoneHref}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-[#102b46]"
            >
              <Phone className="w-4 h-4 text-[#0f9f9a]" />
              <span>Call {CONTACT_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#0f9f9a] text-white text-sm font-bold shadow-sm"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Home Assistance</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};