import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  accentDot?: boolean;
}

export function SectionHeader({ title, subtitle, accentDot = false }: SectionHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 px-6">
      
      {/* Left: Title */}
      <div className="flex items-start gap-2">
        {/* {accentDot && <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0" />} */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          {title}
        </h2>
      </div>

      {/* Right: Subtitle */}
      {subtitle && (
        <p className="text-lg text-gray-600 max-w-xl leading-relaxed md:text-right">
          {subtitle}
        </p>
      )}
    </div>
  );
}
