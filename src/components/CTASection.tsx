'use client';

import { colors } from '@/config/colors';
import { fonts } from '@/config/fonts';

export function CTASection() {
  return (
    <section className="py-32 md:py-40 min-h-screen bg-[#313C3A] flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto w-full text-center">
        {/* Main Headline */}
        <h2
          className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins mb-6 md:mb-8 leading-tight"
          style={{ color: colors.text.onDark }}
        >
          Ready to Transform Your Fitness Journey?
        </h2>

        {/* Subheadline */}
        <p
          className="text-lg md:text-xl mb-16 md:mb-20 leading-relaxed max-w-2xl mx-auto"
          style={{ color: colors.accent }}
        >
          Join thousands of fitness enthusiasts tracking their progress with GYMIX. Start your transformation today.
        </p>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-16 md:mb-24">
          <div className="flex flex-col items-center">
            <div
              className="text-5xl md:text-6xl font-bold font-poppins mb-3"
              style={{ color: colors.primary }}
            >
              50K+
            </div>
            <p className="text-base md:text-lg" style={{ color: colors.accent }}>
              Active Users
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div
              className="text-5xl md:text-6xl font-bold font-poppins mb-3"
              style={{ color: colors.primary }}
            >
              1M+
            </div>
            <p className="text-base md:text-lg" style={{ color: colors.accent }}>
              Workouts Logged
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div
              className="text-5xl md:text-6xl font-bold font-poppins mb-3"
              style={{ color: colors.primary }}
            >
              98%
            </div>
            <p className="text-base md:text-lg" style={{ color: colors.accent }}>
              User Satisfaction
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 justify-center items-center">
          <button
            className="px-8 md:px-12 py-4 md:py-5 rounded-lg font-bold font-outfit text-lg md:text-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 min-w-[220px] md:min-w-[260px] text-center"
            style={{ backgroundColor: colors.primary, color: colors.text.primary }}
          >
            Sign Up Free
          </button>

          <button
            className="border-2 px-8 md:px-12 py-4 md:py-5 rounded-lg font-bold font-outfit text-lg md:text-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 min-w-[220px] md:min-w-[260px] text-center"
            style={{
              borderColor: colors.primary,
              color: colors.primary,
              backgroundColor: 'transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = colors.primary;
              e.currentTarget.style.color = colors.text.primary;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = colors.primary;
            }}
          >
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
