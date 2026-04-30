'use client';

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { AlumniCard } from './AlumniCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Alumni {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  testimonial: string;
}

const ALUMNI_DATA: Alumni[] = [
  {
    id: '1',
    name: 'Pramesh K.',
    role: 'Azure DevOps',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    rating: 5,
    testimonial:
      'The Azure DevOps course was phenomenal. We got hands-on with Docker, Kubernetes, and CI/CD pipelines — tools that interservers actually use about. Pramesh\'s industry connections made a huge difference. I joined analytics at 20 LPA straight from Skillanic.',
  },
  {
    id: '2',
    name: 'Hari Krishna',
    role: 'React JS',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    rating: 5,
    testimonial:
      'Best decision I made was joining Skillanic for React JS. The trainer covered everything with real-world use cases, not just theory. The interview coaching sessions gave me the confidence I was lacking. Got placed at Wipro with a solid package!',
  },
  {
    id: '3',
    name: 'Ajay Munirajappa',
    role: 'Data Science',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    rating: 5,
    testimonial:
      'Ajay sir\'s Data Science course at Skillanic was outstanding. The combination of Python, ML algorithms and real dataset projects built my confidence completely. The 11-month internship during placement prep was exceptional. Absolutely recommend to anyone serious about switching to a tech career.',
  },
  {
    id: '4',
    name: 'Lena Williams',
    role: 'Cloud Engineering',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    rating: 5,
    testimonial:
      'The Azure Data Engineering course at Skillanic was truly transformative. They provide a deep understanding of cloud architectures, practical hands-on projects. With 12.8 LPA — Completed by Skillanic.',
  },
];

export function WhatOurAlumniSay() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: false,
    breakpoints: {
      '(max-width: 640px)': { dragFree: true },
    },
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Title */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">What Our Alumni Say</h2>
          </div>

          {/* Subtitle */}
          <div>
            <p className="text-gray-600 text-lg leading-relaxed">
              Real stories. Real transformations. Hear directly from our learners who upskilled
              with Skillanic, built confidence, and successfully launched their dream careers in
              tech.
            </p>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="relative">
          {/* Embla Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6 md:gap-8">
              {ALUMNI_DATA.map((alumni) => (
                <div
                  key={alumni.id}
                  className="flex-[0_0_100%] sm:flex-[0_0_calc(50%-12px)] md:flex-[0_0_calc(33.333%-16px)] min-w-0"
                >
                  <AlumniCard
                    name={alumni.name}
                    role={alumni.role}
                    image={alumni.image}
                    rating={alumni.rating}
                    testimonial={alumni.testimonial}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons - Hidden on Mobile, Visible on Tablet+ */}
          <div className="hidden sm:flex absolute -right-20 top-1/2 -translate-y-1/2 gap-3">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous testimonials"
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next testimonials"
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-12 md:mt-16">
          <button className="px-8 py-3 border-2 border-gray-900 text-gray-900 font-bold rounded-full hover:bg-gray-900 hover:text-white transition-all duration-300">
            VIEW ALL TESTIMONIALS
          </button>
        </div>
      </div>
    </section>
  );
}
