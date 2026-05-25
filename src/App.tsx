import React, { useState, useEffect, useRef } from 'react';
import { 
  Building2, 
  MapPin, 
  Maximize2, 
  BedDouble, 
  Bath, 
  Search, 
  SlidersHorizontal, 
  ArrowUpRight, 
  Calendar, 
  User, 
  MessageSquare, 
  Layers, 
  Compass, 
  X, 
  Check, 
  ChevronRight, 
  ChevronLeft,
  Tv,
  Phone,
  Send,
  Zap,
  DollarSign
} from 'lucide-react';

// ==========================================
// LUXURY REAL ESTATE DATA STRUCTURES
// ==========================================

export interface Property {
  id: number;
  title: string;
  type: 'Estate' | 'Penthouse' | 'Chalet' | 'Pavilion';
  location: 'Malibu' | 'Aspen' | 'Miami' | 'Kyoto';
  price: number; // in Millions USD
  area: number; // sq ft
  bedrooms: number;
  bathrooms: number;
  yearBuilt: number;
  coordinates: string;
  architect: string;
  description: string;
  images: string[];
  features: string[];
  materials: string[];
  agentId: number;
}

export interface Agent {
  id: number;
  name: string;
  title: string;
  experience: string;
  volume: string;
  bio: string;
  image: string;
  phone: string;
  email: string;
}

const PROPERTIES_DATA: Property[] = [
  {
    id: 1,
    title: "THE OBSIDIAN CANYON",
    type: "Estate",
    location: "Malibu",
    price: 42.5,
    area: 14200,
    bedrooms: 6,
    bathrooms: 8,
    yearBuilt: 2025,
    coordinates: "34.0259° N, 118.7798° W",
    architect: "Studio Brutalique",
    description: "A monolithic raw-concrete masterpiece sliced cleanly into the Malibu ridge. Features pristine ocean cantilevers, suspended black volcanic glass infinity pools, and fire-treated basalt facades.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80"
    ],
    features: ["Cantilevered Sky Pool", "Private Helipad Hub", "Subterranean Cinema Vault", "Co-axial Desalination Unit", "Wellness Obsidian Spa"],
    materials: ["Cured Raw Concrete", "Acid-Etched Basalt Wood", "Low-Iron Premium Glass", "Molten Bronze Ribbing"],
    agentId: 1
  },
  {
    id: 2,
    title: "KINETIC GLASS SUITE",
    type: "Penthouse",
    location: "Miami",
    price: 29.8,
    area: 8500,
    bedrooms: 4,
    bathrooms: 5,
    yearBuilt: 2024,
    coordinates: "25.7617° N, 80.1918° W",
    architect: "Bespoke Spatial Systems",
    description: "Hovering 60 levels above Biscayne Bay, this premium penthouse utilizes smart glass panels that tint dynamically based on solar angles and atmospheric pressure.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
    ],
    features: ["360° Skydeck Platform", "Saltwater Living Core", "Pneumatic Glass Elevator", "Hidden Storage Chamber"],
    materials: ["Electrochromic Glass", "Eased Gold Statuario Marble", "Brushed Brass Ribs", "Blackened Titanium"],
    agentId: 3
  },
  {
    id: 3,
    title: "ALTITUDE CHALET ENIGMA",
    type: "Chalet",
    location: "Aspen",
    price: 38.0,
    area: 11800,
    bedrooms: 5,
    bathrooms: 7,
    yearBuilt: 2026,
    coordinates: "39.1911° N, 106.8175° W",
    architect: "A_Line Alpine Studio",
    description: "An angled chalet projecting from Aspen's highest residential summit. Zero-carbon thermal loops heat the custom dark terrazzo flooring directly beneath hand-planed timbers.",
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
    ],
    features: ["Direct Ski-Out Access", "Thermal Perimeter Floors", "Cryogenic Cooling Room", "Meteorite Fire Crucible"],
    materials: ["Volcanic Dark Slabs", "Brushed Titanium Framing", "Reclaimed Barn Timber", "Weathered Zinc Core"],
    agentId: 2
  },
  {
    id: 4,
    title: "KYOTO WATER PAVILION",
    type: "Pavilion",
    location: "Kyoto",
    price: 18.5,
    area: 6200,
    bedrooms: 3,
    bathrooms: 4,
    yearBuilt: 2023,
    coordinates: "35.0116° N, 135.7681° E",
    architect: "Sato Minimalists",
    description: "A weightless pavilion floats over mirror-like koi ponds, aligned symmetrically to Kyoto's seasonal wind currents. Entirely constructed with pure interlocking timber jointing.",
    images: [
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    features: ["Acoustic Floating Pod", "Interlocking No-Nail System", "Active Spring Onsen", "Co-axial Gravel Garden"],
    materials: ["Centennial Hinoki Wood", "Hand-Rolled Carbon Plaster", "Translucent Washi Sheets", "Basalt River Stones"],
    agentId: 1
  },
  {
    id: 5,
    title: "THE APEX MONOLITH",
    type: "Estate",
    location: "Miami",
    price: 52.0,
    area: 17500,
    bedrooms: 7,
    bathrooms: 9,
    yearBuilt: 2026,
    coordinates: "25.7877° N, 80.1304° W",
    architect: "Studio Brutalique",
    description: "Our crown asset on Florida's coast. Suspended glass stairwells hover above double-height tropical gardens, structured with pristine steel fins that mimic megayacht hulls.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
    ],
    features: ["Superyacht Dock Station", "Hydraulic Sinking Walls", "Cascade Roof Pool System", "Glass elevator Capsule"],
    materials: ["Crystalline Travertine", "Varnished Teak Core", "Structural Shell Marine Steel", "Solar Optic Panels"],
    agentId: 3
  }
];

const AGENTS_DATA: Agent[] = [
  {
    id: 1,
    name: "SOPHIA STIRLING",
    title: "Global Acquisitions Principal",
    experience: "14 Years",
    volume: "$240M Active",
    bio: "Exclusively advising ultra-high-net-worth portfolios across coastal Malibu and international waterlines. Renowned for off-market negotiation and absolute financial discretion.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    phone: "+1 (310) 902-8822",
    email: "s.stirling@luxeestates.com"
  },
  {
    id: 2,
    name: "MARCUS VANCE",
    title: "Senior Architectural Valuer",
    experience: "18 Years",
    volume: "$195M Active",
    bio: "Marcus fuses structural architectural design experience with legacy land trust strategy to manage mountaintop acquisition and secure estate expansions globally.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    phone: "+1 (970) 512-7010",
    email: "m.vance@luxeestates.com"
  },
  {
    id: 3,
    name: "ELENA ROSTOVA",
    title: "High-Net-Worth Advisory Lead",
    experience: "11 Years",
    volume: "$310M Active",
    bio: "Elena focuses on heritage estates, private high-rise penthouses, and sanctuary compounds for select family offices, breaking quarterly sales records across North America.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    phone: "+1 (305) 714-3030",
    email: "e.rostova@luxeestates.com"
  }
];

// ==========================================
// IMAGE REVEAL COMPONENT
// ==========================================

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
}

