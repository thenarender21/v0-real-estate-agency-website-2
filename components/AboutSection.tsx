'use client';

import Image from 'next/image';
import { Check } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Image with offsets */}
          <div className="relative group">
            {/* Decorative Gold Accent Behind Image */}
            <div className="absolute -top-4 -left-4 w-2/3 h-2/3 border-2 border-accent rounded-3xl z-0 transition-transform duration-700 group-hover:-translate-x-2 group-hover:-translate-y-2 pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-2/3 h-2/3 border-2 border-accent rounded-3xl z-0 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2 pointer-events-none" />
            
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square lg:aspect-[4/5]">
              <Image 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" 
                alt="Expert Real Estate Consulting" 
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            
            {/* Minimal Stat Badge */}
            <div className="absolute top-1/2 -right-10 z-20 bg-primary p-6 rounded-2xl shadow-2xl -translate-y-1/2 hidden md:block animate-in slide-in-from-right-10 duration-1000">
              <div className="text-4xl font-display font-bold text-accent mb-1">20+</div>
              <div className="text-xs font-sans font-bold text-white uppercase tracking-widest leading-tight">
                Years of Excellence <br /> in Real Estate
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="space-y-8 animate-in slide-in-from-bottom-10 duration-1000">
            <div className="space-y-4">
              <span className="text-[12px] font-sans font-bold text-accent uppercase tracking-[0.2em]">
                ESTABLISHED SINCE 2005
              </span>
              <h2 className="leading-snug">
                The Most Trusted Real Estate Partner in Thane
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed">
                Thakurjee Properties has been a beacon of trust for over two decades. We specialize in providing families with the perfect living spaces in Thane, focusing on quality, transparency, and long-term value.
              </p>
            </div>

            {/* Feature List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Verified Properties',
                'Transparent Transactions',
                'Expert Local Knowledge',
                'End-to-end Assistance'
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-sm font-sans font-bold text-primary">{feature}</span>
                </div>
              ))}
            </div>

            {/* Quote Block */}
            <div className="p-8 border-l-4 border-accent bg-primary/5 rounded-r-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                 <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 12.5523 13.5693 13 13.017 13H12.017V21H14.017ZM6.017 21L6.017 18C6.017 16.8954 6.91243 16 8.017 16H11.017C11.5693 16 12.017 15.5523 12.017 15V9C12.017 8.44772 11.5693 8 11.017 8H7.017C6.46472 8 6.017 8.44772 6.017 9V12C6.017 12.5523 5.56929 13 5.017 13H4.017V21H6.017Z"/></svg>
              </div>
              <p className="text-primary italic font-medium leading-relaxed relative z-10">
                &quot;Our mission is to help you find a place where memories are built. We don&apos;t just sell houses; we help you find home.&quot;
              </p>
              <div className="mt-4 font-sans font-bold text-accent uppercase tracking-widest text-[10px]">
                MUKUND THAKUR · FOUNDER
              </div>
            </div>

            <button className="px-10 py-4 bg-primary text-white rounded-full font-sans font-bold shadow-lg hover:bg-primary/90 hoverScale mt-4">
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
