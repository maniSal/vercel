'use client';

import { User, Zap, Trophy, Users, Heart } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesSlider } from '@/components/FeaturesSlider';
import { PersonaCard } from '@/components/PersonaCard';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';
import { AnimatedSection } from '@/components/AnimatedSection';
import { colors } from '@/config/colors';
import { fonts } from '@/config/fonts';

const personasList = [
  {
    icon: User,
    name: 'Beginners',
    description: 'Starting your fitness journey with easy-to-follow workouts and guidance',
    gradient: 'from-shamrock/8 via-shamrock/5 to-transparent',
  },
  {
    icon: Zap,
    name: 'Enthusiasts',
    description: 'Dedicated gym-goers tracking progress and optimizing their routines',
    gradient: 'from-shamrock/5 via-lunalight/8 to-transparent',
  },
  {
    icon: Trophy,
    name: 'Athletes',
    description: 'Competitive athletes monitoring performance metrics and training data',
    gradient: 'from-lunalight/8 via-shamrock/5 to-transparent',
  },
  {
    icon: Users,
    name: 'Coaches',
    description: 'Personal trainers managing client workouts and progress monitoring',
    gradient: 'from-shamrock/6 via-lunalight/6 to-transparent',
  },
  {
    icon: Heart,
    name: 'Recovery Focus',
    description: 'Individuals focused on rehabilitation and mindful fitness training',
    gradient: 'from-lunalight/8 via-shamrock/6 to-transparent',
  },
];


export default function Home() {
  return (
    <div style={{ backgroundColor: colors.background }}>
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <AnimatedSection>
        <HeroSection />
      </AnimatedSection>

      {/* Features Slider */}
      <AnimatedSection>
        <FeaturesSlider />
      </AnimatedSection>

      {/* Who is Gymix For Section */}
      <AnimatedSection>
        <section
          id="personas"
          className="py-24 md:py-32 min-h-screen px-4 flex items-center"
          style={{
            backgroundColor: colors.background,
            borderTop: `1px solid ${colors.border}`,
          }}
        >
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center mb-16">
              <h2
                className={`${fonts.presets.h2} mb-4`}
                style={{ color: colors.text.primary }}
              >
                Who is GYMIX For?
              </h2>
              <p
                className={`${fonts.presets.bodyDefault}`}
                style={{ color: colors.text.secondary }}
              >
                Designed for everyone on their fitness journey
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {personasList.map((persona, index) => (
                <PersonaCard
                  key={index}
                  icon={persona.icon}
                  name={persona.name}
                  description={persona.description}
                  gradient={persona.gradient}
                />
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection>
        <CTASection />
      </AnimatedSection>

      {/* Footer */}
      <Footer />
    </div>
  );
}
