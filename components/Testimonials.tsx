'use client';

import Image from 'next/image';
import { testimonials } from '@/lib/properties';
import { Star, MessageCircle, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative large quotes background */}
      <div className="absolute top-10 right-10 text-accent/5 pointer-events-none transition-transform duration-1000 group-hover:scale-110">
        <Quote size={300} strokeWidth={0.5} fill="currentColor" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="mb-20 text-center animate-in fade-in slide-in-from-bottom-5 duration-1000">
          <span className="text-[12px] font-sans font-bold text-accent uppercase tracking-[0.2em] mb-4 inline-block px-1">
            CLIENT EXPERIENCES
          </span>
          <h2 className="mb-4">
            Hear From Our Happy Families
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto font-sans leading-relaxed">
            Over 20 years of building relationships and helping families find their perfect homes in Thane.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group p-8 bg-white rounded-3xl border-t-4 border-t-accent shadow-[0_8px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_50px_rgba(0,0,0,0.10)] transition-all duration-500 hover:-translate-y-2 relative animate-in fade-in slide-in-from-bottom-10 duration-700"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Decorative small quote */}
              <div className="text-accent/10 absolute top-4 right-4 group-hover:text-accent/20 transition-colors">
                <Quote size={40} fill="currentColor" />
              </div>

              <div className="flex gap-0.5 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>

              <p className="text-text-secondary mb-8 leading-relaxed italic font-sans text-sm">
                &quot;{testimonial.text}&quot;
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-50 mt-auto">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-50 group-hover:border-accent/30 transition-all">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div>
                  <p className="text-lg font-display font-bold text-primary">{testimonial.name}</p>
                  <p className="text-[10px] font-sans font-bold text-text-secondary uppercase tracking-[0.1em]">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Google Reviews Badge */}
        <div className="mt-20 flex flex-col items-center animate-in fade-in slide-in-from-bottom-5 duration-1000">
           <div className="bg-slate-50 px-8 py-4 rounded-full border border-slate-200 flex items-center gap-4 shadow-sm hover:shadow-md transition-all cursor-pointer group">
              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <div className="h-6 w-[1px] bg-slate-300" />
              <div className="flex flex-col items-start leading-tight">
                <div className="flex gap-0.5 mb-0.5">
                   {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-[12px] font-sans font-bold text-primary uppercase tracking-tighter">
                  4.9 · 49 REVIEWS ON GOOGLE
                </p>
              </div>
           </div>
        </div>
      </div>
    </section>
  )
}
