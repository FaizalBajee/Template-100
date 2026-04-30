'use client';

import React from 'react';
import { SectionHeader } from './SectionHeader';
import { WhyChooseCard } from './WhyChooseCard';
import { MessageCircle, Radio, LayoutGrid } from 'lucide-react';

export function WhyChooseUs() {
  const features = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: 'EMI-Friendly Fee Structure',
      description:
        'Affordable courses with flexible EMI options. Quality IT education shouldn\'t be a financial burden — we ensure learning is accessible to all.',
      benefit: 'Easy EMI Available',
    },
    {
      icon: <Radio className="w-8 h-8" />,
      title: 'Real-Time Project Training',
      description:
        'Work on 3-5 industry-scale projects per course. Build a portfolio that hiring managers actually notice — not toy projects from textbooks.',
      benefit: '3-5 Projects Per Course',
    },
    {
      icon: <LayoutGrid className="w-8 h-8" />,
      title: 'Industry Expert Trainers',
      description:
        'Every trainer brings 15+ years of hands-on industry experience. You learn directly from professionals who\'ve solved real enterprise-level problems.',
      benefit: '15+ Years Experience',
    }

  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <SectionHeader
            title="Why Choose Skillanic?"
            subtitle="We don't just teach — we transform careers with a hands-on, industry-driven approach that competitors simply can't match."
            accentDot={true}
          />
        </div>

        {/* Cards Grid */}
        <div className="overflow-hidden">
          <div className="flex gap-6 md:gap-8 animate-scroll w-max">
            {[...features, ...features].map((feature, index) => (
              <div
                key={index}
                className="min-w-[300px] max-w-[320px] flex-shrink-0"
              >
                <WhyChooseCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  benefit={feature.benefit}
                />
              </div>
            ))}
          </div>
        </div>


      </div>
    </section>
  );
}
