export interface Property {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  location: string;
  city: string;
  state: string;
  beds: number;
  baths: number;
  sqft: number;
  yearBuilt: number;
  type: 'Mansion' | 'Penthouse' | 'Coastal' | 'Desert';
  image: string;
  images: string[];
  description: string;
  architect: string;
  features: string[];
  specs: {
    [key: string]: string;
  };
  virtualTourUrl: string;
  isFeatured?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  image: string;
  email: string;
  phone: string;
  experience: string;
  salesVolume: string;
  specialty: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  client: string;
  company: string;
  quote: string;
  role: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Exterior' | 'Interior' | 'Lounge' | 'Detail';
  image: string;
  location: string;
}

export const PROPERTIES_DATA: Property[] = [
  {
    id: 'prop-1',
    title: 'The Obsidian Pavilion',
    subtitle: 'Brutalist Masterpiece in the Hills',
    price: 32500000,
    location: '924 Bel Air Road, Bel Air',
    city: 'Bel Air',
    state: 'California',
    beds: 6,
    baths: 8,
    sqft: 18400,
    yearBuilt: 2024,
    type: 'Mansion',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Challenging the boundaries of light and mass, The Obsidian Pavilion rises from the prestigious ridges of Bel Air. Conceived by award-winning architect Jean-Michel Gathy, this monolithic masterwork pairs raw architectural concrete with dark carbon-finished steel, creating an monolithic anchor to the canyon. Massive retractable glass walls open up to a dramatic 150-foot zero-edge infinity pool reflecting the Los Angeles skyline.',
    architect: 'Jean-Michel Gathy',
    features: [
      '150-Foot Zero-Edge Infinity Pool',
      'Monolithic Raw Concrete & Obsidian Steel Base',
      'Subterranean 12-Car Gallery with Turntable',
      'Bespoke Wellness Wing & Himalayan Salt Room',
      'State-of-the-art Dolby Atmos Screening Room',
      '3000-Bottle Climate Controlled Wine Vault'
    ],
    specs: {
      'Foundation': 'Directly anchored to bedrock, reinforced steel',
      'Façade': 'Acoustic-insulated obsidian titanium cladding',
      'Ceilings': '14-foot direct pour concrete vaults',
      'Automation': 'Savant integrated smart environment v9'
    },
    virtualTourUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Mock virtual tour
    isFeatured: true
  },
  {
    id: 'prop-2',
    title: 'Monarch Cliff Villa',
    subtitle: 'Suspended Oceanfront Sanctuary',
    price: 18900000,
    location: 'Coast Highway 1, Big Sur',
    city: 'Big Sur',
    state: 'California',
    beds: 4,
    baths: 4.5,
    sqft: 8200,
    yearBuilt: 2023,
    type: 'Coastal',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502005229762-fc1b2d812ca5?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Suspended organically over the craggy cliffs of Big Sur, Monarch Cliff Villa represents the pinnacle of Californian organic modernism. Engineered with a sophisticated cantilever structural core, the villa hovers 200 feet above the churning Pacific. The structure is built with hand-crafted redwood, local volcanic stone, and ultra-clarity glass, ensuring the architecture melts completely into the surrounding coastal redwoods and ocean views.',
    architect: 'Kengo Kuma & Associates',
    features: [
      'Cantilevered Overhanging Living Pavilion',
      'Private Cliff-Face Funicular to Beach Cove',
      'Natural Volcanic Stone Hot Spring Pools',
      'Fully Integrated Solar Glass Roof Grid',
      'Curated Floating Fire-Pit Lounge',
      'Ocean-Facing Observatory and Tea House'
    ],
    specs: {
      'Structure': 'High-tensile carbon composite cantilevers',
      'Materials': 'Repurposed California redwood & basalt stone',
      'Glazing': 'Triple-glazed ocean-spray resistant low-iron glass',
      'Green Star': '100% off-grid capable solar hydrogen microgrid'
    },
    virtualTourUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: true
  },
  {
    id: 'prop-3',
    title: 'The Aria Duplex',
    subtitle: 'Sky-High Manhattan Masterwork',
    price: 24000000,
    location: '111 West 57th Street, Manhattan',
    city: 'New York City',
    state: 'New York',
    beds: 3,
    baths: 4,
    sqft: 6400,
    yearBuilt: 2022,
    type: 'Penthouse',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Basking in peerless 360-degree vistas of Central Park and the Manhattan skyline, The Aria Penthouse is an ultra-slender architectural marvel. A private elevator foyer unlocks a soaring double-height salon clad in Calacatta Gold marble and massive columns of raw hand-finished travertine. A monumental helical bronze stairway links the entertainment level to the ultra-private upper primary chambers.',
    architect: 'SHoP Architects',
    features: [
      'Direct Private Keyed Elevator Access',
      'Soaring 24-Foot Floor-to-Ceiling Windows',
      'Private Skyline Plunge Pool & Terrace Lounge',
      'Statuary Marble Gourmet Kitchen with Gaggenau APPs',
      'Primary Suite Wing with Dual Dressing Lounges',
      'Private In-Home Pilates and Fitness Loft'
    ],
    specs: {
      'Stone Care': 'Statuary Calacatta Gold monolithic slabs',
      'Wood': 'Fumed French oak parquet, hand-laid',
      'Acoustics': 'Dual floating-slab concrete floor noise decoupling',
      'HVAC': 'Multi-zone surgical-grade air purification system'
    },
    virtualTourUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: true
  },
  {
    id: 'prop-4',
    title: 'Velaa Cove Estate',
    subtitle: 'Modernist Beachside Oasis',
    price: 15400000,
    location: '480 Ocean Drive, Key Biscayne',
    city: 'Key Biscayne',
    state: 'Florida',
    beds: 5,
    baths: 6.5,
    sqft: 10400,
    yearBuilt: 2023,
    type: 'Coastal',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Representing Key Biscayne\'s finest modernist architectural showcase, Velaa Cove is a custom masterpiece that merges clean geometric design with tropical luxury. Framed by mature architectural specimen palms, the home spans concrete structural ribbons with teak accents. It features a deep-water concrete yacht dock, a multi-story open sky courtyard, and a wrap-around resort pool.',
    architect: 'Choeff Levy Fischman',
    features: [
      '120-Foot Prime Deep Water Shoreline',
      'Expansive Yacht Slip Capable of 100ft Vessel',
      'Teak-Paneled Covered Entertainment Lanai',
      'Rooftop Sunroom with Panoramic Ocean Terrace',
      'Seamless Indoor/Outdoor Glass Transition Openings',
      'Custom Floating Glass Elevator Shaft'
    ],
    specs: {
      'Marine Build': 'Post-tensioned concrete piles, hurricane storm grade',
      'Teak': 'Sustainably harvested grade-A legal Burmese Teak',
      'Glazing': 'Impact-certified, anti-glare tinted coastal glass',
      'Energy': 'Tesla Powerwall backup batteries integrated'
    },
    virtualTourUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false
  },
  {
    id: 'prop-5',
    title: 'The Solis Pavilion',
    subtitle: 'Mid-Century Desert Sanctuary',
    price: 7200000,
    location: '120 San Jacinto Way, Palm Springs',
    city: 'Palm Springs',
    state: 'California',
    beds: 4,
    baths: 4,
    sqft: 5800,
    yearBuilt: 2021,
    type: 'Desert',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An oasis of shadow and light, The Solis Pavilion is a sleek, low-slung steel and stone pavilion framing jaw-dropping views of the San Jacinto Mountains. The design maximizes desert luxury with passive cooling structural elements, wide geometric copper roofs, and a shimmering, integrated sand-filtered swimming lagoon that runs underneath the main living area glass floor.',
    architect: 'Marmol Radziner',
    features: [
      'Under-floor Glass Living Lagoon Feature',
      'Passive-Cooling Desert Airflow Architecture',
      'Spectacular Copper Cantilever Sun Overhangs',
      'Private Desert Botanical Cactus Preserve Gardens',
      'Stardust Fireplace Lounge carved in local quartz',
      'Detached Luxury Glass-walled Writer\'s Casita Studio'
    ],
    specs: {
      'Roofing': 'Micro-treated copper sheeting, custom seam-welded',
      'Flooring': 'Acid-washed poured seamless gray concrete',
      'Climate': 'Underfloor radiant hydronic thermal heating & cooling',
      'Water': 'Bespoke reverse-osmosis sand biological filtration'
    },
    virtualTourUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false
  },
  {
    id: 'prop-6',
    title: 'Aura Summit Chalet',
    subtitle: 'Ultra-Modern Alpine Sanctuary',
    price: 9800000,
    location: '400 Ridge Crest Drive, Lake Tahoe',
    city: 'Lake Tahoe',
    state: 'California',
    beds: 5,
    baths: 5.5,
    sqft: 7900,
    yearBuilt: 2022,
    type: 'Mansion',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Commanding unmatched, panoramic views of the crystal-blue expanse of Lake Tahoe, Aura Summit Chalet merges classic peak architecture with modern state-of-the-art alpine design. Encased in beautiful blackened larch wood and towering pillars of cold mountain-split granite, the home features heated outdoor stone terracing that keeps snow clear year-round, leading to a stunning sunken outdoor jacuzzi.',
    architect: 'Olson Kundig Architects',
    features: [
      'Heated Outdoor Terrace & Living Area',
      'Sunken Mountain-Granite Spa Jacuzzi Lakeview Pool',
      'Black Larch Alpine Wood & Iron Framing',
      'Massive Two-Story Double Sided Slate Fireplace',
      'Dedicated Ski-In / Ski-Out Mudroom Lounge',
      'Private High-Altitude Oxygen Therapy Suite'
    ],
    specs: {
      'Cladding': 'Carbon-treated charred larch wood (Shou Sugi Ban)',
      'Masonry': 'Locally quarried Sierra granite blocks',
      'Thermal': 'Ultra-insulative triple glazed thermally broken steel framing',
      'Heating': 'Geothermal deep well hydronic floor coils'
    },
    virtualTourUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false
  }
];

