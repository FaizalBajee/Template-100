'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Courses', href: '#courses' },
  { label: 'About', href: '#about' },
  { label: 'Placements', href: '#placements' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Team', href: '#team' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-red-500">
              <div className="w-6 h-6 relative">
                <div className="absolute inset-0 flex items-center justify-center text-red-500 text-sm font-bold">S</div>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-900">SKILLANIC</span>
              <span className="text-xs text-gray-600 leading-none">LEARNING</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-gray-900 hover:text-red-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <Button className="hidden md:flex bg-red-500 hover:bg-red-600 text-white px-6 py-2 h-auto whitespace-nowrap gap-2">
            ENROLL NOW <span className="text-lg">→</span>
          </Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-900 hover:bg-gray-100"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block px-3 py-2 text-sm font-medium text-gray-900 hover:text-red-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Button className="w-full bg-red-500 hover:bg-red-600 text-white mt-4">
              ENROLL NOW →
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
