'use client';

import { useState } from 'react';
import { colors } from '@/config/colors';
import { fonts } from '@/config/fonts';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 w-full z-50 border-b shadow-sm"
      style={{ backgroundColor: colors.background, borderColor: colors.border }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className={`${fonts.presets.h4} font-bold`}
            style={{ color: colors.primary }}
          >
            GYMIX
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {['Features', 'Pricing', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`${fonts.sizes.bodySmall} transition-colors`}
                style={{ color: colors.text.primary }}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex gap-4">
            <button
              className="border-2 border-shamrock text-shamrock px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-semibold text-sm md:text-base hover:bg-shamrock hover:text-aztec hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              Login
            </button>
            <button
              className="bg-shamrock text-aztec px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-semibold text-sm md:text-base hover:bg-green-600 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: colors.text.primary }}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t" style={{ borderColor: colors.border }}>
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['Features', 'Pricing', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`block px-3 py-2 rounded-md text-base ${fonts.weights.medium} transition-colors`}
                  style={{ color: colors.text.primary }}
                >
                  {item}
                </a>
              ))}
              <div className="flex flex-col gap-2 pt-2">
                <button
                  className="w-full font-semibold px-6 py-3 border-2 border-shamrock text-shamrock rounded-lg hover:bg-shamrock hover:text-aztec transition-all duration-300 cursor-pointer"
                >
                  Login
                </button>
                <button
                  className="w-full font-bold px-6 py-3 bg-shamrock text-aztec rounded-lg hover:bg-green-600 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
