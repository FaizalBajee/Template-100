'use client';

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { SuccessStoryCard } from './SuccessStoryCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Story {
  id: string;
  salary: string;
  studentName: string;
  studentRole: string;
  studentImage: string;
  company: string;
}

const STORIES: Story[] = [
  {
    id: '1',
    salary: '₹12.8 LPA',
    studentName: 'Uditesh Rudranath',
    studentRole: 'Azure Data Engineering',
    studentImage:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    company: 'Deloitte',
  },
  {
    id: '2',
    salary: '₹15.5 LPA',
    studentName: 'Priya Sharma',
    studentRole: 'Full Stack Developer',
    studentImage:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    company: 'Google',
  },
  {
    id: '3',
    salary: '₹18.2 LPA',
    studentName: 'Rajesh Kumar',
    studentRole: 'Cloud Architect',
    studentImage:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    company: 'Microsoft',
  },
];

export function SuccessStories() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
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

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Success Stories from Our Recent Placements
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Real students. Real career growth. Explore how Skillanic learners are achieving
                high-paying roles in top companies through industry-ready skills.
              </p>
            </div>

            {/* CTA Button */}
            <button className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold px-6 py-3 rounded transition-colors duration-300">
              EXPLORE STORIES
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>
          </div>

          {/* Right Carousel */}
          <div className="space-y-6">
            {/* Carousel Container */}
            <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
              <div className="flex">
                {STORIES.map((story) => (
                  <div key={story.id} className="min-w-full">
                    <SuccessStoryCard
                      salary={story.salary}
                      studentName={story.studentName}
                      studentRole={story.studentRole}
                      studentImage={story.studentImage}
                      company={story.company}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-end gap-4">
              <button
                onClick={scrollPrev}
                disabled={!canScrollPrev}
                className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                aria-label="Previous story"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={scrollNext}
                disabled={!canScrollNext}
                className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                aria-label="Next story"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
