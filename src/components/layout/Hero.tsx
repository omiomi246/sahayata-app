import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  MapPin,
  Clock,
  PhoneCall,
  CheckCircle2,
} from 'lucide-react';
import { CONTACT_INFO } from '../../data/services';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f4f8fa] to-[#f4f8fa] pt-8 pb-14 lg:pt-12 lg:pb-20 border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0f9f9a]/10 border border-[#0f9f9a]/25 text-[#0b827e] text-xs sm:text-sm font-bold">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Serving Households Across Burdwan (Bardhaman)</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102b46] leading-[1.15]">
              Dependable Home &amp; Household Help in{' '}
              <span className="text-[#0f9f9a]">Burdwan</span>.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {CONTACT_INFO.philosophy} SAHAYATA connects local families with verified,
              coordinated household helpers for daily cleaning, cooking support, heavy lifting,
              and elder care—managed centrally for peace of mind.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0f9f9a] hover:bg-[#0b827e] text-white font-bold text-base shadow-md shadow-[#0f9f9a]/20 transition-all cursor-pointer"
              >
                <span>Book a Service</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#102b46] font-bold text-base border border-slate-300/90 shadow-2xs transition-all"
              >
                <span>Explore Services</span>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-[#102b46] hover:text-[#0f9f9a] font-semibold text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#0f9f9a]" />
                <span>Call Support</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200/80">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#102b46]">
                <ShieldCheck className="w-5 h-5 text-[#0f9f9a] shrink-0" />
                <span>Admin-Verified Workers</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#102b46]">
                <Clock className="w-5 h-5 text-[#0f9f9a] shrink-0" />
                <span>Hourly, Daily &amp; Monthly</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#102b46]">
                <CheckCircle2 className="w-5 h-5 text-[#0f9f9a] shrink-0" />
                <span>Central Coordination</span>
              </div>
            </div>
          </div>

          {/* Right Column: Official Burdwan Hero Banner */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden bg-[#102b46] shadow-xl border border-slate-200/80">
              <img
                src="/images/sahayata-banner.webp"
                alt="Reliable Home & Helping Hands in Burdwan — Trusted Help, Happy Homes"
                className="w-full h-auto block object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};