const ImageReveal: React.FC<ImageRevealProps> = ({ src, alt, className = "", delay = 100 }) => {
  const [revealed, setRevealed] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setRevealed(true);
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [delay]);

  return (
    <div ref={elementRef} className={`relative overflow-hidden ${className}`}>
      {/* Wipe element overlay */}
      <div 
        className={`absolute inset-0 bg-brand z-10 origin-right transition-transform duration-[1000ms] cubic-bezier(0.77, 0, 0.175, 1)`}
        style={{ transform: revealed ? 'scaleX(0)' : 'scaleX(1)' }}
      />
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-all duration-[1400ms] cubic-bezier(0.16, 1, 0.3, 1) ${
          revealed ? 'scale-100 opacity-100' : 'scale-[1.12] opacity-0'
        }`}
      />
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'properties' | 'agents' | 'gallery' | 'contact'>('home');
  const [scrollY, setScrollY] = useState(0);

  // Property Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [locationFilter, setLocationFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [priceFilter, setPriceFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'area-desc'>('price-desc');

  // Popup Modals
  const [selectedPropertyId, setSelectedPropertyId] = useState<number | null>(null);
  const [galleryLightboxIndex, setGalleryLightboxIndex] = useState<number | null>(null);
  const [activeGalleryType, setActiveGalleryType] = useState<string>('All');
  const [coordinatePoint, setCoordinatePoint] = useState({ x: 0, y: 0, hover: false });

  // Tour Booking State inside modal
  const [tourDate, setTourDate] = useState('');
  const [chauffeurOption, setChauffeurOption] = useState('Obsidian Maybach');
  const [tourBooked, setTourBooked] = useState(false);
  const [calculatorInputs, setCalculatorInputs] = useState({ downPaymentPercent: 20, interestRate: 5.5, termYears: 30 });

  // Interactive AI Agent Chat within modal
  const [chatMessages, setChatMessages] = useState<{sender: 'user'|'agent', text: string}[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isAgentTyping, setIsAgentTyping] = useState(false);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '', jetRequest: false });
  const [contactLogs, setContactLogs] = useState<string[]>([]);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Radar pointer coordinates on Contact Map
  const [radarAngle, setRadarAngle] = useState(0);
  const [radarPing, setRadarPing] = useState(false);

  // Read scroll values for Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update Contact Satellite Radar Rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarAngle(prev => (prev + 3) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  // Automatically trigger radar flash
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarPing(true);
      setTimeout(() => setRadarPing(false), 1200);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Filter properties based on values
  const filteredProperties = PROPERTIES_DATA.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.architect.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLocation = locationFilter === 'All' || p.location === locationFilter;
    const matchesType = typeFilter === 'All' || p.type === typeFilter;
    
    let matchesPrice = true;
    if (priceFilter === 'Tier-I (Under $15M)') {
      matchesPrice = p.price < 15;
    } else if (priceFilter === 'Tier-II ($15M - $30M)') {
      matchesPrice = p.price >= 15 && p.price <= 30;
    } else if (priceFilter === 'Tier-III ($30M+)') {
      matchesPrice = p.price > 30;
    }

    return matchesSearch && matchesLocation && matchesType && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'area-desc') return b.area - a.area;
    return 0;
  });

  // Calculate Mortgage values inside model
  const activeProperty = PROPERTIES_DATA.find(p => p.id === selectedPropertyId);
  const calculatedMortgage = (() => {
    if (!activeProperty) return { principal: 0, monthly: 0 };
    const priceUSD = activeProperty.price * 1000000;
    const downPayment = (calculatorInputs.downPaymentPercent / 100) * priceUSD;
    const loanAmount = priceUSD - downPayment;
    const monthlyRate = (calculatorInputs.interestRate / 100) / 12;
    const totalMonths = calculatorInputs.termYears * 12;
    
    let monthlyPayment = 0;
    if (monthlyRate === 0) {
      monthlyPayment = loanAmount / totalMonths;
    } else {
      monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }
    
    return {
      principal: loanAmount,
      monthly: Math.round(monthlyPayment)
    };
  })();

  // Trigger simulated Agent reply
  const handleSendAgentMessage = () => {
    if (!chatInput.trim() || !activeProperty) return;
    const agent = AGENTS_DATA.find(a => a.id === activeProperty.agentId) || AGENTS_DATA[0];
    const userMsg = chatInput.trim();
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setIsAgentTyping(true);

    setTimeout(() => {
      let agentReply = "";
      const lower = userMsg.toLowerCase();
      if (lower.includes('price') || lower.includes('cost') || lower.includes('finance')) {
        agentReply = `Regarding ${activeProperty.title}, we are accepting non-contingent structural offers starting at $${activeProperty.price}M. I can draft the escrow terms with our compliance office immediately.`;
      } else if (lower.includes('visit') || lower.includes('tour') || lower.includes('see')) {
        agentReply = "I have cleared my schedule to arrange a private site tour. Let me know if you would like me to coordinate helicopter scouting or a secured chauffeur.";
      } else if (lower.includes('material') || lower.includes('architect') || lower.includes('built')) {
        agentReply = `Our collaborative work with ${activeProperty.architect} showcases gorgeous ${activeProperty.materials.slice(0, 2).join(' and ')}. Every element has been structurally stress-tested to last centuries rooms.`;
      } else {
        agentReply = `Thank you for expressing interest in ${activeProperty.title}. Our office manages this private holding directly. Would you like a private review of the secure architectural blueprints?`;
      }
      setChatMessages(prev => [...prev, { sender: 'agent', text: agentReply }]);
      setIsAgentTyping(false);
    }, 1200);
  };

  // Pre-seed agent messages whenever property changes
  useEffect(() => {
    if (activeProperty) {
      const agent = AGENTS_DATA.find(a => a.id === activeProperty.agentId) || AGENTS_DATA[0];
      setChatMessages([
        { 
          sender: 'agent', 
          text: `Welcome to the secure server console for ${activeProperty.title}. I am ${agent.name}, the principal broker. How may I clarify the structural design or acquisitions sequence?` 
        }
      ]);
      setTourBooked(false);
    }
  }, [selectedPropertyId]);

  // Gallery Images List
  const galleryItems = [
    { id: 1, type: "Modernist", title: "Cantilevered Pools", location: "Malibu Ridge", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
    { id: 2, type: "Minimalist", title: "Mirror Pond Axis", location: "Kyoto Sanctuary", img: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80" },
    { id: 3, type: "Interior", title: "Obsidian Bathroom Suite", location: "Malibu Cliff", img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80" },
    { id: 4, type: "Structure", title: "Brutalist Ribbing", location: "Miami Apex", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" },
    { id: 5, type: "Interior", title: "Warm Timbers Hearth", location: "Aspen Peak", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80" },
    { id: 6, type: "Minimalist", title: "Hinoki Entryway", location: "Kyoto Floating", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80" },
    { id: 7, type: "Modernist", title: "Heliport Structural Platform", location: "Atlantic Oceanfront", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" },
    { id: 8, type: "Structure", title: "Angled Cladding", location: "Aspen Enigma", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" }
  ];

  const filteredGallery = activeGalleryType === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.type === activeGalleryType);

  // Gallery Interactive Coordinates Meter
  const handleGalleryMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xCoord = Math.round(e.clientX - rect.left);
    const yCoord = Math.round(e.clientY - rect.top);
    setCoordinatePoint({ x: xCoord, y: yCoord, hover: true });
  };

  // Submit Contact Form
  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    setContactLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] SYNCHRONIZING SECURE TUNNEL...`]);
    
    setTimeout(() => {
      setContactLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] STRUCTURAL ARCHIVE: TRANSMITTING CLIENT INFO...`]);
    }, 450);

    setTimeout(() => {
      setContactLogs(prev => [
        ...prev, 
        `[${new Date().toLocaleTimeString()}] COMPLETED. COORDINATES ROUTED. AGENT ALERTS DISPATCHED.`
      ]);
      setContactSubmitted(true);
    }, 1300);
  };

  return (
    <div id="app-container" className="flex flex-col min-h-screen bg-[#0A0A0A] text-[#F5F5F5] select-none architecture-grid">
      
      {/* ==========================================
          LUXURY NAVIGATION PROTOCOL SECTION
          ========================================== */}
      <header id="main-header" className="sticky top-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 px-6 py-4 md:px-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          <div className="flex flex-col gap-0.5 cursor-pointer" onClick={() => setActiveTab('home')}>
            <span className="text-[9px] uppercase tracking-[0.3em] text-brand font-bold">Haute Architecture</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl md:text-2xl font-black uppercase tracking-tight font-display text-white">LUXE ESTATES</span>
              <span className="text-[10px] font-mono text-brand font-bold bg-brand/10 border border-brand/20 px-1 rounded-sm">V.04 EVOLUTION</span>
            </div>
          </div>

          <nav id="navbar" className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wider">
            {(['home', 'properties', 'agents', 'gallery', 'contact'] as const).map((tab) => (
              <button
                key={tab}
                id={`nav-${tab}`}
                onClick={() => {
                  setActiveTab(tab);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`uppercase py-2 border-b-2 transition-all ${
                  activeTab === tab 
                    ? 'text-brand border-brand font-bold glow-text' 
                    : 'text-white/60 border-transparent hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              id="header-cta-properties"
              onClick={() => {
                setActiveTab('properties');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs uppercase font-mono bg-brand text-black hover:bg-black hover:text-brand border border-brand transition-all flex items-center gap-1 bg-opacity-100 p-2 md:px-4 md:py-2.5 rounded-xs font-bold"
            >
              <span>Explore Assets</span>
              <ArrowUpRight size={13} strokeWidth={2.5} />
            </button>
            
            {/* Mobile menu indicator */}
            <div className="md:hidden flex flex-col gap-1 w-6 h-4 cursor-pointer justify-between z-50 text-white" onClick={() => setShowFilters(!showFilters)}>
              <span className="h-[2px] bg-white w-full"></span>
              <span className="h-[2px] bg-brand w-full"></span>
              <span className="h-[2px] bg-white w-full"></span>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {showFilters && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#0A0A0A] border-b border-white/10 p-6 flex flex-col gap-4 z-50 font-mono text-sm">
            {(['home', 'properties', 'agents', 'gallery', 'contact'] as const).map((tab) => (
              <button
                key={tab}
                id={`mob-nav-${tab}`}
                onClick={() => {
                  setActiveTab(tab);
                  setShowFilters(false);
                }}
                className={`text-left uppercase py-2 border-b border-white/5 ${
                  activeTab === tab ? 'text-brand font-bold' : 'text-white/60'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ==========================================
          PAGES WRAPPER
          ========================================== */}
      <main className="flex-grow">
        
        {/* ==========================================
            TAB: HOME PAGE
            ========================================== */}
        {activeTab === 'home' && (
          <div id="home-page-content" className="relative flex flex-col">
            
            {/* Parallax Hero Arena */}
            <section className="relative h-[90vh] md:h-screen w-full overflow-hidden flex items-center justify-center">
              
              {/* Parallax Background Layer */}
              <div 
                className="absolute inset-0 transition-transform ease-out duration-75 scale-105 pointer-events-none"
                style={{ 
                  transform: `translateY(${scrollY * 0.4}px)`,
                  backgroundImage: `linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.9) 100%), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=95')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />

              <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_30%,#0A0A0A_85%] opacity-90 pointer-events-none" />

              {/* Mega Typography Block */}
              <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex items-center gap-2 mb-4 bg-brand-dim border border-brand/20 px-3 py-1 text-xs font-mono text-brand">
                  <Zap size={12} className="animate-pulse text-brand" />
                  <span>SYSTEM PROTOCOL EVOLUTION v.04</span>
                </div>

                <h1 className="text-[72px] sm:text-[100px] md:text-[150px] font-black leading-[0.85] uppercase tracking-tighter mb-4 text-white font-display select-none">
                  VELOCITY<br/>
                  <span className="text-brand italic font-light lowercase">of</span> STONE
                </h1>

                <p className="text-sm md:text-lg max-w-xl text-[#D5D5D7] leading-relaxed font-light font-sans mb-8">
                  Presenting pristine computational architectural models designed for unmatched serenity and severe spatial geometry. Select high-fashion carbon-cured villas built into coastal horizons.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  <button 
                    id="hero-view-portfolio"
                    onClick={() => setActiveTab('properties')}
                    className="group bg-brand text-black px-8 py-4 font-mono text-xs uppercase tracking-widest font-bold hover:bg-white border border-brand hover:border-white transition-all flex items-center justify-center gap-2"
                  >
                    <span>View Private Collection</span>
                    <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                  
                  <button 
                    id="hero-schedule-scout"
                    onClick={() => setActiveTab('contact')}
                    className="bg-transparent text-white border border-white/20 hover:border-brand px-8 py-4 font-mono text-xs uppercase tracking-widest transition-all hover:text-brand"
                  >
                    Schedule Drone Scouting
                  </button>
                </div>
              </div>

              {/* Floating Monospace Coordinates Panel */}
              <div className="absolute bottom-12 right-12 hidden lg:flex flex-col text-right font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                <span>Asset Horizon Core</span>
                <span className="text-sm font-medium text-white font-mono tracking-wider">34.02° N // 118.77° W</span>
                <span className="text-[10px] text-brand font-mono">LATENCY RATIO Avg 0.02ms</span>
              </div>
            </section>

            {/* Quick Metrics Protocol Dock */}
            <section className="bg-brand text-black py-8 px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-6 items-center border-y border-brand/20">
              <div className="text-center md:text-left border-r border-black/10">
                <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">Portfolio Valuation</span>
                <div className="text-3xl md:text-4xl font-black font-display tracking-tight">$3.42 Billion</div>
              </div>
              <div className="text-center md:text-left border-r border-black/10">
                <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">Avg Asset Size</span>
                <div className="text-3xl md:text-4xl font-black font-display tracking-tight">13,500 SQFT</div>
              </div>
              <div className="text-center md:text-left border-r border-black/10">
                <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">Sovereign Regions</span>
                <div className="text-3xl md:text-4xl font-black font-display tracking-tight">4 Global Core</div>
              </div>
              <div className="text-center md:text-left">
                <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">Precision Latency</span>
                <div className="text-3xl md:text-4xl font-black font-display tracking-tight">0.02 MS AVG</div>
              </div>
            </section>

            {/* Curated Statement Section & Image reveal */}
            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-brand text-xs font-mono uppercase tracking-[0.3em] font-bold block mb-4">// HAUTE MANIFESTO //</span>
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 font-display">
                  ARCHITECTURAL SOVEREIGNTY ELIMINATES COMPROMISE.
                </h2>
                
                <p className="text-white/80 font-sans leading-relaxed text-sm md:text-base mb-6 font-light">
                  Our properties are crafted for those who view concrete as sculptured poetry. We do not construct standard shelter, we align physical structures with geographic wind vector matrices, cosmic solstices, and microcrystalline minerals.
                </p>
                
                <div className="font-serif italic text-2xl text-brand-dim/80 border-l border-brand/40 pl-6 py-2 mb-8">
                  \"In deep silence, raw cement speaks the most premium luxury vernacular.\"
                </div>

                <button 
                  id="home-learn-creators"
                  onClick={() => setActiveTab('agents')}
                  className="font-mono text-xs uppercase tracking-widest text-[#F5F5F5] hover:text-brand transition-colors flex items-center gap-2 border border-white/20 hover:border-brand px-6 py-3"
                >
                  <span>Meet Our Architects</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>

              {/* Wipe Image Reveal Example */}
              <div className="relative aspect-square">
                <ImageReveal 
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80" 
                  alt="Minimalist Raw Poolside" 
                  className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-[800ms]"
                />
                <div className="absolute -bottom-6 -left-6 bg-[#121212] border border-white/10 p-6 z-20 max-w-xs font-mono text-[11px] uppercase tracking-wide">
                  <div className="flex items-center gap-1.5 text-brand font-bold mb-2">
                    <Check size={14} />
                    <span>STRESS-PROOF INTEGRITY</span>
                  </div>
                  <span>High-iron composite framing resisting geological tectonic wind forces.</span>
                </div>
              </div>
            </section>

            {/* CURATED FOCUS ASSET */}
            <section className="bg-dark-gray/60 py-24 border-y border-white/5">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-baseline gap-6 mb-16">
                  <div>
                    <span className="text-brand text-xs font-mono uppercase tracking-[0.2em] font-bold block mb-2">HOT LISTING // CURRENT ROTATION</span>
                    <h2 className="text-4xl md:text-6xl font-black uppercase font-display tracking-tighter">FEATURED PIECES</h2>
                  </div>
                  <button 
                    id="home-view-all"
                    onClick={() => setActiveTab('properties')}
                    className="font-mono text-xs uppercase tracking-wider text-brand hover:text-white flex items-center gap-1.5"
                  >
                    <span>View All Listings ({PROPERTIES_DATA.length})</span>
                    <ChevronRight size={14} />
                  </button>
                </div>

                {/* Triple Column Featured Grid with Hover Parallax Zoom */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {PROPERTIES_DATA.slice(0, 3).map((property, idx) => (
                    <div 
                      key={property.id} 
                      className="group bg-[#121212] border border-white/10 rounded-sm overflow-hidden flex flex-col justify-between hover:border-brand/40 transition-all cursor-pointer"
                      onClick={() => {
                        setSelectedPropertyId(property.id);
                      }}
                    >
                      <div className="relative h-72 overflow-hidden">
                        {/* Image Wipe Reveal internally on scroll */}
                        <ImageReveal 
                          src={property.images[0]} 
                          alt={property.title} 
                          className="w-full h-full"
                          delay={idx * 200}
                        />
                        {/* Geographic stamp label */}
                        <div className="absolute top-4 left-4 bg-black/80 font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 text-white border border-white/15 z-20">
                          {property.location}
                        </div>
                        {/* Premium Price Label */}
                        <div className="absolute bottom-4 right-4 bg-brand px-3 py-1 text-black font-mono font-bold text-xs z-20">
                          ${property.price}M
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-[10px] font-mono tracking-widest text-[#8A8A8E] uppercase">{property.architect}</span>
                          <span className="text-[10px] font-mono text-brand font-medium tracking-tight uppercase">{property.type}</span>
                        </div>
                        
                        <h3 className="text-xl font-bold uppercase tracking-tight text-white mb-3 font-display group-hover:text-brand transition-colors">
                          {property.title}
                        </h3>
                        
                        <p className="text-xs text-white/60 mb-6 line-clamp-2">
                          {property.description}
                        </p>

                        <div className="grid grid-cols-3 border-t border-white/10 pt-4 font-mono text-[10px] uppercase text-[#D5D5D7]">
                          <div className="flex items-center gap-1">
                            <Maximize2 size={12} className="text-brand" />
                            <span>{property.area} SQFT</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <BedDouble size={12} className="text-brand" />
                            <span>{property.bedrooms} Beds</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Bath size={12} className="text-brand" />
                            <span>{property.bathrooms} Baths</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>
        )}

        {/* ==========================================
            TAB: PROPERTIES EXPANDED CATALOGUE (with filters)
            ========================================== */}
        {activeTab === 'properties' && (
          <div id="properties-tab-section" className="py-12 max-w-7xl mx-auto px-6">
            
            {/* Header description */}
            <div className="mb-12 border-b border-white/10 pb-12 flex flex-col md:flex-row justify-between items-baseline gap-6">
              <div>
                <span className="text-brand text-xs font-mono uppercase tracking-[0.2em] font-bold block mb-2">// HIGH-FIDELITY SEARCH INDEX //</span>
                <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase font-display text-white">THE ACQUISITIONS</h1>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-mono text-white/40 block">Secured Catalogue size</span>
                <span className="text-lg font-mono text-white font-bold">{filteredProperties.length} OF {PROPERTIES_DATA.length} ROTATIONS</span>
              </div>
            </div>

            {/* Dynamic Search Controller Box */}
            <div className="bg-[#121212] border border-white/10 p-6 rounded-sm mb-12">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-grow w-full">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <input
                    id="property-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by architectural name, architect designer, or target location..."
                    className="w-full bg-[#0A0A0A] border border-white/10 py-3.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-brand font-mono transition-all uppercase placeholder-white/30"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                <div className="flex gap-3 w-full md:w-auto">
                  <button
                    id="toggle-filter-button"
                    onClick={() => setShowFilters(!showFilters)}
                    className={`flex items-center gap-2 font-mono text-xs uppercase px-6 py-4 border transition-all ${
                      showFilters ? 'bg-brand text-black border-brand font-bold' : 'bg-transparent text-white border-white/20 hover:border-brand'
                    }`}
                  >
                    <SlidersHorizontal size={14} />
                    <span>Filter Matrix</span>
                  </button>

                  <select
                    id="property-sort-select"
                    value={sortBy}
                    onChange={(e: any) => setSortBy(e.target.value)}
                    className="bg-[#0A0A0A] border border-white/20 select-none text-white font-mono text-xs uppercase p-3 tracking-wide focus:outline-none focus:border-brand"
                  >
                    <option value="price-desc" className="bg-[#0A0A0A]">Price: High to Low</option>
                    <option value="price-asc" className="bg-[#0A0A0A]">Price: Low to High</option>
                    <option value="area-desc" className="bg-[#0A0A0A]">SqFt: Large to Small</option>
                  </select>
                </div>
              </div>

              {/* Expanding Filter Selection Dashboard */}
              {showFilters && (
                <div id="filter-expandable-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-white/10 animate-fade-in-up">
                  
                  {/* Location Selector */}
                  <div>
                    <label className="block text-[10px] font-mono text-white/40 uppercase tracking-widest mb-2.5">Geographical Sector</label>
                    <div className="flex flex-wrap gap-2">
                      {['All', 'Malibu', 'Aspen', 'Miami', 'Kyoto'].map((loc) => (
                        <button
                          key={loc}
                          onClick={() => setLocationFilter(loc)}
                          className={`font-mono text-xs px-3 py-1.5 border transition-all ${
                            locationFilter === loc 
                              ? 'bg-brand/15 border-brand text-brand font-bold' 
                              : 'border-white/10 hover:border-white/30 text-white/70'
                          }`}
                        >
                          {loc}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Architecture Typology Selector */}
                  <div>
                    <label className="block text-[10px] font-mono text-white/40 uppercase tracking-widest mb-2.5">Structural Form</label>
                    <div className="flex flex-wrap gap-2">
                      {['All', 'Estate', 'Penthouse', 'Chalet', 'Pavilion'].map((type) => (
                        <button
                          key={type}
                          onClick={() => setTypeFilter(type)}
                          className={`font-mono text-xs px-3 py-1.5 border transition-all ${
                            typeFilter === type 
                              ? 'bg-brand/15 border-brand text-brand font-bold' 
                              : 'border-white/10 hover:border-white/30 text-white/70'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Tier Filter */}
                  <div>
                    <label className="block text-[10px] font-mono text-white/40 uppercase tracking-widest mb-2.5">Asset Pricing Spectrum</label>
                    <div className="flex flex-col gap-2">
                      {['All', 'Tier-I (Under $15M)', 'Tier-II ($15M - $30M)', 'Tier-III ($30M+)'].map((tier) => (
                        <button
                          key={tier}
                          onClick={() => setPriceFilter(tier)}
                          className={`font-mono text-xs p-2 text-left border transition-all ${
                            priceFilter === tier 
                              ? 'bg-brand/15 border-brand text-brand font-bold' 
                              : 'border-white/10 hover:border-white/30 text-white/70'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Empty results check */}
            {filteredProperties.length === 0 && (
              <div className="text-center py-24 border border-dashed border-white/10 bg-[#121212]">
                <span className="text-brand font-mono text-4xl block mb-4">⊙ ZERO MATRIX CHANNELS MATCHED</span>
                <p className="text-white/60 font-mono text-sm max-w-md mx-auto">
                  Adjust the search matrix keywords or clear filters to locate available modern brute architectural holdings in other coordinate zones.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setLocationFilter('All');
                    setTypeFilter('All');
                    setPriceFilter('All');
                  }}
                  className="mt-6 border border-brand bg-brand/10 text-brand px-6 py-2.5 font-mono text-xs uppercase"
                >
                  Reset Filtering Core
                </button>
              </div>
            )}

            {/* Properties Listings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {filteredProperties.map((property) => (
                <div
                  key={property.id}
                  id={`property-container-${property.id}`}
                  className="group bg-[#121212] border border-white/10 rounded-sm overflow-hidden flex flex-col justify-between hover:border-brand/40 transition-all cursor-pointer"
                  onClick={() => setSelectedPropertyId(property.id)}
                >
                  <div className="relative h-96 overflow-hidden">
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 brightness-90"
                    />
                    
                    {/* Position Labels */}
                    <div className="absolute top-4 left-4 bg-black/90 border border-white/15 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-white">
                      GPS: {property.coordinates}
                    </div>

                    <div className="absolute top-4 right-4 bg-brand text-black px-3 py-1 font-mono text-xs font-bold font-mono">
                      {property.type}
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 flex items-baseline justify-between z-10 bg-[#0A0A0A]/85 backdrop-blur-sm p-4 border border-white/15">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-mono uppercase text-[#88888E]">{property.architect}</span>
                        <h3 className="text-xl font-bold uppercase font-display tracking-tight text-white group-hover:text-brand transition-all">
                          {property.title}
                        </h3>
                      </div>
                      <span className="text-xl font-mono text-brand font-bold">${property.price}M</span>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
                  </div>

                  <div className="p-6">
                    <p className="text-sm text-white/70 mb-6 font-light leading-relaxed">
                      {property.description}
                    </p>

                    {/* Specifications badges */}
                    <div className="grid grid-cols-4 font-mono text-[10px] border-t border-white/10 pt-4 text-white/50 gap-2">
                      <div className="flex flex-col">
                        <span className="opacity-40">SQ FOOTAGE</span>
                        <span className="text-xs text-white font-medium">{property.area} SQFT</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="opacity-40">ROOM CORRIDORS</span>
                        <span className="text-xs text-white font-medium">{property.bedrooms} Bed / {property.bathrooms} Bath</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="opacity-40">SOLAR EPOCH</span>
                        <span className="text-xs text-white font-medium">B. {property.yearBuilt}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="opacity-40">PRIMARY MATERIAL</span>
                        <span className="text-xs text-brand font-semibold">{property.materials[0]}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ==========================================
            TAB: AGENTS VIEW
            ========================================== */}
        {activeTab === 'agents' && (
          <div id="agents-tab-section" className="py-24 max-w-7xl mx-auto px-6">
            
            {/* Header section */}
            <div className="mb-16 border-b border-white/10 pb-12 flex flex-col md:flex-row justify-between items-baseline gap-6">
              <div>
                <span className="text-brand text-xs font-mono uppercase tracking-[0.2em] font-bold block mb-2">// SOVEREIGN PORTFOLIO BROKERS //</span>
                <h1 className="text-5xl md:text-8xl font-black uppercase font-display tracking-tighter text-white">THE ADVISORS</h1>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-mono text-white/40 block">Global Reach</span>
                <span className="text-lg font-mono text-brand font-bold">VIP CHANNELS ONLINE</span>
              </div>
            </div>

            {/* Agent Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {AGENTS_DATA.map((agent) => (
                <div 
                  key={agent.id}
                  className="bg-[#121212] border border-white/10 flex flex-col justify-between group hover:border-brand/40 transition-all rounded-xs"
                >
                  <div className="relative h-[420px] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                    <img 
                      src={agent.image} 
                      alt={agent.name} 
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-102"
                    />
                    
                    {/* Agent core metric cards */}
                    <div className="absolute bottom-4 left-4 right-4 bg-black/85 backdrop-blur-sm border border-white/15 p-4 flex justify-between items-center z-10">
                      <div>
                        <span className="text-[9px] font-mono text-brand/80 block uppercase tracking-wide">EXPERIENCE TERM</span>
                        <span className="text-sm font-mono font-bold text-white">{agent.experience}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] font-mono text-brand/80 block uppercase tracking-wide">TRANSACTION VOLUME</span>
                        <span className="text-sm font-mono font-bold text-white">{agent.volume}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-[10px] font-mono uppercase text-brand tracking-widest font-semibold block mb-1">
                      {agent.title}
                    </span>
                    <h3 className="text-2xl font-black uppercase font-display tracking-tight text-white mb-4">
                      {agent.name}
                    </h3>
                    
                    <p className="text-white/70 text-xs font-light leading-relaxed mb-6 h-20 overflow-y-auto">
                      {agent.bio}
                    </p>

                    <div className="border-t border-white/10 pt-4 flex flex-col gap-2 font-mono text-[11px] text-white/60">
                      <div className="flex justify-between items-center">
                        <span>Direct Channel:</span>
                        <strong className="text-white select-text">{agent.phone}</strong>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Terminal Email:</span>
                        <strong className="text-brand select-text text-[10px]">{agent.email}</strong>
                      </div>
                    </div>

                    <button 
                      id={`contact-agent-${agent.id}`}
                      onClick={() => {
                        setContactForm(prev => ({ 
                          ...prev, 
                          message: `Requesting a private briefing from broker ${agent.name} regarding secure water-rights and properties list.` 
                        }));
                        setActiveTab('contact');
                      }}
                      className="mt-6 w-full py-3 bg-[#0A0A0A] border border-white/25 text-white/80 font-mono text-[10px] uppercase tracking-widest hover:bg-brand hover:text-black hover:border-brand transition-all"
                    >
                      Initialize direct briefing
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ==========================================
            TAB: IMMERSIVE GALLERY & PIXEL COORDINATES INSPECTOR
            ========================================== */}
        {activeTab === 'gallery' && (
          <div id="gallery-tab-section" className="py-24 max-w-7xl mx-auto px-6">
            
            <div className="mb-16 border-b border-white/10 pb-12 flex flex-col md:flex-row justify-between items-baseline gap-6">
              <div>
                <span className="text-brand text-xs font-mono uppercase tracking-[0.2em] font-bold block mb-2">// STRUCTURAL CAPTURED VECTOR FRAMES //</span>
                <h1 className="text-5xl md:text-8xl font-black uppercase font-display tracking-tighter text-white">THE GEOMETRIES</h1>
              </div>
              
              {/* Coordinate Tracker Console */}
              <div className="bg-black border border-[#D1FF00]/25 px-4 py-2 font-mono text-[10px] uppercase text-brand flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-brand animate-ping"></span>
                <span>Inspector State: {coordinatePoint.hover ? `${coordinatePoint.x}X // ${coordinatePoint.y}Y` : "AWAITING CURSOR FOCUS"}</span>
              </div>
            </div>

            {/* Gallery Selector Buttons */}
            <div className="flex flex-wrap gap-3 mb-12 border-b border-white/5 pb-6">
              {['All', 'Modernist', 'Minimalist', 'Interior', 'Structure'].map((type) => (
                <button
                  key={type}
                  id={`gallery-type-${type}`}
                  onClick={() => setActiveGalleryType(type)}
                  className={`font-mono text-xs uppercase px-5 py-2.5 border transition-all ${
                    activeGalleryType === type 
                      ? 'bg-brand text-black border-brand font-bold' 
                      : 'bg-transparent text-white/70 border-white/10 hover:border-white/40'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Immersive Grid with dynamic Hover Tracking */}
            <div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 cursor-crosshair"
              onMouseMove={handleGalleryMouseMove}
              onMouseLeave={() => setCoordinatePoint(prev => ({ ...prev, hover: false }))}
            >
              {filteredGallery.map((item, idx) => (
                <div 
                  key={item.id}
                  className="group relative bg-[#121212] overflow-hidden border border-white/10 hover:border-brand/50 transition-all rounded-xs"
                  onClick={() => setGalleryLightboxIndex(idx)}
                >
                  <div className="relative aspect-square overflow-hidden grayscale hover:grayscale-0 transition-transform duration-500">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Hover Overlaid Spec Box */}
                    <div className="absolute inset-0 bg-black/80 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-brand text-[9px] font-mono uppercase tracking-[0.2em] mb-1">{item.type}</span>
                      <h4 className="text-lg font-bold uppercase font-display text-white mb-2">{item.title}</h4>
                      <div className="flex justify-between items-center font-mono text-[9px] text-[#A1A1A5] border-t border-white/10 pt-2">
                        <span>SECTOR: {item.location}</span>
                        <span className="text-brand">INSPECT IMAGE</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Lightbox Slider popup */}
            {galleryLightboxIndex !== null && (
              <div className="fixed inset-0 bg-black/98 z-50 flex flex-col justify-between p-6 animate-fade-in-up">
                
                {/* Header block inside overlay */}
                <div className="flex justify-between items-center border-b border-white/15 pb-4 max-w-7xl mx-auto w-full">
                  <div className="font-mono text-xs text-brand block uppercase">
                    FRAME [{galleryLightboxIndex + 1} OF {filteredGallery.length}] SATELLITE OPTICS PROTOCOL
                  </div>
                  <button 
                    onClick={() => setGalleryLightboxIndex(null)}
                    className="p-2 border border-white/20 text-white hover:text-brand hover:border-brand flex items-center gap-1.5 font-mono text-xs uppercase"
                  >
                    <X size={16} />
                    <span>Close Stream</span>
                  </button>
                </div>

                {/* Imagery core */}
                <div className="flex-grow flex items-center justify-center relative max-w-5xl mx-auto w-full my-6">
                  
                  {/* Left button index */}
                  <button
                    onClick={() => setGalleryLightboxIndex(prev => (prev! - 1 + filteredGallery.length) % filteredGallery.length)}
                    className="absolute left-4 p-4 border border-white/10 hover:border-brand bg-black/80 text-white hover:text-brand transition-all rounded-xs z-10"
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <div className="max-h-[60vh] md:max-h-[70vh] w-full relative flex items-center justify-center overflow-hidden">
                    <img
                      src={filteredGallery[galleryLightboxIndex].img}
                      alt="Lightbox focus"
                      className="max-h-full max-w-full object-contain border border-white/10 group"
                    />
                  </div>

                  {/* Right button index */}
                  <button
                    onClick={() => setGalleryLightboxIndex(prev => (prev! + 1) % filteredGallery.length)}
                    className="absolute right-4 p-4 border border-white/10 hover:border-brand bg-black/80 text-white hover:text-brand transition-all rounded-xs z-10"
                  >
                    <ChevronRight size={24} />
                  </button>

                </div>

                {/* Capital Description Panel */}
                <div className="border-t border-white/15 pt-6 max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-baseline gap-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-brand tracking-widest font-semibold block mb-1">
                      {filteredGallery[galleryLightboxIndex].type} SPECIES ARCHITECTURE
                    </span>
                    <h3 className="text-3xl font-black uppercase text-white font-display tracking-tight">
                      {filteredGallery[galleryLightboxIndex].title}
                    </h3>
                  </div>
                  <div className="font-mono text-[11px] text-white/50 text-right">
                    <span>GEOGRAPHIC VECTOR CORE: </span>
                    <strong className="text-white">{filteredGallery[galleryLightboxIndex].location} REGIONAL MATRIX</strong>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

        {/* ==========================================
            TAB: CONTACT PORTAL (WITH SATELLITE SIGNAL FORM)
            ========================================== */}
        {activeTab === 'contact' && (
          <div id="contact-tab-section" className="py-20 max-w-7xl mx-auto px-6">
            
            <div className="mb-16 border-b border-white/10 pb-12 flex flex-col md:flex-row justify-between items-baseline gap-6">
              <div>
                <span className="text-brand text-xs font-mono uppercase tracking-[0.2em] font-bold block mb-2">// CHANNELS SECURE TUNNEL //</span>
                <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-white font-display">THE OUTPOSTS</h1>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-mono text-white/40 block">Global Signal Status</span>
                <span className="text-lg font-mono text-brand font-bold">100% ESTABLISHED SECURE</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              {/* Form elements with line focus highlight */}
              <div className="bg-[#121212] border border-white/10 p-8 rounded-sm">
                
                <h3 className="text-2xl font-black uppercase text-white tracking-tight font-display mb-6">
                  TRANSMIT ACQUISITION ENQUIRY
                </h3>

                {contactSubmitted ? (
                  <div className="text-center py-12 bg-black/50 border border-brand/30 rounded-xs">
                    <Check className="mx-auto text-brand mb-4 scale-[2]" size={24} />
                    <span className="text-2xl font-bold uppercase font-display block mb-3 text-white">TUNNEL INITIALIZED</span>
                    <p className="text-xs font-mono text-[#A1A1A5] max-w-sm mx-auto mb-6">
                      Your high-net-worth directive packet has been successfully encrypted and routed. Our advisors will return telemetry shortly.
                    </p>
                    
                    <button
                      onClick={() => {
                        setContactSubmitted(false);
                        setContactLogs([]);
                        setContactForm({ name: '', email: '', phone: '', message: '', jetRequest: false });
                      }}
                      className="border border-brand text-brand px-6 py-2 bg-transparent text-xs font-mono uppercase tracking-widest"
                    >
                      Transmit New Directive
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitContact} className="flex flex-col gap-6">
                    
                    <div>
                      <label className="block text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2 font-semibold">Client Name ID</label>
                      <input 
                        type="text" 
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="John Doe Sterling"
                        className="w-full bg-[#0A0A0A] border border-white/15 p-3.5 focus:outline-none focus:border-brand font-mono text-xs uppercase"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2 font-semibold">Secure Transmit Email</label>
                        <input 
                          type="email" 
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="client@corporateholding.com"
                          className="w-full bg-[#0A0A0A] border border-white/15 p-3.5 focus:outline-none focus:border-brand font-mono text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2 font-semibold">Direct Voice Line</label>
                        <input 
                          type="tel" 
                          required
                          value={contactForm.phone}
                          onChange={(e) => setContactForm(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="+1 (555) 808-0101"
                          className="w-full bg-[#0A0A0A] border border-white/15 p-3.5 focus:outline-none focus:border-brand font-mono text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2 font-semibold font-medium">Briefing Message Directive</label>
                      <textarea 
                        rows={4}
                        required
                        value={contactForm.message}
                        onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="Detail target architectural coordinates, water-channel rights, or custom floor plan configurations..."
                        className="w-full bg-[#0A0A0A] border border-white/15 p-3.5 focus:outline-none focus:border-brand font-mono text-xs"
                      />
                    </div>

                    {/* Elite VIP Selection */}
                    <div className="bg-black/50 border border-white/10 p-4 flex items-center justify-between">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-mono text-brand font-bold uppercase tracking-wide">PRIVATE JET TRANSPORT SCOUTING REQUIRED</span>
                        <span className="text-[9px] text-[#86868E] font-mono">Check here to coordinate helipad landing schedules.</span>
                      </div>
                      <input 
                        type="checkbox"
                        checked={contactForm.jetRequest}
                        onChange={(e) => setContactForm(prev => ({ ...prev, jetRequest: e.target.checked }))}
                        className="w-5 h-5 accent-brand cursor-pointer"
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4.5 bg-brand text-black font-mono font-bold text-xs uppercase tracking-widest border border-brand hover:bg-[#0A0A0A] hover:text-brand transition-all flex items-center justify-center gap-1"
                    >
                      <span>TRANSMIT DIRECTIVE SECURE CHANNELS</span>
                      <ArrowUpRight size={14} strokeWidth={2.5} />
                    </button>

                  </form>
                )}

                {/* Dynamic Logging Feed */}
                {contactLogs.length > 0 && (
                  <div className="bg-black border border-white/10 p-4 mt-6 rounded-xs font-mono text-[9px] text-brand/80 h-28 overflow-y-auto flex flex-col gap-1">
                    <span className="text-white">// LOCAL PROTOCOL LOG CORE //</span>
                    {contactLogs.map((log, lIdx) => (
                      <span key={lIdx}>{log}</span>
                    ))}
                  </div>
                )}

              </div>

              {/* High-Tech Geometric Coordinate Radar Panel */}
              <div className="flex flex-col justify-between">
                
                <div className="bg-black border border-white/10 aspect-square w-full relative overflow-hidden flex flex-col items-center justify-center rounded-xs p-8">
                  
                  {/* Cyber Circular Radar Vector Grid */}
                  <div className="absolute inset-0 architecture-grid pointer-events-none opacity-40" />
                  
                  {/* Rotating radar sweep line */}
                  <div 
                    className="absolute w-full h-full border border-brand/10 rounded-full flex items-center justify-center pointer-events-none"
                    style={{ transform: `rotate(${radarAngle}deg)` }}
                  >
                    <div className="w-[1px] h-1/2 bg-gradient-to-t from-transparent to-brand origin-bottom absolute top-0" />
                  </div>

                  {/* Circular concentric boundaries */}
                  <div className="absolute w-[80%] h-[80%] border border-white/5 rounded-full pointer-events-none" />
                  <div className="absolute w-[60%] h-[60%] border border-brand/5 rounded-full pointer-events-none" />
                  <div className="absolute w-[40%] h-[40%] border border-white/5 rounded-full pointer-events-none" />
                  
                  {/* Active radar asset beacons */}
                  {PROPERTIES_DATA.map((p, pIdx) => {
                    const angles = [45, 135, 220, 290, 80];
                    const radii = [70, 50, 60, 45, 85];
                    const activeA = angles[pIdx];
                    const activeR = radii[pIdx];
                    return (
                      <div 
                        key={p.id}
                        className="absolute group z-20 cursor-pointer"
                        style={{
                          transform: `rotate(${activeA}deg) translate(${activeR}px) rotate(-${activeA}deg)`
                        }}
                        onClick={() => {
                          setSelectedPropertyId(p.id);
                        }}
                      >
                        <div className={`w-2.5 h-2.5 rounded-full bg-brand animate-pulse hover:scale-125 transition-transform ${radarPing ? 'glow-brand' : ''}`} />
                        <div className="hidden group-hover:block absolute bottom-4 left-1/2 -translate-x-1/2 bg-black border border-brand px-2 py-1 text-[8px] font-mono whitespace-nowrap text-white z-30">
                          {p.title} // ${p.price}M
                        </div>
                      </div>
                    );
                  })}

                  <div className="absolute text-center select-none pointer-events-none">
                    <span className="text-[10px] font-mono text-brand block uppercase tracking-wide">LUXE SATELLITE CORE</span>
                    <span className="text-[9px] font-mono text-white/40 block">SCANNING ASSET RADII (3)</span>
                  </div>

                  {/* Lat/Long indicator lines */}
                  <div className="absolute left-0 right-0 h-[1px] bg-white/5 pointer-events-none"></div>
                  <div className="absolute top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none"></div>
                </div>

                <div className="bg-[#121212] border border-white/10 p-6 mt-6 rounded-xs font-mono text-xs flex flex-col gap-2 text-white/70">
                  <span className="text-brand font-bold text-[10px] uppercase block tracking-wider">// BROKER OUTPOST CENTRAL //</span>
                  <span>USA West HQ: Malibu Cliff Protocol, Road 202, Level 3</span>
                  <span>Japan HQ: Kyoto floating water channel 18</span>
                  <span>Europe Direct: Geneva Sovereign Vault corridor</span>
                </div>

              </div>

            </div>

          </div>
        )}

      </main>

      {/* ==========================================
          MODAL DOCK: DETAILED PROPERTY VIEW with interactive components
          ========================================== */}
      {selectedPropertyId !== null && (() => {
        const p = PROPERTIES_DATA.find(item => item.id === selectedPropertyId);
        if (!p) return null;
        const agent = AGENTS_DATA.find(a => a.id === p.agentId) || AGENTS_DATA[0];

        return (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/95 flex items-center justify-center p-4">
            <div className="bg-[#0A0A0A] border border-white/15 w-full max-w-6xl rounded-xs overflow-hidden flex flex-col max-h-[90vh] my-8 animate-fade-in-up">
              
              {/* Header Modal border */}
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#121212]">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-mono uppercase text-brand tracking-widest font-bold">ASSET SPECTRAL INDEX: {p.coordinates}</span>
                  <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white font-display">
                    {p.title}
                  </h2>
                </div>
                <button
                  id="close-property-modal"
                  onClick={() => setSelectedPropertyId(null)}
                  className="p-2.5 border border-white/15 text-white/70 hover:text-brand hover:border-brand font-mono text-xs uppercase flex items-center gap-1 transition-colors"
                >
                  <X size={16} />
                  <span>CLOSE CHANNEL</span>
                </button>
              </div>

              {/* Scrollable specs wrapper */}
              <div className="overflow-y-auto flex-grow p-6 md:p-8 space-y-12">
                
                {/* Horizontal slider stream for images */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {p.images.map((img, iIdx) => (
                    <div key={iIdx} className="overflow-hidden h-64 border border-white/10 rounded-xs group relative">
                      <img src={img} alt={`Slide ${iIdx}`} className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-500" />
                      <div className="absolute bottom-2 left-2 bg-black/80 text-[8px] font-mono text-brand border border-brand/20 px-1 rounded-xs">
                        CAM_{iIdx + 1}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Detailed Description */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <span className="text-brand text-[10px] font-mono tracking-widest uppercase font-bold block mb-2">// SPECIFICATION MEMORANDUM //</span>
                      <p className="text-sm md:text-base text-white/80 leading-relaxed font-light">
                        {p.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 font-mono text-xs bg-dark-gray p-4 border border-white/10">
                      <div>
                        <span className="opacity-40 block text-[9px] tracking-wider text-[#A4A4AB]">ARCHITECT SYSTEMDesigner</span>
                        <strong className="text-white uppercase font-bold">{p.architect}</strong>
                      </div>
                      <div>
                        <span className="opacity-40 block text-[9px] tracking-wider text-[#A4A4AB]">ESTATE CLASSIFICATION</span>
                        <strong className="text-brand uppercase font-bold">{p.type} OVERVIEW</strong>
                      </div>
                    </div>

                    {/* Integrated dynamic Structural Blueprint Lines (SVG Floor Plan Sketcher) */}
                    <div className="bg-black border border-white/10 p-6 rounded-xs relative">
                      <span className="text-brand text-[10px] font-mono tracking-widest uppercase font-bold block mb-4">
                        // DRAFT FLOOR PLANS (CAD RENDER SUB-CONSOLE)
                      </span>
                      
                      {/* Interactive drafting animation */}
                      <div className="w-full h-44 bg-[#080808] border border-white/5 relative flex items-center justify-center overflow-hidden">
                        <svg className="w-full h-full opacity-60 absolute inset-0 text-brand select-none" stroke="currentColor" fill="none" strokeWidth="0.5">
                          {/* Symmetrical Drafting lines */}
                          <line x1="10%" y1="20%" x2="90%" y2="20%" className="animate-pulse" />
                          <line x1="10%" y1="50%" x2="90%" y2="50%" strokeDasharray="3 3" />
                          <line x1="10%" y1="80%" x2="90%" y2="80%" />
                          <line x1="30%" y1="10%" x2="30%" y2="90%" />
                          <line x1="70%" y1="10%" x2="70%" y2="90%" strokeDasharray="5 5" />
                          <rect x="35%" y="25%" width="30%" height="50%" strokeWidth="1" strokeDasharray="10 2" />
                          <circle cx="50%" cy="50%" r="20" strokeWidth="0.8" />
                        </svg>

                        <div className="z-10 text-center font-mono text-[9px] uppercase tracking-widest flex flex-col gap-1">
                          <span className="text-white">COORDINATE MAPPED BOUNDARIES OVERLAY</span>
                          <span className="text-brand font-bold text-[10px]">A_CORE SUITE AREA: {p.area} SQFT</span>
                          <span className="text-white/40">BEDROOM PODS: {p.bedrooms} // SANITARY COMMISSARY: {p.bathrooms}</span>
                        </div>
                      </div>
                      <span className="text-[#8e8e93] text-[9px] font-mono block mt-2 text-right">Cad systems online v.04</span>
                    </div>

                    {/* Material List */}
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-[#D1FF00] mb-3">CONSTITUENT MOLECULAR MATERIALS</h4>
                      <div className="flex flex-wrap gap-2">
                        {p.materials.map((mat, mIdx) => (
                          <span key={mIdx} className="bg-white/5 border border-white/10 px-3 py-1 text-xs font-mono text-white/90">
                            {mat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Premium Amenities Checklist */}
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-white mb-3">INSTALLED STRUCTURAL ASSETS</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono text-[#D5D5D7]">
                        {p.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2 border border-white/5 p-2 bg-[#0C0C0E]">
                            <Check className="text-brand" size={14} />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Virtual Booking Scheduler and Interactive AI Chat */}
                  <div className="lg:col-span-5 space-y-6">
                    
                    {/* Concierge Agent Bio Brief & Chat */}
                    <div className="bg-[#121212] border border-white/10 p-5 rounded-xs space-y-4">
                      <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                        <img src={agent.image} alt={agent.name} className="w-14 h-14 rounded-full object-cover grayscale border border-brand/35" />
                        <div>
                          <span className="text-[10px] font-mono text-brand block uppercase tracking-wide">BROKER CONCIERGE CHIEF</span>
                          <h4 className="text-lg font-black font-display text-white uppercase">{agent.name}</h4>
                          <span className="text-[9px] font-mono text-white/50 block">VOL: {agent.volume}</span>
                        </div>
                      </div>

                      {/* AI Agent Chat Engine */}
                      <div className="bg-black/80 border border-white/10 p-4 h-56 overflow-y-auto flex flex-col gap-3 rounded-xs font-mono text-[10px]">
                        {chatMessages.map((msg, mIdx) => (
                          <div key={mIdx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                            <span className="text-white/40 text-[8px] uppercase block mb-1">
                              {msg.sender === 'user' ? 'Client Directive' : `${agent.name}`}
                            </span>
                            <div className={`p-2.5 max-w-[85%] leading-relaxed ${
                              msg.sender === 'user' 
                                ? 'bg-brand text-black font-bold border border-brand' 
                                : 'bg-[#18181A] text-white/90 border border-white/10'
                            }`}>
                              {msg.text}
                            </div>
                          </div>
                        ))}
                        {isAgentTyping && (
                          <div className="text-brand/40 animate-pulse text-[9px]">
                            AGENT PACKETS SYNCHRONIZING WITH SERVER...
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSendAgentMessage()}
                          placeholder="Type financial or site request..."
                          className="flex-grow bg-black border border-white/15 p-2 font-mono text-xs focus:outline-none focus:border-brand text-white"
                        />
                        <button
                          onClick={handleSendAgentMessage}
                          className="bg-brand text-black px-3.5 hover:bg-white border border-brand hover:border-white transition-colors"
                        >
                          <Send size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Schedule Direct Site Tour Container */}
                    <div className="bg-[#121212] border border-white/10 p-5 rounded-xs space-y-4">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-white">
                        <Calendar size={15} className="text-brand animate-pulse" />
                        <span>SCHEDULE PRIVATE PHYSICAL DEPLOYMENT</span>
                      </div>

                      {tourBooked ? (
                        <div className="p-4 bg-brand/10 border border-brand text-brand rounded-xs text-xs font-mono text-center space-y-2">
                          <Check className="mx-auto block" size={18} />
                          <strong className="block uppercase text-white">ITINERARY CONFIRMED</strong>
                          <p className="text-[10px] text-white/80">
                            We have routed your {chauffeurOption} scout request for {tourDate || 'selected date'}. Check coordinate channels.
                          </p>
                          <button
                            onClick={() => setTourBooked(false)}
                            className="bg-brand text-black px-4 py-1 mt-2 text-[10px] font-bold uppercase"
                          >
                            Modify Order
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-[8px] font-mono text-[#D5D5D7] uppercase mb-1">DEPLOYMENT TARGET DATE</label>
                            <input
                              type="date"
                              required
                              value={tourDate}
                              onChange={(e) => setTourDate(e.target.value)}
                              className="w-full bg-black border border-white/10 p-2 text-xs font-mono text-white focus:outline-none focus:border-brand"
                            />
                          </div>

                          <div>
                            <label className="block text-[8px] font-mono text-[#D5D5D7] uppercase mb-1">CONCIERGE FLIGHT CHAUTEUR OPTIONS</label>
                            <select
                              value={chauffeurOption}
                              onChange={(e) => setChauffeurOption(e.target.value)}
                              className="w-full bg-black border border-white/10 p-2 text-xs font-mono text-white focus:outline-none focus:border-brand cursor-pointer"
                            >
                              <option value="Obsidian Maybach">Obsidian Maybach Escrow</option>
                              <option value="Agusta Helicopter Scout">Agusta Helicopter VIP Scout</option>
                              <option value="Tesla Cyber Escort">Sovereign Tesla Cyber Escort</option>
                            </select>
                          </div>

                          <button
                            onClick={() => {
                              if (!tourDate) {
                                alert("Please select a target deployment date first.");
                                return;
                              }
                              setTourBooked(true);
                            }}
                            className="w-full py-2.5 bg-brand text-black hover:bg-white font-mono font-bold text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center gap-1"
                          >
                            <span>Reserve Concierge Slot</span>
                            <ArrowUpRight size={12} />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Quick Virtual Financial Calculator */}
                    <div className="bg-[#121212] border border-white/10 p-5 rounded-xs space-y-4">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-white">
                        <DollarSign size={15} className="text-brand" />
                        <span>QUANTUM ARCHITECTURE CALCULATOR</span>
                      </div>

                      <div className="space-y-3 font-mono text-[10px]">
                        <div className="flex justify-between">
                          <span>Mortgage Downpayment ({calculatorInputs.downPaymentPercent}%)</span>
                          <span className="text-white">${Math.round(p.price * (calculatorInputs.downPaymentPercent / 100) * 10) / 10}M</span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="80"
                          step="5"
                          value={calculatorInputs.downPaymentPercent}
                          onChange={(e) => setCalculatorInputs(prev => ({ ...prev, downPaymentPercent: Number(e.target.value) }))}
                          className="w-full accent-brand"
                        />

                        <div className="flex justify-between pt-2">
                          <span>Interest Spectrum rate ({calculatorInputs.interestRate}%)</span>
                          <input
                            type="number"
                            step="0.1"
                            value={calculatorInputs.interestRate}
                            onChange={(e) => setCalculatorInputs(prev => ({ ...prev, interestRate: Number(e.target.value) }))}
                            className="bg-black border border-white/10 p-1 w-16 text-right text-xs focus:outline-none text-brand focus:border-brand"
                          />
                        </div>

                        <div className="bg-black p-3 border border-white/5 text-center mt-3 text-xs flex justify-between items-center text-white">
                          <span>ESTIMATED PAYMENT // MO.</span>
                          <strong className="text-lg text-brand font-mono tabular-nums">${calculatedMortgage.monthly.toLocaleString()}</strong>
                        </div>
                      </div>
                    </div>

                  </div>

                </div>

              </div>

            </div>
          </div>
        );
      })()}

      {/* ==========================================
          LUXURY FOOTER
          ========================================== */}
      <footer id="main-footer" className="bg-[#0A0A0A] border-t border-white/10 px-6 py-12 md:px-12 mt-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-baseline gap-8">
          
          <div className="flex flex-col gap-2">
            <span className="text-2xl font-black uppercase text-white font-display tracking-tighter">LUXE ESTATES</span>
            <p className="text-xs text-[#8A8A8F] max-w-sm font-mono leading-relaxed uppercase">
              REVOLUTIONIZING THE MOLECULAR GEOGRAPHY OF WORLDWIDE RESIDENTIAL DESIGN HOLDINGS FOR THE NEW CENTURY.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-8 font-mono text-[11px] uppercase tracking-wider text-[#A1A1A5]">
            <div className="flex flex-col gap-2">
              <span className="text-white font-bold">// CORE OUTPOSTS //</span>
              <span>Malibu Ridge 202</span>
              <span>Miami Heights, Bay 60</span>
              <span>Kyoto Water Garden 18</span>
              <span>Aspen Peak Glacier Zone</span>
            </div>
            
            <div className="flex flex-col gap-2">
              <span className="text-white font-bold">// ACCESS PRIVACY //</span>
              <span>Sovereign Escrow Directive</span>
              <span>Tectonic Certifications</span>
              <span>Helicopter Heliport Protocol</span>
              <span>Encryption Status: SECURE</span>
            </div>
          </div>

        </div>

        {/* Access line bottom */}
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-6 flex justify-between items-center font-mono text-[9px] uppercase tracking-[0.4em] opacity-40">
          <span>Restricted Access // Core Module</span>
          <span>© 2026 LUXE ESTATES V.04</span>
        </div>
      </footer>

    </div>
  );
}
