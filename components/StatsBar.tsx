'use client';

import { useState, useEffect, useRef } from 'react';
import { Home, Users, CheckCircle, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatItemProps {
  id: number;
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix?: string;
  showDivider?: boolean;
}

function StatItem({ icon, value, label, suffix = '', showDivider }: StatItemProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) setIsVisible(true);
    });
    
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div 
      ref={domRef}
      className={cn(
        "flex flex-col items-center justify-center p-8 text-center relative w-full",
        showDivider && "md:after:content-[''] md:after:absolute md:after:right-0 md:after:top-1/4 md:after:h-1/2 md:after:w-[1px] md:after:bg-accent/30"
      )}
    >
      <div className="mb-4 text-accent animate-in fade-in zoom-in duration-700">
        {icon}
      </div>
      <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2 tracking-tight">
        {count}{suffix}
      </div>
      <div className="text-sm font-sans font-medium text-white/70 uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}

export function StatsBar() {
  const stats = [
    { id: 1, icon: <Home size={32} />, value: 50, label: 'PREMIUM LISTINGS', suffix: '+' },
    { id: 2, icon: <Users size={32} />, value: 1200, label: 'HAPPY FAMILIES', suffix: '+' },
    { id: 3, icon: <CheckCircle size={32} />, value: 20, label: 'YEARS OF TRUST', suffix: '+' },
    { id: 4, icon: <Award size={32} />, value: 4.9, label: 'GOOGLE RATING', suffix: '★' },
  ];

  return (
    <section className="bg-primary py-12 md:py-20 relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -mr-48 -mt-48 transition-transform duration-1000 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48 -mb-48 transition-transform duration-1000 animate-pulse" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-0">
          {stats.map((stat, idx) => (
            <StatItem 
              key={stat.id} 
              {...stat} 
              showDivider={idx !== stats.length - 1} 
              id={stat.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
