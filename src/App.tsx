import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Shield,
  Lock,
  UserCheck,
  Clock,
  Sparkles,
  Utensils,
  Package,
  HeartHandshake,
  Wrench,
  Calendar,
  MapPin,
  Phone,
  MessageCircle,
  Star,
  AlertCircle,
  Info,
  X,
} from 'lucide-react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/layout/Hero';
import { Footer } from './components/layout/Footer';
import { CONTACT_INFO, CORE_SERVICES } from './data/services';
import type {
  BookingFormValues,
  ServiceArrangement,
  ServiceCategoryId,
} from './types/service';

/**
 * Helper to render a clean visual fallback if a service photograph
 * has not yet been placed inside public/services/.
 */
const ServiceVisual: React.FC<{
  id: ServiceCategoryId;
  imagePath: string;
  title: string;
}> = ({ id, imagePath, title }) => {
  const [imgError, setImgError] = useState(false);

  const fallbackConfig: Record<
    ServiceCategoryId,
    { gradient: string; Icon: React.ElementType; badge: string }
  > = {
    'daily-cleaning': {
      gradient: 'from-[#102b46] via-[#173d63] to-[#0f9f9a]',
      Icon: Sparkles,
      badge: 'Home & Kitchen Hygiene',
    },
    'cooking-kitchen': {
      gradient: 'from-[#0f5c6e] via-[#102b46] to-[#0f9f9a]',
      Icon: Utensils,
      badge: 'Everyday Meal Prep',
    },
    'heavy-lifting': {
      gradient: 'from-[#102b46] via-[#1e3a5f] to-[#0b827e]',
      Icon: Package,
      badge: 'Safe Local Shifting',
    },
    'elder-patient-care': {
      gradient: 'from-[#0b827e] via-[#102b46] to-[#1a3f63]',
      Icon: HeartHandshake,
      badge: 'Compassionate Support',
    },
    'other-custom': {
      gradient: 'from-[#102b46] via-[#164e63] to-[#0f9f9a]',
      Icon: Wrench,
      badge: 'Tailored Assistance',
    },
  };

  const { gradient, Icon, badge } = fallbackConfig[id];

  return (
    <div className="relative w-full aspect-16/10 overflow-hidden bg-slate-100 border-b border-slate-200/80">
      {!imgError ? (
        <img
          src={imagePath}
          alt={title}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <div
          className={`w-full h-full bg-gradient-to-br ${gradient} p-6 flex flex-col justify-between text-white`}
        >
          <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-xs border border-white/20 flex items-center justify-center">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/15 text-white/95">
              {badge}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export function App() {
  // Get today's local date in YYYY-MM-DD format to block past dates
  const todayStr = new Date().toISOString().split('T')[0];

  const [formValues, setFormValues] = useState<BookingFormValues>({
    fullName: '',
    mobileNumber: '',
    serviceId: '',
    arrangement: '',
    preferredDate: '',
    preferredTime: '',
    address: '',
    requirements: '',
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof BookingFormValues, string>>>({});
  const [submittedRequest, setSubmittedRequest] = useState<BookingFormValues | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const openBookingModal = (preselectedServiceId?: ServiceCategoryId) => {
    setSubmittedRequest(null);
    setFormErrors({});
    if (preselectedServiceId) {
      const matched = CORE_SERVICES.find((s) => s.id === preselectedServiceId);
      setFormValues((prev) => ({
        ...prev,
        serviceId: preselectedServiceId,
        arrangement: matched?.arrangements[0] ?? '',
      }));
    }
    setIsBookingModalOpen(true);
  };

  const selectedServiceObj = CORE_SERVICES.find((s) => s.id === formValues.serviceId);
  const isCustomService = formValues.serviceId === 'other-custom';

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof BookingFormValues, string>> = {};

    if (!formValues.fullName.trim() || formValues.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }

    const cleanedPhone = formValues.mobileNumber.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      errors.mobileNumber = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (!formValues.serviceId) {
      errors.serviceId = 'Please select one of the five service categories.';
    }

    if (!formValues.preferredDate) {
      errors.preferredDate = 'Please select your preferred service date.';
    } else if (formValues.preferredDate < todayStr) {
      errors.preferredDate = 'Past dates cannot be selected.';
    }

    if (!formValues.preferredTime) {
      errors.preferredTime = 'Please select a preferred time slot.';
    }

    if (!formValues.address.trim() || formValues.address.trim().length < 8) {
      errors.address = 'Please enter your complete house/street address in Burdwan.';
    }

    if (formValues.serviceId === 'other-custom' && formValues.requirements.trim().length < 10) {
      errors.requirements = 'Please describe what custom household help you need.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmittedRequest({
      ...formValues,
      mobileNumber: formValues.mobileNumber.replace(/\D/g, ''),
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f8fa] text-[#102b46]">
      <Navbar onBookClick={() => openBookingModal()} />

      <main className="flex-1">
        {/* 1. Hero Banner */}
        <Hero onBookClick={() => openBookingModal()} />

        {/* 2. Five Core Service Categories */}
        <section id="services" className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#0f9f9a]">
              Our Five Core Categories
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102b46] mt-2">
              Organised Home Assistance for Every Household Need
            </h2>
            <p className="text-slate-600 mt-3 text-base sm:text-lg leading-relaxed">
              Select a service below to start entering your booking details right away.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {CORE_SERVICES.map((service) => (
              <article
                key={service.id}
                onClick={() => openBookingModal(service.id)}
                className="group bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-[#0f9f9a]/40 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
              >
                <ServiceVisual
                  id={service.id}
                  imagePath={service.imagePath}
                  title={service.title}
                />

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-extrabold font-mono px-2.5 py-1 rounded-md bg-[#102b46]/5 text-[#102b46]">
                        SERVICE {service.number}
                      </span>
                      <span className="text-xs font-bold text-[#0b827e] bg-[#0f9f9a]/10 px-2.5 py-1 rounded-md">
                        {service.startingPriceLabel}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-[#102b46] group-hover:text-[#0f9f9a] transition-colors">
                      {service.title}
                    </h3>

                    {service.complianceNote && (
                      <p className="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200/80 text-[11px] text-amber-900 leading-snug">
                        {service.complianceNote}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openBookingModal(service.id);
                    }}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#102b46] group-hover:bg-[#0f9f9a] text-white font-bold text-sm transition-colors cursor-pointer"
                  >
                    <span>
                      {service.id === 'other-custom'
                        ? 'Request Custom Service'
                        : `Book ${service.title}`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Why SAHAYATA (About Section) */}
        <section
          id="about"
          className="py-16 lg:py-24 bg-white border-y border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#0f9f9a]">
                  Why SAHAYATA
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102b46] leading-tight">
                  More Than a Listing—A Managed Coordination System for Burdwan Homes
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  Finding reliable household help shouldn&apos;t rely on guesswork or unverified
                  phone numbers. SAHAYATA acts as a structured coordination layer between Burdwan
                  families and screened service workers.
                </p>
                <div className="p-4 rounded-2xl bg-[#f4f8fa] border border-slate-200/80">
                  <p className="text-sm font-bold text-[#102b46]">
                    &ldquo;{CONTACT_INFO.philosophy}&rdquo;
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Built specifically for households across Bardhaman, West Bengal.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-6 rounded-2xl bg-[#f4f8fa] border border-slate-200/80 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#102b46] text-white flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-[#0f9f9a]" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#102b46]">
                    Admin-Screened Workers
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Every worker submits personal and professional details and goes through manual
                    administrative approval before receiving assignments.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#f4f8fa] border border-slate-200/80 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#102b46] text-white flex items-center justify-center">
                    <Shield className="w-5 h-5 text-[#0f9f9a]" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#102b46]">
                    Centralised Accountability
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    From scheduling and worker matching to support and feedback, our Burdwan
                    coordination desk oversees every booking stage.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#f4f8fa] border border-slate-200/80 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#102b46] text-white flex items-center justify-center">
                    <Clock className="w-5 h-5 text-[#0f9f9a]" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#102b46]">
                    Flexible Service Plans
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Whether you need one-time heavy lifting, hourly kitchen support, or monthly
                    house cleaning, plans adapt to your family&apos;s routine.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#f4f8fa] border border-slate-200/80 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#102b46] text-white flex items-center justify-center">
                    <Lock className="w-5 h-5 text-[#0f9f9a]" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#102b46]">
                    Controlled Data Privacy
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Your household address and contact details remain restricted and are shared
                    strictly when operationally required for a confirmed assignment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. How It Works */}
        <section
          id="how-it-works"
          className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#0f9f9a]">
              Simple 4-Step Coordination
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102b46] mt-2">
              How SAHAYATA Works
            </h2>
            <p className="text-slate-600 mt-3">
              A clear, structured process from request submission to reliable doorstep assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Choose Your Service',
                desc: 'Select from Daily Cleaning, Cooking Help, Heavy Lifting, Elder Care, or Custom Assistance.',
              },
              {
                step: '02',
                title: 'Share Schedule & Needs',
                desc: 'Pick your preferred date, time slot, arrangement, and Burdwan neighborhood address.',
              },
              {
                step: '03',
                title: 'Admin Review & Match',
                desc: 'SAHAYATA coordinators review your request and assign an approved, suitable worker.',
              },
              {
                step: '04',
                title: 'Trusted Doorstep Help',
                desc: 'Receive confirmation and enjoy dependable household support backed by local support.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs relative"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0f9f9a]/12 text-[#0b827e] font-extrabold text-sm mb-4">
                  {item.step}
                </span>
                <h3 className="text-lg font-extrabold text-[#102b46]">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Burdwan Customer Reviews */}
        <section
          id="reviews"
          className="py-16 lg:py-20 bg-white border-y border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#0f9f9a]">
                Local Household Stories
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102b46] mt-2">
                Trusted by Families Across Burdwan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: 'Ananya Chatterjee',
                  area: 'Golapbag, Burdwan',
                  service: 'Daily House Cleaning',
                  quote:
                    'Having a coordinated daily cleaning service where the team actually follows up made a huge difference for our household routine.',
                },
                {
                  name: 'Subrata Mukherjee',
                  area: 'Khosbagan, Burdwan',
                  service: 'Heavy Lifting & Shifting',
                  quote:
                    'We needed two dependable helpers to shift heavy almirahs and boxes between floors. Punctual, polite, and very well organised.',
                },
                {
                  name: 'Debjani Roy',
                  area: 'Curzon Gate Area, Burdwan',
                  service: 'Cooking & Kitchen Help',
                  quote:
                    'Clean kitchen prep and reliable morning meal assistance. Knowing SAHAYATA verifies every worker gives our family real peace of mind.',
                },
              ].map((review) => (
                <div
                  key={review.name}
                  className="p-6 rounded-2xl bg-[#f4f8fa] border border-slate-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 text-amber-500 mb-3">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200/70">
                    <p className="text-sm font-extrabold text-[#102b46]">{review.name}</p>
                    <p className="text-xs text-slate-500">
                      {review.area} • {review.service}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Trust & Privacy Banner */}
        <section id="trust" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#102b46] text-white p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-lg">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#0f9f9a] text-xs font-bold uppercase tracking-wider">
                <Shield className="w-4 h-4" />
                <span>Safety &amp; Privacy Commitment</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Your Household Information Stays Protected
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                SAHAYATA follows strict role-based privacy rules. Customer addresses and phone
                numbers are never publicly exposed and are disclosed to an assigned worker only
                when operationally required for your confirmed booking.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0f9f9a] hover:bg-[#0b827e] text-white font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask Us on WhatsApp</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/15 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0f9f9a]" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer onBookClick={() => openBookingModal()} />

      {/* Direct Booking Modal */}
      {isBookingModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102b46]/70 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden my-8">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 bg-[#102b46] text-white">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#0f9f9a]">
                  {isCustomService ? 'Custom Assistance Desk' : 'SAHAYATA Burdwan Booking'}
                </span>
                <h2 id="booking-modal-title" className="text-xl sm:text-2xl font-extrabold mt-0.5">
                  {isCustomService
                    ? 'Request a Custom Home Service'
                    : selectedServiceObj
                      ? `Book ${selectedServiceObj.title}`
                      : 'Enter Your Booking Details'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(false)}
                aria-label="Close booking window"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto">
              {submittedRequest ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3.5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-lg font-extrabold">
                        Service Request Ready for Confirmation
                      </h3>
                      <p className="text-sm text-emerald-800 mt-1">
                        Thank you, <span className="font-bold">{submittedRequest.fullName}</span>.
                        Your details have been validated below.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                    <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Frontend Preview Mode:</strong> Live database storage and automatic
                      Booking ID generation will connect in Phase 2. Tap{' '}
                      <strong>Send Request via WhatsApp</strong> below to dispatch this directly
                      to our Burdwan desk right now.
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#f4f8fa] border border-slate-200 p-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Service:</span>
                      <span className="font-bold text-[#102b46]">
                        {CORE_SERVICES.find((s) => s.id === submittedRequest.serviceId)?.title}
                      </span>
                    </div>
                    {!isCustomService && submittedRequest.arrangement && (
                      <div className="flex justify-between">
                        <span className="text-slate-500">Arrangement:</span>
                        <span className="font-bold text-[#102b46]">
                          {submittedRequest.arrangement}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-slate-500">Date &amp; Time:</span>
                      <span className="font-bold text-[#102b46]">
                        {submittedRequest.preferredDate} at {submittedRequest.preferredTime}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Mobile:</span>
                      <span className="font-bold text-[#102b46]">
                        +91 {submittedRequest.mobileNumber}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-slate-200">
                      <span className="text-slate-500 block text-xs">Address:</span>
                      <span className="font-semibold text-[#102b46]">
                        {submittedRequest.address}
                      </span>
                    </div>
                    {submittedRequest.requirements && (
                      <div className="pt-2 border-t border-slate-200">
                        <span className="text-slate-500 block text-xs">Requirements:</span>
                        <span className="font-semibold text-[#102b46]">
                          {submittedRequest.requirements}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
                        `Hello SAHAYATA Burdwan, I would like to request a service:\n• Name: ${submittedRequest.fullName}\n• Mobile: +91 ${submittedRequest.mobileNumber}\n• Service: ${
                          CORE_SERVICES.find((s) => s.id === submittedRequest.serviceId)?.title ??
                          ''
                        }\n• Date & Time: ${submittedRequest.preferredDate} (${
                          submittedRequest.preferredTime
                        })\n• Address: ${submittedRequest.address}${
                          submittedRequest.requirements
                            ? `\n• Requirements: ${submittedRequest.requirements}`
                            : ''
                        }`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0f9f9a] hover:bg-[#0b827e] text-white font-bold text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Request via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedRequest(null)}
                      className="px-5 py-3.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-[#102b46] font-bold text-sm transition-colors cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Service Selector Bar */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={isCustomService ? 'sm:col-span-2' : ''}>
                      <label
                        htmlFor="serviceId"
                        className="block text-sm font-bold text-[#102b46] mb-1.5"
                      >
                        Service Category <span className="text-rose-600">*</span>
                      </label>
                      <select
                        id="serviceId"
                        value={formValues.serviceId}
                        onChange={(e) => {
                          const nextId = e.target.value as ServiceCategoryId | '';
                          const found = CORE_SERVICES.find((s) => s.id === nextId);
                          setFormValues({
                            ...formValues,
                            serviceId: nextId,
                            arrangement: found?.arrangements[0] ?? '',
                          });
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#0f9f9a] focus:ring-2 focus:ring-[#0f9f9a]/20 outline-none text-sm bg-white"
                      >
                        <option value="">Select a service...</option>
                        {CORE_SERVICES.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.number}. {service.title}
                          </option>
                        ))}
                      </select>
                      {formErrors.serviceId && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{formErrors.serviceId}</span>
                        </p>
                      )}
                    </div>

                    {!isCustomService && (
                      <div>
                        <label
                          htmlFor="arrangement"
                          className="block text-sm font-bold text-[#102b46] mb-1.5"
                        >
                          Preferred Arrangement
                        </label>
                        <select
                          id="arrangement"
                          value={formValues.arrangement}
                          disabled={!selectedServiceObj}
                          onChange={(e) =>
                            setFormValues({
                              ...formValues,
                              arrangement: e.target.value as ServiceArrangement,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#0f9f9a] focus:ring-2 focus:ring-[#0f9f9a]/20 outline-none text-sm bg-white disabled:bg-slate-50 disabled:text-slate-400"
                        >
                          {selectedServiceObj ? (
                            selectedServiceObj.arrangements.map((arr) => (
                              <option key={arr} value={arr}>
                                {arr}
                              </option>
                            ))
                          ) : (
                            <option value="">Choose service first</option>
                          )}
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Custom Service Prominent Requirement Box */}
                  {isCustomService && (
                    <div className="p-4 rounded-2xl bg-[#f4f8fa] border border-[#0f9f9a]/30">
                      <label
                        htmlFor="requirements"
                        className="block text-sm font-bold text-[#102b46] mb-1.5"
                      >
                        Describe Your Custom Service Requirement{' '}
                        <span className="text-rose-600">*</span>
                      </label>
                      <textarea
                        id="requirements"
                        rows={4}
                        placeholder="Tell us clearly what assistance you need, how many helpers are required, and any special instructions..."
                        value={formValues.requirements}
                        onChange={(e) =>
                          setFormValues({ ...formValues, requirements: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-[#0f9f9a] focus:ring-2 focus:ring-[#0f9f9a]/20 outline-none text-sm"
                      />
                      {formErrors.requirements && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{formErrors.requirements}</span>
                        </p>
                      )}
                    </div>
                  )}

                  {/* Full Name & Mobile Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-bold text-[#102b46] mb-1.5"
                      >
                        Full Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="e.g., Sourav Ghosh"
                        value={formValues.fullName}
                        onChange={(e) =>
                          setFormValues({ ...formValues, fullName: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0f9f9a] focus:ring-2 focus:ring-[#0f9f9a]/20 outline-none text-sm"
                      />
                      {formErrors.fullName && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{formErrors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="mobileNumber"
                        className="block text-sm font-bold text-[#102b46] mb-1.5"
                      >
                        10-Digit Mobile Number <span className="text-rose-600">*</span>
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-slate-300 bg-slate-50 text-slate-600 text-sm font-bold">
                          +91
                        </span>
                        <input
                          id="mobileNumber"
                          type="tel"
                          maxLength={10}
                          placeholder="98XXXXXXXX"
                          value={formValues.mobileNumber}
                          onChange={(e) =>
                            setFormValues({
                              ...formValues,
                              mobileNumber: e.target.value.replace(/\D/g, '').slice(0, 10),
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-r-xl border border-slate-300 focus:border-[#0f9f9a] focus:ring-2 focus:ring-[#0f9f9a]/20 outline-none text-sm"
                        />
                      </div>
                      {formErrors.mobileNumber && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{formErrors.mobileNumber}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Preferred Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-sm font-bold text-[#102b46] mb-1.5"
                      >
                        Preferred Date <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        min={todayStr}
                        value={formValues.preferredDate}
                        onChange={(e) =>
                          setFormValues({ ...formValues, preferredDate: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#0f9f9a] focus:ring-2 focus:ring-[#0f9f9a]/20 outline-none text-sm"
                      />
                      {formErrors.preferredDate && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{formErrors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferredTime"
                        className="block text-sm font-bold text-[#102b46] mb-1.5"
                      >
                        Preferred Time Slot <span className="text-rose-600">*</span>
                      </label>
                      <select
                        id="preferredTime"
                        value={formValues.preferredTime}
                        onChange={(e) =>
                          setFormValues({ ...formValues, preferredTime: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#0f9f9a] focus:ring-2 focus:ring-[#0f9f9a]/20 outline-none text-sm bg-white"
                      >
                        <option value="">Select time slot...</option>
                        <option value="Morning (7:00 AM – 10:00 AM)">
                          Morning (7:00 AM – 10:00 AM)
                        </option>
                        <option value="Midday (10:00 AM – 1:00 PM)">
                          Midday (10:00 AM – 1:00 PM)
                        </option>
                        <option value="Afternoon (1:00 PM – 5:00 PM)">
                          Afternoon (1:00 PM – 5:00 PM)
                        </option>
                        <option value="Evening (5:00 PM – 8:00 PM)">
                          Evening (5:00 PM – 8:00 PM)
                        </option>
                      </select>
                      {formErrors.preferredTime && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{formErrors.preferredTime}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Full Address */}
                  <div>
                    <label
                      htmlFor="address"
                      className="block text-sm font-bold text-[#102b46] mb-1.5"
                    >
                      Full Household Address in Burdwan <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        id="address"
                        type="text"
                        placeholder="House/Flat No., Street, Landmark, Area in Burdwan"
                        value={formValues.address}
                        onChange={(e) =>
                          setFormValues({ ...formValues, address: e.target.value })
                        }
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0f9f9a] focus:ring-2 focus:ring-[#0f9f9a]/20 outline-none text-sm"
                      />
                    </div>
                    {formErrors.address && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{formErrors.address}</span>
                      </p>
                    )}
                  </div>

                  {/* Optional Additional Requirements (for standard services) */}
                  {!isCustomService && (
                    <div>
                      <label
                        htmlFor="requirements"
                        className="block text-sm font-bold text-[#102b46] mb-1.5"
                      >
                        Additional Requirements (Optional)
                      </label>
                      <textarea
                        id="requirements"
                        rows={2}
                        placeholder="Describe room count, specific tasks, or preferences..."
                        value={formValues.requirements}
                        onChange={(e) =>
                          setFormValues({ ...formValues, requirements: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0f9f9a] focus:ring-2 focus:ring-[#0f9f9a]/20 outline-none text-sm"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0f9f9a] hover:bg-[#0b827e] text-white font-bold text-base shadow-md shadow-[#0f9f9a]/20 transition-all cursor-pointer"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>
                      {isCustomService ? 'Submit Custom Request' : 'Submit Service Request'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;