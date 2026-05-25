import React, { useState, useEffect } from 'react';
import { Property, AGENTS_DATA } from '../data/properties';
import { X, BedDouble, Bath, Maximize2, Calendar, ShieldCheck, DollarSign, Calculator, ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface PropertyModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function PropertyModal({ property, isOpen, onClose }: PropertyModalProps) {
  if (!isOpen || !property) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'details' | 'calculator' | 'schedule'>('details');
  const [liked, setLiked] = useState(false);

  // Mortgage Calculator State
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(6.25);
  const [loanTerm, setLoanTerm] = useState(30);

  // Scheduling State
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [tourType, setTourType] = useState<'Standard' | 'Chauffeured' | 'Helicopter'>('Standard');
  const [scheduleStatus, setScheduleStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');

  // Lock scroll when open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Recalculate Active Image on property change
  useEffect(() => {
    setActiveImageIndex(0);
    setScheduleStatus('idle');
    setSelectedDate('');
    setSelectedTime('');
    setClientName('');
    setClientEmail('');
  }, [property]);

  // Mortgage Logic
  const price = property.price;
  const downPaymentValue = (price * downPaymentPct) / 100;
  const loanAmount = price - downPaymentValue;
  const monthlyRate = interestRate / 12 / 100;
  const numberOfPayments = loanTerm * 12;

  let monthlyMortgage = 0;
  if (monthlyRate === 0) {
    monthlyMortgage = loanAmount / numberOfPayments;
  } else {
    monthlyMortgage =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
  }

  const estimatedTaxes = (price * 0.012) / 12; // 1.2% annual property tax
  const estimatedInsurance = (price * 0.002) / 12; // 0.2% annual insurance
  const estimatedHOA = property.type === 'Penthouse' ? 2450 : 1200; // Penthouse vs Mansion HOA
  const totalMonthlyPayment = monthlyMortgage + estimatedTaxes + estimatedInsurance + estimatedHOA;

  // Mock schedule action
  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !clientName || !clientEmail) {
      alert('Please fill in all details.');
      return;
    }
    setScheduleStatus('submitting');
    setTimeout(() => {
      setScheduleStatus('success');
    }, 1200);
  };

  // Find assigned agent
  const assignedAgent = AGENTS_DATA[Math.floor(property.title.length % AGENTS_DATA.length)];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 bg-black/80 backdrop-blur-md animate-fade-in transition-all overflow-y-auto">
      <div 
        className="relative w-full max-w-6xl bg-[#fbfaf8] text-[#121212] overflow-hidden md:rounded-2xl shadow-2xl flex flex-col min-h-screen md:min-h-0 md:max-h-[90vh] border border-[#e5e0d8]"
        id="property-modal-body"
      >
        {/* Absolute Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 p-2 text-white bg-black/60 rounded-full hover:bg-black/95 hover:text-[#d4af37] border border-white/10 transition-all cursor-pointer"
          title="Close details"
          id="close-modal-btn"
        >
          <X size={20} />
        </button>

        {/* Modal Scrollable Container */}
        <div className="flex-1 overflow-y-auto">
          {/* Main Visual Carousel Header */}
          <div className="relative w-full h-[320px] md:h-[480px] bg-black group-visuals">
            <img
              src={property.images[activeImageIndex]}
              alt={`${property.title} detailed view`}
              className="w-full h-full object-cover transition-all duration-[800ms] ease-out-quint"
              referrerPolicy="no-referrer"
            />
            
            {/* Dark Linear overlay */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent h-40 pointer-events-none" />

            {/* Carousel navigation controls */}
            {property.images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-[#d4af37] text-white p-2 rounded-full backdrop-blur-sm transition-all z-10"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-[#d4af37] text-white p-2 rounded-full backdrop-blur-sm transition-all z-10"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            {/* Thumbnail Navigation Indicators */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div className="text-white">
                <p className="text-sm font-sans uppercase tracking-[0.2em] text-[#d4af37]">
                  {property.subtitle}
                </p>
                <h2 className="text-2xl md:text-3xl font-serif font-semibold mt-1">
                  {property.title}
                </h2>
                <div className="flex items-center gap-1 text-sm text-[#e5e0d8] font-sans mt-1">
                  <span className="opacity-95">{property.location}</span>
                </div>
              </div>

              <div className="hidden md:flex gap-2">
                {property.images.map((img, idx) => (
                  <button
                    key={`${property.id}-thumb-${idx}`}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-12 h-12 rounded overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx ? 'border-[#d4af37] scale-105' : 'border-transparent opacity-60'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tab Selection Row */}
          <div className="border-b border-[#e5e0d8] sticky top-0 bg-[#fbfaf8]/95 backdrop-blur-md z-20 flex px-6">
            <button
              onClick={() => setActiveTab('details')}
              className={`py-4 px-6 text-xs uppercase tracking-widest font-sans font-medium border-b-2 transition-all cursor-pointer ${
                activeTab === 'details' ? 'border-[#d4af37] text-[#121212]' : 'border-transparent text-gray-500 hover:text-[#121212]'
              }`}
            >
              Exquisite Details
            </button>
            <button
              onClick={() => setActiveTab('calculator')}
              className={`py-4 px-6 text-xs uppercase tracking-widest font-sans font-medium border-b-2 transition-all cursor-pointer ${
                activeTab === 'calculator' ? 'border-b-[#d4af37] text-[#121212]' : 'border-transparent text-gray-500 hover:text-[#121212]'
              }`}
            >
              Financing Estimation
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`py-4 px-6 text-xs uppercase tracking-widest font-sans font-medium border-b-2 transition-all cursor-pointer ${
                activeTab === 'schedule' ? 'border-b-[#d4af37] text-[#121212]' : 'border-transparent text-gray-500 hover:text-[#121212]'
              }`}
            >
              Schedule Private Jet/Viewing
            </button>
          </div>

          {/* Modal Section Content */}
          <div className="p-6 md:p-8">
            {activeTab === 'details' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Columns - Specs and core text */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Living Specifications badges */}
                  <div className="grid grid-cols-3 gap-4 bg-[#f4ebd9]/30 rounded-xl p-4 border border-[#e5e0d8]/50">
                    <div className="text-center">
                      <p className="text-[10px] uppercase font-sans text-gray-400 tracking-wider">Suites</p>
                      <div className="flex items-center justify-center gap-1.5 mt-1 text-[#121212]">
                        <BedDouble size={16} className="text-[#d4af37]" />
                        <span className="font-semibold">{property.beds} Bedrooms</span>
                      </div>
                    </div>
                    <div className="text-center border-x border-[#e5e0d8]">
                      <p className="text-[10px] uppercase font-sans text-gray-400 tracking-wider">Baths</p>
                      <div className="flex items-center justify-center gap-1.5 mt-1 text-[#121212]">
                        <Bath size={16} className="text-[#d4af37]" />
                        <span className="font-semibold">{property.baths} Baths</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] uppercase font-sans text-gray-400 tracking-wider">Estate Area</p>
                      <div className="flex items-center justify-center gap-1.5 mt-1 text-[#121212]">
                        <Maximize2 size={16} className="text-[#d4af37]" />
                        <span className="font-semibold">{property.sqft.toLocaleString()} Sq.Ft</span>
                      </div>
                    </div>
                  </div>

                  {/* Narrative story */}
                  <div>
                    <h3 className="text-lg font-serif italic text-gray-800 tracking-wide font-medium">The Narrative</h3>
                    <p className="mt-3 text-gray-600 font-sans leading-relaxed text-sm antialiased">
                      {property.description}
                    </p>
                  </div>

                  {/* Bespoke Key Features list */}
                  <div>
                    <h3 className="text-md uppercase font-sans text-gray-400 tracking-widest mt-6">Amenities & Assets</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                      {property.features.map((feature, i) => (
                        <div key={`${property.id}-fea-${i}`} className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-full bg-[#d4af37]/10 flex items-center justify-center border border-[#d4af37]/20">
                            <Check size={12} className="text-[#d4af37]" />
                          </div>
                          <span className="text-xs font-sans text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Architecture & Engineering Technical specification */}
                  <div>
                    <h3 className="text-md uppercase font-sans text-gray-400 tracking-widest mt-6">Structural Profile</h3>
                    <div className="border border-[#e5e0d8] rounded-lg overflow-hidden mt-4">
                      {Object.entries(property.specs).map(([label, value], idx) => (
                        <div key={label} className={`flex items-center justify-between p-3 text-xs ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                          <span className="font-sans font-medium text-gray-500 uppercase tracking-wider">{label}</span>
                          <span className="font-sans text-right font-semibold text-[#121212]">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column - Luxury value proposition, concierge agent card */}
                <div className="space-y-6">
                  {/* Pricing / Investment details */}
                  <div className="bg-[#121212] text-white p-6 rounded-xl border border-[#d4af37]/30 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#d4af37]/10 rounded-full blur-2xl" />
                    <p className="text-[10px] uppercase font-sans tracking-widest text-[#d4af37]">Acquisition Value</p>
                    <div className="flex items-baseline mt-1 text-[#faf8f2]">
                      <span className="text-3xl md:text-4xl font-serif font-bold text-gold-gradient">
                        ${property.price.toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-xs text-gray-400 font-sans">
                      <span>Est. Prop Tax</span>
                      <span className="text-[#faf8f2]">${Math.round(estimatedTaxes).toLocaleString()}/mo</span>
                    </div>
                    <div className="mt-2 flex justify-between items-center text-xs text-gray-400 font-sans">
                      <span>Association Fee</span>
                      <span className="text-[#faf8f2]">${estimatedHOA.toLocaleString()}/mo</span>
                    </div>
                    <div className="mt-2 flex justify-between items-center text-xs text-gray-400 font-sans">
                      <span>Average Down Payment</span>
                      <span className="text-[#faf8f2]">${downPaymentValue.toLocaleString()} ({downPaymentPct}%)</span>
                    </div>

                    <button
                      onClick={() => setActiveTab('schedule')}
                      className="w-full mt-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#b89047] hover:from-white hover:to-white text-black font-semibold font-sans text-xs uppercase tracking-widest rounded-lg transition-all shadow-lg shadow-[#d4af37]/10"
                    >
                      Acquire Assets Now
                    </button>
                  </div>

                  {/* Certified Agent Recommendation */}
                  <div className="bg-white p-6 rounded-xl border border-[#e5e0d8] flex flex-col items-center text-center">
                    <p className="text-[10px] uppercase font-sans tracking-widest text-gray-400">Exclusive Curator</p>
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#d4af37]/40 mt-3 shadow-md">
                      <img src={assignedAgent.image} alt={assignedAgent.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <h4 className="font-serif text-[#121212] font-semibold text-lg mt-3">{assignedAgent.name}</h4>
                    <p className="text-xs text-gray-400 font-sans mt-0.5">{assignedAgent.role}</p>

                    <div className="p-3 bg-[#fbfaf8] border border-[#e5e0d8] rounded-lg mt-4 w-full">
                      <p className="text-[11px] font-sans text-gray-500 leading-relaxed italic">
                        "{assignedAgent.bio.substring(0, 110)}..."
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-gray-100 w-full text-xs font-sans text-left">
                      <div>
                        <span className="text-gray-400">Exp:</span> <span className="font-medium text-[#121212]">{assignedAgent.experience}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Sales:</span> <span className="font-medium text-[#121212]">{assignedAgent.salesVolume}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'calculator' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Sliders Input Panel */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Calculator className="text-[#d4af37]" />
                    <h3 className="text-xl font-serif text-[#121212] font-medium">Bespoke Financing Config</h3>
                  </div>

                  {/* Down Payment slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-sans font-medium text-gray-700">
                      <span>Down Payment: {downPaymentPct}%</span>
                      <span>${downPaymentValue.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="80"
                      step="5"
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                      className="w-full accent-[#d4af37] cursor-pointer"
                    />
                    <p className="text-[10px] text-gray-400">Typically 20% down payment is required for luxury assets.</p>
                  </div>

                  {/* Interest rate slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-sans font-medium text-gray-700">
                      <span>Luxury Interest Rate: {interestRate}%</span>
                      <span>Fixed</span>
                    </div>
                    <input
                      type="range"
                      min="3.5"
                      max="10.0"
                      step="0.125"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full accent-[#d4af37] cursor-pointer"
                    />
                    <p className="text-[10px] text-gray-400">Interim private bank elite borrower index.</p>
                  </div>

                  {/* Loan terms selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-sans font-medium text-gray-700 block">Amortization Period</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[15, 20, 30].map((term) => (
                        <button
                          key={`term-${term}`}
                          onClick={() => setLoanTerm(term)}
                          className={`py-2 px-4 rounded-lg text-xs font-sans font-semibold border transition-all cursor-pointer ${
                            loanTerm === term
                              ? 'bg-[#121212] border-transparent text-white'
                              : 'bg-white border-[#e5e0d8] text-[#121212] hover:bg-gray-50'
                          }`}
                        >
                          {term} Years
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Monthly Breakdowns panel */}
                <div className="bg-white p-6 rounded-xl border border-[#e5e0d8] flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] uppercase font-sans tracking-widest text-[#d4af37]">Amortized Monthly Outflow</p>
                    <div className="text-4xl font-serif font-bold text-[#121212] mt-2 text-gold-gradient">
                      ${Math.round(totalMonthlyPayment).toLocaleString()}/mo
                    </div>

                    <div className="space-y-3 mt-6 pt-4 border-t border-gray-100 text-xs text-gray-600 font-sans">
                      <div className="flex justify-between items-center">
                        <span>Principal & Interest Amortization</span>
                        <span className="font-semibold text-[#121212]">${Math.round(monthlyMortgage).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Estimated Sovereign Property Tax (1.2%)</span>
                        <span className="font-semibold text-[#121212]">${Math.round(estimatedTaxes).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Bespoke Asset Comprehensive Insurance</span>
                        <span className="font-semibold text-[#121212]">${Math.round(estimatedInsurance).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Homeowners Association & Protection Dues</span>
                        <span className="font-semibold text-[#121212]">${estimatedHOA.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#fbfaf8] p-4 rounded-lg border border-[#e5e0d8]/50 mt-6 flex items-start gap-3">
                    <ShieldCheck className="text-[#d4af37] shrink-0 mt-0.5" size={16} />
                    <p className="text-[11px] font-sans text-gray-400 leading-normal">
                      Rates displayed reflect private high-net-worth portfolio asset financing. Consult with our elite in-house private bankers to design a collateral-backed customized loan layout.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'schedule' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Private Viewing Form */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="text-[#d4af37]" />
                    <h3 className="text-xl font-serif text-[#121212] font-medium">Reserve Private Concierge Tour</h3>
                  </div>

                  {scheduleStatus === 'success' ? (
                    <div className="bg-[#faf8f2] border border-[#d4af37]/30 p-8 rounded-xl text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-[#d4af37]/10 flex items-center justify-center mx-auto border border-[#d4af37]/30">
                        <Check className="text-[#d4af37]" />
                      </div>
                      <h4 className="font-serif text-[#121212] text-lg font-bold">Reservation Proposal Registered</h4>
                      <p className="text-xs font-sans text-gray-500 leading-relaxed max-w-sm mx-auto">
                        An elite agent assistant from Sasha Sterling\'s wing will reach out to you within 30 minutes to confirm luxury transport logistics and verify your credential profile.
                      </p>
                      <div className="pt-4 text-xs font-sans text-left space-y-2 bg-white p-4 rounded-lg border border-gray-100">
                        <p><strong className="text-gray-500">Scheduled Date:</strong> <span className="text-[#121212] font-medium">{selectedDate}</span></p>
                        <p><strong className="text-gray-500">Scheduled Time Slot:</strong> <span className="text-[#121212] font-medium">{selectedTime}</span></p>
                        <p><strong className="text-gray-500">Logistics Transport:</strong> <span className="text-[#121212] font-medium">{tourType} Service</span></p>
                      </div>
                      <button
                        onClick={() => setScheduleStatus('idle')}
                        className="py-2 px-4 bg-black text-white rounded text-xs tracking-widest uppercase mt-4 hover:bg-[#d4af37] transition-all"
                      >
                        Adjust Schedule
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleScheduleSubmit} className="space-y-4 text-xs font-sans">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-500 uppercase tracking-wider mb-2 font-medium">Desired Date</label>
                          <input
                            type="date"
                            required
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="w-full bg-white border border-[#e5e0d8] rounded-lg p-3 outline-none focus:border-[#d4af37] transition-all bg-none"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-500 uppercase tracking-wider mb-2 font-medium">Preferred Hour</label>
                          <select
                            required
                            value={selectedTime}
                            onChange={(e) => setSelectedTime(e.target.value)}
                            className="w-full bg-white border border-[#e5e0d8] rounded-lg p-3 outline-none focus:border-[#d4af37] transition-all"
                          >
                            <option value="">Select Time Slot</option>
                            <option value="09:00 AM">09:00 AM (Sunrise Light)</option>
                            <option value="11:30 AM">11:30 AM (Midday Splendor)</option>
                            <option value="02:30 PM">02:30 PM (Mid-Afternoon)</option>
                            <option value="05:30 PM">05:30 PM (Golden hour spotlight)</option>
                            <option value="08:00 PM">08:00 PM (Nighttime illuminations)</option>
                          </select>
                        </div>
                      </div>

                      {/* Transport service types */}
                      <div>
                        <label className="block text-gray-500 uppercase tracking-wider mb-2 font-medium">Chauffeured Transport & Security</label>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { name: 'Standard', desc: 'Secure SUV Pick-up' },
                            { name: 'Chauffeured', desc: 'Armored Maybach' },
                            { name: 'Helicopter', desc: 'Direct Heli landing' },
                          ].map((t) => (
                            <button
                              key={t.name}
                              type="button"
                              onClick={() => setTourType(t.name as any)}
                              className={`p-3 rounded-lg border text-left transition-all flex flex-col justify-between h-20 ${
                                tourType === t.name
                                  ? 'bg-[#121212] border-transparent text-white'
                                  : 'bg-white border-[#e5e0d8] text-[#121212] hover:bg-gray-50'
                              }`}
                            >
                              <span className="font-semibold block">{t.name}</span>
                              <span className={`text-[9px] block ${tourType === t.name ? 'text-gray-400' : 'text-gray-400'}`}>{t.desc}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-500 uppercase tracking-wider mb-2 font-medium">Your Full Name</label>
                          <input
                            type="text"
                            placeholder="Lord / Lady / Curator"
                            required
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            className="w-full bg-white border border-[#e5e0d8] rounded-lg p-3 outline-none focus:border-[#d4af37] transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-500 uppercase tracking-wider mb-2 font-medium">Your Private Email</label>
                          <input
                            type="email"
                            placeholder="client@sovereign.com"
                            required
                            value={clientEmail}
                            onChange={(e) => setClientEmail(e.target.value)}
                            className="w-full bg-white border border-[#e5e0d8] rounded-lg p-3 outline-none focus:border-[#d4af37] transition-all"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={scheduleStatus === 'submitting'}
                        className="w-full py-4 bg-gradient-to-r from-[#d4af37] to-[#b89047] hover:from-black hover:to-black text-black hover:text-white font-semibold uppercase tracking-widest text-[11px] rounded-lg transition-all shadow-md mt-4"
                      >
                        {scheduleStatus === 'submitting' ? 'Awaiting VIP Registry Securing...' : 'Establish Diplomatic Appointment'}
                      </button>
                    </form>
                  )}
                </div>

                {/* Left side details */}
                <div className="bg-[#121212] text-[#faf8f2] p-6 rounded-xl flex flex-col justify-between border border-[#e5e0d8]/10">
                  <div className="space-y-4">
                    <p className="text-[10px] uppercase font-sans tracking-widest text-[#d4af37]">VIP Charter Guarantee</p>
                    <h4 className="font-serif text-lg font-medium">Guaranteed Executive Security</h4>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans mt-2">
                      Luxe Estates provides executive-tier diplomatic protection and full non-disclosure guarantees. Your physical path, helipad, and ground transport logs are completely firewalled and deleted after delivery.
                    </p>
                    
                    <ul className="space-y-3 pt-4 border-t border-white/10 text-xs text-gray-400 font-sans">
                      <li className="flex gap-2 items-center">
                        <Check size={14} className="text-[#d4af37]" /> Full active non-disclosure protocol (NDA template auto-ready)
                      </li>
                      <li className="flex gap-2 items-center">
                        <Check size={14} className="text-[#d4af37]" /> FAA approved direct-landing clearance for heliports
                      </li>
                      <li className="flex gap-2 items-center">
                        <Check size={14} className="text-[#d4af37]" /> Pre-verified private wealth accreditation paths
                      </li>
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-white/10 mt-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20">
                      <img src={assignedAgent.image} alt={assignedAgent.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h5 className="text-xs font-semibold text-white">{assignedAgent.name}</h5>
                      <span className="text-[10px] text-gray-400 uppercase tracking-wider">{assignedAgent.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