export const AGENTS_DATA: Agent[] = [
  {
    id: 'agent-1',
    name: 'Sasha Sterling',
    role: 'Principal Broker & Founder',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80',
    email: 'sasha@luxeestates.com',
    phone: '+1 (310) 555-0190',
    experience: '18 Years',
    salesVolume: '$1.4 Billion',
    specialty: 'Bel-Air & Beverly Hills Estates',
    bio: 'Recognized globally as a premier leader in ultra-high-net-worth real estate, Sasha established Luxe Estates on the basic principle of uncompromised hyper-personalized advisory. Her discrete consultancy models serve sovereign wealth, iconic founders, and global families.'
  },
  {
    id: 'agent-2',
    name: 'Marcus Vance',
    role: 'Senior Executive Partner',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=400&q=80',
    email: 'marcus@luxeestates.com',
    phone: '+1 (310) 555-0142',
    experience: '12 Years',
    salesVolume: '$820 Million',
    specialty: 'Oceanfront Architecture & Penthouses',
    bio: 'Marcus has unparalleled knowledge of oceanfront architectural engineering and modern structural designs. His clients value his sharp valuation intelligence, negotiation discretion, and deep network of premier architectural creators.'
  },
  {
    id: 'agent-3',
    name: 'Elara Valmont',
    role: 'Director of International Development',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=400&q=80',
    email: 'elara@luxeestates.com',
    phone: '+1 (212) 555-0188',
    experience: '15 Years',
    salesVolume: '$950 Million',
    specialty: 'European Villas & Skyline Penthouses',
    bio: 'Dividing her time between Manhattan, Monaco, and Saint-Tropez, Elara is a cosmopolitan force who bridges global buyers with iconic legacy real estate. She holds deep credentials in luxury historical preservation advising.'
  },
  {
    id: 'agent-4',
    name: 'Christian Drake',
    role: 'Managing Partner, Coastal Division',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80',
    email: 'christian@luxeestates.com',
    phone: '+1 (305) 555-0112',
    experience: '8 Years',
    salesVolume: '$420 Million',
    specialty: 'Coastal Modernism & Deepwater Portfolios',
    bio: 'A native of Miami coastlines, Christian manages Luxe Estates\' coastal and deep-water slip portfolio. A certified yacht master, he offers unique dual land-and-sea advisories for waterfront luxury builders.'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't-1',
    client: 'Julian & Alessandra Rossi',
    company: 'Rossi Capital Group',
    quote: 'Luxe Estates handled our coastal acquisition in Big Sur with absolute, flawless military precision. Their access to off-market architectural monuments is simply peerless.',
    role: 'Managing Director & Founders',
    rating: 5
  },
  {
    id: 't-2',
    client: 'Sir Arthur Pendelton',
    company: 'Consolidated Trust',
    quote: 'Sasha is not just a broker; she is a master coordinator of high-end lifestyle design. The privacy guards, coordinate maps, and discrete negotiations were outstanding.',
    role: 'Chairman',
    rating: 5
  },
  {
    id: 't-3',
    client: 'Maya Lin',
    company: 'Lumin Tech',
    quote: 'Searching for a true minimalist concrete masterwork is remarkably difficult. Marcus spotted The Obsidian Pavilion before excavation even completed. Outstanding foresight.',
    role: 'CEO & Founder',
    rating: 5
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Solis Pavilion Obsidian Pool',
    category: 'Exterior',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
    location: 'Palm Springs, California'
  },
  {
    id: 'gal-2',
    title: 'Bel Air Vault Living Salon',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    location: 'Bel Air, California'
  },
  {
    id: 'gal-3',
    title: 'Statuary Travertine Detailing',
    category: 'Detail',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    location: 'New York City'
  },
  {
    id: 'gal-4',
    title: 'Sunken Oceanside Fire Pit',
    category: 'Lounge',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    location: 'Big Sur, California'
  },
  {
    id: 'gal-5',
    title: 'Double-Height Calacatta Bathhouse',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
    location: 'Key Biscayne, Florida'
  },
  {
    id: 'gal-6',
    title: 'Midnight Architectural Lighting Facade',
    category: 'Exterior',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    location: 'Bel Air, California'
  },
  {
    id: 'gal-7',
    title: 'Obsidian Steel Canopy & Roofline',
    category: 'Detail',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    location: 'Palm Springs, California'
  },
  {
    id: 'gal-8',
    title: 'Cantilever Forest Sky Deck',
    category: 'Lounge',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    location: 'Lake Tahoe, California'
  }
];
