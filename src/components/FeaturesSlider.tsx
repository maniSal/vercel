'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FeatureSlideCard } from './FeatureSlideCard';
import { colors } from '@/config/colors';
import { fonts } from '@/config/fonts';

interface FeatureSlide {
  id: number;
  title: string;
  description: string;
  image: string;
}

const featureSlides: FeatureSlide[] = [
  {
    id: 1,
    title: 'Easy Workout Logging',
    description: 'Log your workouts effortlessly with our intuitive interface. Track exercises, sets, reps, and weights in seconds.',
    image: 'https://i.pinimg.com/736x/a7/45/27/a74527ff276c1877d9b0bea8e61807b0.jpg',
  },
  {
    id: 2,
    title: 'Performance Tracking',
    description: 'Watch your progress soar with detailed analytics and performance insights. Visualize your improvements over time.',
    image: 'https://i.pinimg.com/736x/d1/92/40/d19240e508beab0f8d34b3dcb54e10d1.jpg',
  },
  {
    id: 3,
    title: 'Progress Photos',
    description: 'Document your transformation with progress photos and body measurements. See the visual difference in your fitness journey.',
    image: 'https://i.pinimg.com/736x/a1/d7/9f/a1d79fd538b1f790e620f487fbd1b782.jpg',
  },
  {
    id: 4,
    title: 'Social Community',
    description: 'Connect with fellow fitness enthusiasts, share achievements, and get motivated by a supportive community.',
    image: 'https://i.pinimg.com/736x/a1/d7/9f/a1d79fd538b1f790e620f487fbd1b782.jpg',
  },
  {
    id: 5,
    title: 'Multi-Platform',
    description: 'Access GYMIX on your phone, tablet, or desktop. Your data syncs seamlessly across all devices.',
    image: 'https://i.pinimg.com/1200x/e0/d6/87/e0d6874a8b076e44437471b6ff054cbd.jpg',
  },
];

export function FeaturesSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, featureSlides.length - cardsPerView);

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section className="py-24 md:py-32 min-h-screen bg-mintcream flex items-center" style={{ backgroundColor: colors.background }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 w-full">
        {/* Section Title */}
        <div className="text-center mb-16 md:mb-20">
          <h2
            className={`${fonts.presets.h2} mb-4`}
            style={{ color: colors.text.primary }}
          >
            Powerful Features Built for Your Success
          </h2>
          <p
            className={`${fonts.presets.bodyDefault} max-w-2xl mx-auto`}
            style={{ color: colors.text.secondary }}
          >
            Everything you need to achieve your fitness goals
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative mb-16 md:mb-20">
          {/* Cards Wrapper */}
          <div className="overflow-hidden rounded-xl">
            <div
              className="flex gap-6 transition-transform duration-500"
              style={{
                transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
              }}
            >
              {featureSlides.map((slide) => (
                <div
                  key={slide.id}
                  className={`flex-shrink-0 w-full ${
                    cardsPerView === 1
                      ? ''
                      : cardsPerView === 2
                      ? 'md:w-1/2'
                      : 'lg:w-1/3'
                  }`}
                >
                  <FeatureSlideCard slide={slide} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-20 md:-translate-x-24 w-12 h-12 md:w-14 md:h-14 rounded-full hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center"
            style={{
              backgroundColor: currentIndex === 0 ? colors.accent : colors.primary,
              color: colors.text.primary,
            }}
            aria-label="Previous features"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === maxIndex}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-20 md:translate-x-24 w-12 h-12 md:w-14 md:h-14 rounded-full hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center"
            style={{
              backgroundColor: currentIndex === maxIndex ? colors.accent : colors.primary,
              color: colors.text.primary,
            }}
            aria-label="Next features"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-8' : 'w-3 hover:bg-opacity-80'
              }`}
              style={{
                backgroundColor:
                  index === currentIndex ? colors.primary : colors.accent,
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
