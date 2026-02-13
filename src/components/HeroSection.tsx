'use client';

import { colors } from '@/config/colors';
import { fonts } from '@/config/fonts';

export function HeroSection() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="/hero-fallback.jpg"
        >
          <source
            src="https://www.pexels.com/fr-fr/download/video/5319747/"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          background: colors.gradients.heroOverlay,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1
          className={`${fonts.presets.h1} mb-6`}
          style={{ color: colors.text.onDark }}
        >
          Your Ultimate Workout Tracker
        </h1>
        <p
          className={`${fonts.presets.bodyLarge} mb-10`}
          style={{ color: colors.accent }}
        >
          Track. Achieve. Grow.
        </p>
        <button
          className={`${fonts.presets.buttonLarge} px-10 md:px-12 lg:px-12 py-4 md:py-5 rounded-lg text-white transition-all hover:shadow-2xl hover:-translate-y-2 min-w-[250px] md:min-w-[280px] text-lg md:text-xl font-bold font-outfit`}
          style={{ 
            backgroundColor: colors.primary, 
            color: colors.text.primary,
          }}
        >
          Get Started
        </button>
      </div>
    </section>
  );
}
