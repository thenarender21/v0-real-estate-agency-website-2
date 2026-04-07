'use client';

import { Property } from '@/lib/properties';
import Image from 'next/image';
import { Bed, Bath, Maximize2, MapPin, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PropertiesCardProps {
  property: Property;
  onEnquire: (property: Property) => void;
}

export default function PropertiesCard({ property, onEnquire }: PropertiesCardProps) {
  const formattedPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)} L`;
    }
    return `₹${price.toLocaleString()}`;
  };

  return (
    <div className="group bg-white rounded-[16px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-border overflow-hidden hover:shadow-[0_8px_40px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-2 flex flex-col h-full backdrop-blur-[10px]">
      {/* Image Container */}
      <div className="relative w-full h-64 overflow-hidden bg-slate-100">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <span className={cn(
            "px-3 py-1 rounded-full text-[10px] font-sans font-bold tracking-widest uppercase text-white shadow-lg",
            property.listingType === 'Sale' ? "bg-primary" : "bg-accent"
          )}>
            FOR {property.listingType.toUpperCase()}
          </span>
          {property.badge === 'FEATURED' && (
            <span className="px-3 py-1 rounded-full text-[10px] font-sans font-bold tracking-widest uppercase text-white bg-slate-800 shadow-lg">
              {property.badge}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-display font-bold text-primary transition-colors group-hover:text-accent line-clamp-1">
            {property.title}
          </h3>
          <div className="flex items-center gap-1.5 text-text-secondary text-sm">
            <MapPin size={16} className="text-accent" />
            <span className="font-sans font-medium">{property.location}</span>
          </div>
        </div>

        {/* Details Row */}
        <div className="flex items-center justify-between py-4 border-y border-slate-50 text-text-secondary">
          <div className="flex items-center gap-2">
            <Bed size={18} className="text-accent/60" />
            <span className="text-xs font-sans font-semibold tracking-wide uppercase">
              {property.beds} BHK
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Bath size={18} className="text-accent/60" />
            <span className="text-xs font-sans font-semibold tracking-wide uppercase">
              {property.baths} Bath
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Maximize2 size={18} className="text-accent/60" />
            <span className="text-xs font-sans font-semibold tracking-wide uppercase">
              {property.area} ft²
            </span>
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-2 mt-auto">
          <div className="space-y-0.5">
            <span className="text-[10px] font-sans font-bold text-text-secondary uppercase tracking-[0.1em]">Starting at</span>
            <p className="text-2xl font-sans font-bold text-primary tracking-tight">
              {formattedPrice(property.price)}
              {property.listingType === 'Rent' && <span className="text-xs font-normal text-text-secondary ml-1">/mo</span>}
            </p>
          </div>
          <button
            onClick={() => onEnquire(property)}
            className="group/btn flex items-center gap-2 px-5 py-3 rounded-full border border-primary text-primary font-sans font-bold text-xs hover:bg-primary hover:text-white transition-all duration-300"
          >
            View Details
            <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
