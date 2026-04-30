import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  accentDot?: boolean;
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Title */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">{title}</h2>
          </div>

          {/* Subtitle */}
          <div>
            <p className="text-gray-600 text-lg leading-relaxed">
              {subtitle}
            </p>
          </div>
        </div>
  );
}
