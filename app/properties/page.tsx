'use client';

import { useState, useMemo } from 'react';
import { properties } from '@/lib/properties';
import PropertiesCard from '@/components/PropertiesCard';
import FilterBar, { Filters } from '@/components/FilterBar';
import EnquiryModal from '@/components/EnquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Property } from '@/lib/properties';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS_PER_PAGE = 9;

export default function PropertiesPage() {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    listingType: 'All',
    bhk: 'All',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter properties
  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          property.title.toLowerCase().includes(searchLower) ||
          property.location.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Listing type filter
      if (filters.listingType !== 'All' && property.listingType !== filters.listingType) {
        return false;
      }

      // BHK filter
      if (filters.bhk !== 'All') {
        if (filters.bhk === '4+' && property.bhk < 4) return false;
        if (filters.bhk !== '4+' && property.bhk !== parseInt(filters.bhk)) return false;
      }

      return true;
    });
  }, [filters]);

  // Pagination
  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProperties = filteredProperties.slice(startIndex, endIndex);

  const handleFilterChange = (newFilters: Filters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      listingType: 'All',
      bhk: 'All',
    });
    setCurrentPage(1);
  };

  const handleEnquire = (property: Property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedProperty(null);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header Section */}
      <div className="bg-slate-900 text-white py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-4">
            <nav className="flex items-center gap-2 text-sm mb-4">
              <a href="/" className="text-orange-400 hover:text-orange-300">
                Home
              </a>
              <span className="text-slate-400">/</span>
              <span className="text-slate-300">Properties</span>
            </nav>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Explore Our Premium Properties
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            Discover a curated selection of luxury residential properties in Thane. Find your dream
            home with Thakurjee Properties.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <FilterBar onFilterChange={handleFilterChange} onClear={handleClearFilters} />

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Results Counter */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-slate-600 text-sm mb-1">
              Showing {startIndex + 1}-{Math.min(endIndex, filteredProperties.length)} of{' '}
              {filteredProperties.length} properties
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              {currentPage === 1
                ? filteredProperties.length > 0
                  ? 'Featured Properties'
                  : 'No properties found'
                : `Page ${currentPage}`}
            </h2>
          </div>
        </div>

        {/* Properties Grid */}
        {currentProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {currentProperties.map((property) => (
              <PropertiesCard
                key={property.id}
                property={property}
                onEnquire={handleEnquire}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-slate-600 text-lg mb-4">
              No properties match your search criteria.
            </p>
            <button
              onClick={handleClearFilters}
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border-2 border-slate-300 text-slate-900 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-lg font-bold transition-colors ${
                    currentPage === page
                      ? 'bg-orange-600 text-white'
                      : 'border-2 border-slate-300 text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border-2 border-slate-300 text-slate-900 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {/* CTA Banner */}
        <div className="mt-16 bg-primary rounded-lg p-8 md:p-12 text-primary-foreground text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-3">
            Didn&apos;t find what you&apos;re looking for?
          </h3>
          <p className="text-primary-foreground/80 text-lg mb-6 max-w-2xl mx-auto">
            Contact our team directly to get personalized recommendations for your dream property.
          </p>
          <button
            onClick={() => {
              const message = `Hi, I'm interested in finding a property that matches my requirements. Please help me find the right option.`;
              const whatsappLink = `https://wa.me/917972781688?text=${encodeURIComponent(message)}`;
              window.open(whatsappLink, '_blank');
            }}
            className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary font-bold py-3 px-8 rounded-lg transition-colors inline-block"
          >
            Chat with Our Team
          </button>
        </div>
      </div>

      {/* Enquiry Modal */}
      <EnquiryModal property={selectedProperty} isOpen={isModalOpen} onClose={handleModalClose} />

      {/* WhatsApp Button */}
      <WhatsAppButton />
    </main>
  );
}
