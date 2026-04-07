'use client';

import { useState } from 'react';
import Link from 'next/link';
import { properties } from '@/lib/properties';
import PropertiesCard from './PropertiesCard';
import EnquiryModal from './EnquiryModal';
import { Property } from '@/lib/properties';
import { ArrowRight } from 'lucide-react';

export function PropertyGrid() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEnquire = (property: Property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedProperty(null);
  };

  // Get only featured or first 6 properties for the homepage
  const featuredProperties = properties.filter(p => p.badge === 'FEATURED').slice(0, 6);
  const displayProperties = featuredProperties.length > 0 ? featuredProperties : properties.slice(0, 6);

  return (
    <section id="properties" className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <span className="text-[12px] font-sans font-bold text-accent uppercase tracking-[0.2em] mb-4 inline-block">
            OUR LISTINGS
          </span>
          <h2 className="mb-4">
            Featured Properties in Thane
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Explore our curated selection of 1, 2 & 3 BHK premium homes, meticulously verified for quality and value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {displayProperties.map((property, idx) => (
            <div 
              key={property.id} 
              className="animate-in fade-in slide-in-from-bottom-10 duration-700"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <PropertiesCard 
                property={property} 
                onEnquire={handleEnquire}
              />
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link 
            href="/properties" 
            className="group flex items-center justify-center gap-3 px-10 py-4 bg-primary text-white rounded-full font-sans font-bold shadow-xl hover:bg-primary/90 transition-all hoverScale mx-auto w-fit"
          >
            View All 50+ Properties
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-2" />
          </Link>
        </div>
      </div>

      <EnquiryModal 
        property={selectedProperty} 
        isOpen={isModalOpen} 
        onClose={handleModalClose} 
      />
    </section>
  );
}
