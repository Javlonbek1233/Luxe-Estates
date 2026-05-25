import React, { useState } from 'react';
import { Property } from '../data/properties';
import { Heart,BedDouble, Bath, Maximize2, ArrowUpRight, Sparkles } from 'lucide-react';

interface PropertyCardProps {
  key?: string;
  property: Property;
  onViewDetails: (property: Property) => void;
}

export default function PropertyCard({ property, onViewDetails }: PropertyCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [hovered, setHovered] = useState(false);

  const pricePerSqft = Math.round(property.price / property.sqft);

  return (
    <div
      className="bg-white border border-[#e5e0d8] overflow-hidden rounded-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group flex flex-col justify-between"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      id={`property-card-${property.id}`}
    >
      {/* Property Visual Header Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-110"
          referrerPolicy="no-referrer"
        />

        {/* Dynamic Black Linear Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none" />

        {/* Top Floating Actions */}
        <div className="absolute top-4 inset-x-4 flex justify-between items-center z-10 pointer-events-auto">
          {/* Badge */}
          <span className="bg-[#121212]/90 backdrop-blur-md px-3 py-1 text-[10px] tracking-widest text-[#faf8f2] border border-[#e5e0d8]/10 uppercase rounded shadow-md">
            {property.type}
          </span>

          {/* Favoriting toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-md cursor-pointer ${
              isLiked
                ? 'bg-red-500 text-white'
                : 'bg-white/90 hover:bg-white text-gray-700 hover:text-red-500 backdrop-blur-sm'
            }`}
            title="Save property"
          >
            <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} className={isLiked ? 'scale-110' : ''} />
          </button>
        </div>

        {/* Quick detail panel on bottom - visible on hover or mobile */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white z-10 pointer-events-none">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#d4af37] font-semibold">
              {property.subtitle}
            </span>
            <h4 className="font-serif text-lg font-medium leading-tight mt-0.5">
              {property.title}
            </h4>
          </div>
          <div className="text-right">
            <span className="bg-[#d4af37] text-black text-[10px] uppercase font-sans tracking-wider font-bold px-2 py-0.5 rounded">
              Elite
            </span>
          </div>
        </div>
      </div>

      {/* Property specs details container */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Price & Price/sqft */}
          <div className="flex justify-between items-baseline mb-3">
            <span className="text-2xl font-serif text-[#121212] font-semibold text-gold-gradient">
              ${property.price.toLocaleString()}
            </span>
            <span className="text-[10px] text-gray-400 font-sans uppercase">
              ${pricePerSqft}/sqft
            </span>
          </div>

          {/* Location Line */}
          <p className="text-xs text-gray-500 font-sans tracking-wide leading-relaxed line-clamp-1 mb-4">
            {property.location}
          </p>

          <hr className="border-gray-100 my-3" />

          {/* core specifications grid */}
          <div className="grid grid-cols-3 gap-2 text-center text-gray-600 font-sans py-1">
            <div className="flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-wider text-gray-400">Suites</span>
              <div className="flex items-center gap-1 mt-1 text-xs text-[#121212] font-medium">
                <BedDouble size={14} className="text-[#d4af37]" />
                <span>{property.beds}</span>
              </div>
            </div>
            <div className="flex flex-col items-center border-x border-gray-100">
              <span className="text-[10px] uppercase tracking-wider text-gray-400">Baths</span>
              <div className="flex items-center gap-1 mt-1 text-xs text-[#121212] font-medium">
                <Bath size={14} className="text-[#d4af37]" />
                <span>{property.baths}</span>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-wider text-gray-400">Sqft</span>
              <div className="flex items-center gap-1 mt-1 text-xs text-[#121212] font-medium">
                <Maximize2 size={14} className="text-[#d4af37]" />
                <span>{property.sqft.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Details CTA */}
        <div className="mt-5 pt-3 border-t border-gray-100">
          <button
            onClick={() => onViewDetails(property)}
            className="w-full py-3 border border-[#d4af37]/30 bg-[#fbfaf8] hover:bg-[#121212] hover:border-transparent text-gray-700 hover:text-white font-sans text-xs uppercase tracking-widest font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Explore Architecture</span>
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
