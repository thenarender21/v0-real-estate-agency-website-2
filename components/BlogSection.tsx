'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: '5 Things to Know Before Buying Your First Home in Thane',
    category: 'BUYING GUIDE',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    excerpt: 'Thane is the fastest-growing area in Mumbai. Here is what you must check before signing...'
  },
  {
    id: 2,
    title: 'Top Interior Design Trends for Modern Apartments 2025',
    category: 'DESIGN TIPS',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    excerpt: 'Make your 2 BHK feel like a penthouse with these simple, expert-vetted minimalist design tips.'
  },
  {
    id: 3,
    title: 'Why Thane is the Best Real Estate Investment',
    category: 'MARKET TRENDS',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    excerpt: 'With upcoming infrastructure developments, property prices are expected to rise. Learn more...'
  }
];

export function BlogSection() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-16 text-center animate-in fade-in slide-in-from-bottom-5 duration-1000">
          <span className="text-[12px] font-sans font-bold text-accent uppercase tracking-[0.2em] mb-4 inline-block px-1">
            EXPERT INSIGHTS
          </span>
          <h2 className="mb-4">
            Property Tips & Trends
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto font-sans leading-relaxed">
            Stay updated with the latest in real estate, from investment opportunities to interior design inspiration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post, idx) => (
            <div 
              key={post.id} 
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-slate-100 flex flex-col h-full animate-in fade-in slide-in-from-bottom-10 duration-700"
              style={{ animationDelay: `${idx * 200}ms` }}
            >
              <div className="relative h-60 overflow-hidden bg-slate-100">
                <Image 
                  src={post.image} 
                  alt={post.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col space-y-4">
                <span className="text-[10px] font-sans font-bold text-accent uppercase tracking-widest px-1">
                  {post.category}
                </span>
                <h3 className="line-clamp-2 transition-colors group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="text-sm text-text-secondary line-clamp-2 font-sans flex-1">
                  {post.excerpt}
                </p>
                <div className="pt-4 border-t border-slate-50">
                  <button className="flex items-center gap-2 text-xs font-sans font-bold text-primary group-hover:text-accent transition-colors">
                    Read More 
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
