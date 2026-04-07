'use client';

import Link from 'next/link';
import { Home, Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Our Services', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
    quickLinks: [
      { name: 'All Listings', href: '/properties' },
      { name: 'Featured Homes', href: '/#properties' },
      { name: 'Buying Guide', href: '#' },
      { name: 'Testimonials', href: '/#testimonials' },
    ],
    contactInfo: [
      { icon: <Phone size={16} />, value: '07972781688' },
      { icon: <Mail size={16} />, value: 'contact@thakurjee.com' },
      { icon: <MapPin size={16} />, value: 'Thane West, Maharashtra' },
    ]
  };

  return (
    <footer className="bg-primary pt-24 pb-12 text-white relative overflow-hidden">
      {/* Decorative large logo in background */}
      <div className="absolute -bottom-20 -right-20 text-white/5 pointer-events-none transition-transform duration-1000">
        <Home size={400} strokeWidth={0.5} />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="p-2 bg-accent/20 rounded-lg group-hover:bg-accent transition-colors duration-300">
                <Home className="text-accent group-hover:text-primary" size={28} />
              </div>
              <span className="text-2xl font-display font-bold tracking-wide">
                Thakurjee Properties
              </span>
            </Link>
            <p className="text-white/60 font-sans leading-relaxed text-sm max-w-xs">
              Thakurjee Properties is Thane&apos;s leading real estate consultancy, offering premium 1, 2, and 3 BHK homes with a 20+ year legacy of excellence.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, idx) => (
                <Link 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700" style={{ animationDelay: '100ms' }}>
            <h4 className="text-lg font-display font-bold text-accent uppercase tracking-[0.1em] text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/70 font-sans hover:text-accent transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700" style={{ animationDelay: '200ms' }}>
            <h4 className="text-lg font-display font-bold text-accent uppercase tracking-[0.1em] text-sm">Resources</h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/70 font-sans hover:text-accent transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700" style={{ animationDelay: '300ms' }}>
            <h4 className="text-lg font-display font-bold text-accent uppercase tracking-[0.1em] text-sm">Contact Info</h4>
            <ul className="space-y-4">
              {footerLinks.contactInfo.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-white/70 font-sans text-sm group">
                   <div className="text-accent transition-transform group-hover:scale-110">{item.icon}</div>
                   {item.value}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Global Divider */}
        <div className="w-full h-[1px] bg-accent/20 mb-12" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-white/40 font-sans text-[12px] font-bold tracking-widest uppercase">
          <p>© {currentYear} Thakurjee Properties. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
