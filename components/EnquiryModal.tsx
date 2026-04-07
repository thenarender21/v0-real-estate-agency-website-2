'use client';

import { useState } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { Property } from '@/lib/properties';

interface EnquiryModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function EnquiryModal({ property, isOpen, onClose }: EnquiryModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    if (!property || !formData.name || !formData.phone) {
      alert('Please fill in all required fields');
      return;
    }

    const message = `Hi, I'm interested in ${property.title} located at ${property.location}. 
Price: ${property.price >= 10000000 ? `₹${(property.price / 10000000).toFixed(1)} Cr` : `₹${(property.price / 100000).toFixed(1)} L`}
Area: ${property.area} sqft
BHK: ${property.bhk}
My name is ${formData.name} and my phone number is ${formData.phone}. 
Please provide more details about this property.`;

    const whatsappLink = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappLink, '_blank');

    // Reset form and close
    setFormData({ name: '', email: '', phone: '' });
    onClose();
  };

  if (!isOpen || !property) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-orange-600 text-white px-6 py-4 flex items-center justify-between">
          <h2 className="font-bold text-lg">Property Enquiry</h2>
          <button onClick={onClose} className="hover:bg-orange-700 p-1 rounded transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Property Summary */}
          <div className="mb-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
            <p className="font-bold text-slate-900 text-sm mb-1">{property.title}</p>
            <p className="text-xs text-slate-600 mb-2">{property.location}</p>
            <div className="flex justify-between items-center">
              <span className="font-bold text-orange-600">
                {property.price >= 10000000
                  ? `₹${(property.price / 10000000).toFixed(1)} Cr`
                  : `₹${(property.price / 100000).toFixed(1)} L`}
              </span>
              <span className="text-xs bg-slate-200 text-slate-700 px-2 py-1 rounded">
                {property.area} sqft
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleWhatsApp} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-1">
                Full Name <span className="text-orange-600">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-3 py-2 border-2 border-slate-300 rounded-lg focus:border-orange-600 focus:outline-none text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-900 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full px-3 py-2 border-2 border-slate-300 rounded-lg focus:border-orange-600 focus:outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-900 mb-1">
                Phone Number <span className="text-orange-600">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full px-3 py-2 border-2 border-slate-300 rounded-lg focus:border-orange-600 focus:outline-none text-sm"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 mt-6"
            >
              <MessageCircle size={18} />
              Send via WhatsApp
            </button>

            <p className="text-xs text-slate-500 text-center mt-3">
              We&apos;ll send your enquiry via WhatsApp for faster response
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
