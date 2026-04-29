'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { AchievementBadge } from '@/components/achievement-badge'
import { StatCard } from '@/components/stat-card'
import { Award, BookOpen, Star } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="flex flex-col justify-center space-y-6">
            {/* Badge */}
            <div>
              <AchievementBadge />
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Transform Your Career with Industry-Ready Skills
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-lg leading-relaxed">
              Placement-focused IT training with real-world projects, expert mentors & dedicated career support. Learn from industry professionals with 15+ years of experience.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 h-auto text-base font-semibold gap-2 whitespace-nowrap">
                EXPLORE COURSES <span className="text-lg">→</span>
              </Button>
              <Button
                variant="outline"
                className="border-2 border-gray-900 text-gray-900 hover:bg-gray-50 px-8 py-6 h-auto text-base font-semibold"
              >
                ENROLL NOW
              </Button>
            </div>

            {/* Stats Row */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-200">
              {/* Students Placed */}
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-3">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-8 h-8 rounded-full border-2 border-white ${
                          i === 0 ? 'bg-gray-700' :
                          i === 1 ? 'bg-gray-400' :
                          i === 2 ? 'bg-teal-600' :
                          'bg-red-500'
                        }`}
                      />
                    ))}
                    <div className="w-8 h-8 rounded-full bg-red-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                      +
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">5,000+ Students Placed</div>
                  </div>
                </div>
              </div>

              {/* Hiring Support */}
              <div className="flex-1 flex items-center gap-3 border-l border-gray-300 pl-4 sm:pl-6">
                <div>
                  <div className="text-2xl font-bold text-gray-900">100%</div>
                  <div className="text-sm text-gray-600">Hiring Support</div>
                </div>
              </div>

              {/* Rating */}
              <div className="flex-1 flex items-center gap-2 border-l border-gray-300 pl-4 sm:pl-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-red-500 text-red-500"
                    />
                  ))}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">4.9 Google Rating</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Hero Image with Floating Cards */}
          <div className="relative flex justify-center items-center">
            {/* Main Image */}
            <div className="relative w-full aspect-square max-w-md">
              <Image
                src="/hero-image.jpg"
                alt="Professional working on laptop"
                fill
                className="object-cover rounded-3xl shadow-xl"
                priority
              />
            </div>

            {/* Floating Card - Courses */}
            <div className="absolute top-12 right-0 bg-white rounded-xl shadow-lg p-4 border border-gray-100 sm:w-48 w-40">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5 text-red-500 flex-shrink-0" />
                <div>
                  <div className="text-lg font-bold text-gray-900">17+</div>
                  <div className="text-xs text-gray-600">Courses Available</div>
                </div>
              </div>
            </div>

            {/* Floating Card - Placement */}
            <div className="absolute bottom-16 left-0 bg-white rounded-xl shadow-lg p-4 border border-gray-100 sm:w-48 w-40">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-red-500 flex-shrink-0" />
                <div>
                  <div className="text-lg font-bold text-gray-900">100%</div>
                  <div className="text-xs text-gray-600">Placement Assistance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
