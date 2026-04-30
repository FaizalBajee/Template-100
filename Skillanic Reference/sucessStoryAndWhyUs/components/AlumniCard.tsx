import React from 'react';
import { Star } from 'lucide-react';

interface AlumniCardProps {
  name: string;
  role: string;
  image: string;
  rating: number;
  testimonial: string;
}

export function AlumniCard({ name, role, image, rating, testimonial }: AlumniCardProps) {
  return (
    <div className="bg-white rounded-lg p-6 md:p-8 border border-gray-200 hover:shadow-lg transition-shadow duration-300 relative">
      {/* Red Left Border Accent */}
      <div className="absolute left-0 top-0 w-1 h-12 bg-red-500 rounded-tr-lg" />

      {/* Profile Section */}
      <div className="flex items-start gap-4 mb-4">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1">
          <h3 className="font-bold text-gray-900">{name}</h3>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-red-500 text-red-500" />
        ))}
      </div>

      {/* Testimonial */}
      <p className="text-gray-700 text-sm leading-relaxed">{testimonial}</p>
    </div>
  );
}
