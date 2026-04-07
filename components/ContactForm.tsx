'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ContactForm() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [activeInput, setActiveInput] = useState<string | null>(null);

  return (
    <section id="contact" className="py-24 bg-surface px-4">
      <div className="max-w-7xl mx-auto overflow-hidden bg-white rounded-3xl shadow-2xl flex flex-col lg:flex-row">
        {/* Left Panel: Contact Info (Deep Blue) */}
        <div className="lg:w-1/2 bg-primary p-12 md:p-16 text-white flex flex-col justify-between">
          <div className="space-y-12">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/20 rounded-lg">
                <Home className="text-accent" size={32} />
              </div>
              <span className="text-2xl font-display font-bold text-white tracking-wide">
                Thakurjee Properties
              </span>
            </div>

            <div className="space-y-8">
              <h2 className="text-white">Get in Touch</h2>
              <p className="text-white/70 font-sans leading-relaxed max-w-sm">
                Have questions about a property or need expert advice? Our team is here to help you every step of the way.
              </p>

              <div className="space-y-6">
                {[
                  { icon: <Phone size={20} />, label: 'Call Us', value: '07972781688' },
                  { icon: <Mail size={20} />, label: 'Email Us', value: 'contact@thakurjee.com' },
                  { icon: <MapPin size={20} />, label: 'Address', value: 'Thane West, Maharashtra' },
                  { icon: <Clock size={20} />, label: 'Office Hours', value: 'Mon - Sun: 9:00 AM - 8:00 PM' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 group">
                    <div className="mt-1 p-2 bg-white/10 rounded-lg text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-sans font-bold text-white/50 uppercase tracking-[0.2em]">{item.label}</p>
                      <p className="text-lg font-sans font-medium text-white group-hover:text-accent transition-colors">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-12 border-t border-white/10">
            <a
              href="https://wa.me/917972781688"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-4 bg-accent text-primary rounded-full font-sans font-bold hover:bg-accent/90 transition-all hoverScale shadow-lg shadow-accent/20"
            >
              <MessageCircle size={24} />
              Connect via WhatsApp
            </a>
          </div>
        </div>

        {/* Right Panel: Form (White) */}
        <div className="lg:w-1/2 p-12 md:p-16">
          <div className="mb-12">
             <span className="text-[12px] font-sans font-bold text-accent uppercase tracking-[0.2em] mb-4 inline-block px-1">
              SEND A MESSAGE
            </span>
            <h2 className="text-primary leading-tight">We&apos;re Here To Assist You</h2>
          </div>

          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Name Input */}
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Your Name"
                  className={cn(
                    "w-full px-0 py-3 bg-transparent border-b-2 border-slate-200 focus:border-accent text-primary outline-none transition-all placeholder:text-transparent peer pt-6",
                    activeInput === 'name' || formState.name ? "border-accent" : ""
                  )}
                  onFocus={() => setActiveInput('name')}
                  onBlur={() => setActiveInput(null)}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
                <label className={cn(
                  "absolute left-0 top-0 text-text-secondary transition-all pointer-events-none uppercase font-sans font-bold tracking-widest leading-6",
                  activeInput === 'name' || formState.name ? "text-[10px] -top-2 text-accent" : "text-sm top-3"
                )}>
                  Your Name
                </label>
              </div>

              {/* Email Input */}
              <div className="relative group">
                <input
                  type="email"
                  placeholder="Email Address"
                  className={cn(
                    "w-full px-0 py-3 bg-transparent border-b-2 border-slate-200 focus:border-accent text-primary outline-none transition-all placeholder:text-transparent peer pt-6",
                    activeInput === 'email' || formState.email ? "border-accent" : ""
                  )}
                  onFocus={() => setActiveInput('email')}
                  onBlur={() => setActiveInput(null)}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
                <label className={cn(
                  "absolute left-0 top-0 text-text-secondary transition-all pointer-events-none uppercase font-sans font-bold tracking-widest leading-6",
                  activeInput === 'email' || formState.email ? "text-[10px] -top-2 text-accent" : "text-sm top-3"
                )}>
                  Email Address
                </label>
              </div>
            </div>

            <div className="relative group">
              <input
                type="tel"
                placeholder="Phone Number"
                className={cn(
                  "w-full px-0 py-3 bg-transparent border-b-2 border-slate-200 focus:border-accent text-primary outline-none transition-all placeholder:text-transparent peer pt-6",
                  activeInput === 'phone' || formState.phone ? "border-accent" : ""
                )}
                onFocus={() => setActiveInput('phone')}
                onBlur={() => setActiveInput(null)}
                onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
              />
              <label className={cn(
                "absolute left-0 top-0 text-text-secondary transition-all pointer-events-none uppercase font-sans font-bold tracking-widest leading-6",
                activeInput === 'phone' || formState.phone ? "text-[10px] -top-2 text-accent" : "text-sm top-3"
              )}>
                Phone Number
              </label>
            </div>

            <div className="relative group">
              <textarea
                placeholder="Your Message"
                rows={4}
                className={cn(
                  "w-full px-0 py-3 bg-transparent border-b-2 border-slate-200 focus:border-accent text-primary outline-none transition-all resize-none placeholder:text-transparent peer pt-6",
                  activeInput === 'message' || formState.message ? "border-accent" : ""
                )}
                onFocus={() => setActiveInput('message')}
                onBlur={() => setActiveInput(null)}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              />
              <label className={cn(
                "absolute left-0 top-0 text-text-secondary transition-all pointer-events-none uppercase font-sans font-bold tracking-widest leading-6",
                activeInput === 'message' || formState.message ? "text-[10px] -top-2 text-accent" : "text-sm top-3"
              )}>
                Your Message
              </label>
            </div>

            <button
               type="submit"
               className="w-full flex items-center justify-center gap-3 py-5 bg-primary text-white rounded-full font-sans font-bold hover:bg-primary/90 transition-all hoverScale shadow-xl shadow-primary/20 mt-12 group"
            >
              Send Your Message
              <Send size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
