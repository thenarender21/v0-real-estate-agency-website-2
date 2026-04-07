'use client';

import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import FilterBar from '@/components/FilterBar';
import { PropertyGrid } from '@/components/PropertyGrid';
import { StatsBar } from '@/components/StatsBar';
import { AboutSection } from '@/components/AboutSection';
import { Testimonials } from '@/components/Testimonials';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { useEffect } from 'react';

export default function Home() {
  // Simple scroll animation observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      
      <Hero />
      
      {/* Search Filter Bar overlapping the Hero */}
      <FilterBar 
        onFilterChange={(f) => console.log('Home Filter:', f)}
        onClear={() => console.log('Home Clear')}
        className="-mt-20 md:-mt-24 lg:-mt-28 mb-12"
      />
      
      <div className="reveal">
        <StatsBar />
      </div>

      <div className="reveal">
        <PropertyGrid />
      </div>

      <div className="reveal">
        <AboutSection />
      </div>

      <div className="reveal">
        <Testimonials />
      </div>

      <div className="reveal">
        <ContactForm />
      </div>

      <Footer />
      
      <WhatsAppButton />
    </main>
  );
}
