'use client';

import Link from 'next/link';
import { MessageCircle, Star, ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative h-screen bg-transparent overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-700" 
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&q=80")',
          backgroundAttachment: 'fixed'
        }}
      />
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#1B3A6B]/80 via-[#1B3A6B]/70 to-[#1B3A6B]/90" />

      {/* Hero Content */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 flex flex-col items-center justify-center text-center animate-in fade-in duration-1000">
        <div className="mb-6 py-1 px-4 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full inline-block">
          <p className="text-[12px] font-sans font-bold tracking-[0.2em] text-accent uppercase">
            TRUSTED SINCE 2005 · THANE'S #1 PROPERTY EXPERTS
          </p>
        </div>

        <h1 className="text-white mb-6 max-w-5xl text-balance text-5xl md:text-7xl font-sans font-extrabold tracking-tight">
          Find Your Perfect Home in Thane
        </h1>

        <p className="text-white/80 text-lg md:text-xl font-sans max-w-2xl mb-12 leading-relaxed text-pretty">
          20+ years of trust · 4.9★ Google Rating · Premium 1, 2 & 3 BHK homes in Thane West
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16">
          <Link
            href="/properties"
            className="px-8 py-4 bg-accent text-primary rounded-full font-sans font-bold shadow-lg hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            Browse Properties
            <ArrowRight size={18} />
          </Link>
          <a
            href="https://wa.me/917972781688"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-sans font-bold hover:bg-white/10 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle size={20} />
            WhatsApp Us
          </a>
        </div>

        {/* Glassmorphism Badge */}
        <div className="py-3 px-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-full shadow-2xl flex items-center gap-3 animate-bounce shadow-orange-500/20">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className="fill-accent text-accent" />
            ))}
          </div>
          <span className="text-white text-sm font-sans font-semibold">
            4.9 · 49 Google Reviews
          </span>
        </div>
      </div>
      
      {/* Bottom Curve/Transition */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent z-20 pointer-events-none" />
    </section>
  );
}
