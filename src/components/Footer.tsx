import React, { useState } from 'react';
import { Mail, Phone, MapPin, Sparkles, Send, Check } from 'lucide-react';

interface FooterProps {
  onPageChange: (page: string) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="bg-black text-[#faf8f2] border-t border-[#e5e0d8]/10 font-sans" id="luxe-footer">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        {/* Top Panel - Newsletter and Brand */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-16 border-b border-[#e5e0d8]/10 items-center">
          <div className="space-y-4">
            <div className="flex items-center gap-1">
              <Sparkles className="text-[#d4af37]" size={16} />
              <p className="text-xs uppercase tracking-[0.2em] font-medium text-[#d4af37]">VIP Catalog Club</p>
            </div>
            <h3 className="text-2xl md:text-3xl font-serif font-light leading-snug">
              Secure early access to off-market architectural masterworks.
            </h3>
            <p className="text-sm text-gray-400 leading-normal max-w-lg">
              Receive confidential briefings regarding unreleased estates, private bank collections, and structural blueprints before external listings open.
            </p>
          </div>

          <div className="bg-[#121212] p-6 rounded-xl border border-white/5 relative overflow-hidden">
            {subscribed ? (
              <div className="text-center py-4 space-y-2">
                <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center mx-auto border border-[#d4af37]/20">
                  <Check className="text-[#d4af37]" />
                </div>
                <h4 className="font-serif text-[#faf8f2] text-sm font-semibold">confidential briefing secure</h4>
                <p className="text-xs text-gray-500">Your email has been added to our private ledger index.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <label className="text-xs uppercase tracking-widest text-gray-400 font-semibold block">Confidential Email Address</label>
                <div className="flex border border-white/10 rounded overflow-hidden bg-black/50 focus-within:border-[#d4af37] transition-colors">
                  <span className="p-3 text-gray-500"><Mail size={16} /></span>
                  <input
                    type="email"
                    required
                    placeholder="client@sovereign.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 bg-transparent border-none py-3 px-1 outline-none text-sm text-[#faf8f2]"
                  />
                  <button
                    type="submit"
                    className="bg-[#d4af37] text-black px-6 hover:bg-white transition-colors duration-300 font-bold uppercase text-xs tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    <span> ब्रीफ</span>
                    <Send size={12} />
                  </button>
                </div>
                <span className="text-[10px] text-gray-500 block leading-tight">
                  By joining, you agree to our confidential handling protocol rules.
                </span>
              </form>
            )}
          </div>
        </div>

        {/* Middle Panel - Office locations & structural links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Column 1: Offices */}
          <div className="space-y-4">
            <h4 className="font-serif font-semibold text-lg uppercase tracking-wider text-[#d4af37]">Office Locations</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex gap-2.5 items-start">
                <MapPin size={16} className="text-[#d4af37] shrink-0 mt-0.5" />
                <span>
                  <strong>Beverly Hills:</strong><br />
                  9665 Wilshire Blvd, Suite 100<br />
                  Beverly Hills, CA 90212
                </span>
              </div>
              <div className="flex gap-2.5 items-start pt-2">
                <MapPin size={16} className="text-[#d4af37] shrink-0 mt-0.5" />
                <span>
                  <strong>Manhattan:</strong><br />
                  450 Park Avenue, Floor 14<br />
                  New York, NY 10022
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif font-semibold text-lg uppercase tracking-wider text-[#d4af37]">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400 font-medium">
              <li><button onClick={() => onPageChange('home')} className="hover:text-white transition-colors cursor-pointer text-left">The Estate Lounge</button></li>
              <li><button onClick={() => onPageChange('properties')} className="hover:text-white transition-colors cursor-pointer text-left">Exquisite Listings</button></li>
              <li><button onClick={() => onPageChange('agents')} className="hover:text-white transition-colors cursor-pointer text-left">Bespoke Advising</button></li>
              <li><button onClick={() => onPageChange('gallery')} className="hover:text-white transition-colors cursor-pointer text-left">Visual Vault</button></li>
              <li><button onClick={() => onPageChange('contact')} className="hover:text-white transition-colors cursor-pointer text-left">Register Intent</button></li>
            </ul>
          </div>

          {/* Column 3: Specialties */}
          <div className="space-y-4">
            <h4 className="font-serif font-semibold text-lg uppercase tracking-wider text-[#d4af37]">Specialties</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-[#d4af37] transition-colors">Coastal Cantilever Villas</li>
              <li className="hover:text-[#d4af37] transition-colors">Obsidian Brutalist Mansions</li>
              <li className="hover:text-[#d4af37] transition-colors">Penthouse Duplex Lodges</li>
              <li className="hover:text-[#d4af37] transition-colors">Historic Châteaux Restorations</li>
              <li className="hover:text-[#d4af37] transition-colors">Off-market Hidden Sanctuary Assets</li>
            </ul>
          </div>

          {/* Column 4: Signature / Contacts */}
          <div className="space-y-4">
            <h4 className="font-serif font-semibold text-lg uppercase tracking-wider text-[#d4af37]">Advisory Line</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <div className="flex gap-2 items-center">
                <Phone size={14} className="text-[#d4af37]" />
                <span>+1 (310) 555-0100 (Direct)</span>
              </div>
              <div className="flex gap-2 items-center">
                <Mail size={14} className="text-[#d4af37]" />
                <span> concierge@luxeestates.com</span>
              </div>
              <div className="p-4 bg-[#121212] border border-white/5 rounded-lg text-xs leading-relaxed italic text-gray-400">
                "Our client lists remain completely sealed and vaultsecured. All operations remain strictly private."
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & disclosures */}
        <div className="pt-8 border-t border-[#e5e0d8]/10 text-xs text-gray-500 font-sans flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            &copy; {new Date().getFullYear()} Luxe Estates Worldwide. All Rights Reserved. Sotheby\'s Realty Strategic Partner.
          </div>
          <div className="flex gap-6">
            <span className="hover:underline cursor-pointer">Confidentiality Protocol</span>
            <span className="hover:underline cursor-pointer">Regulatory License Info</span>
            <span className="hover:underline cursor-pointer">Sovereign Protection Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
