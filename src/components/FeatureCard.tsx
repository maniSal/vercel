'use client';

import { colors } from '@/config/colors';
import { fonts } from '@/config/fonts';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div
      className={`p-8 rounded-lg border transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-shamrock`}
      style={{
        borderColor: colors.border,
        backgroundColor: colors.background,
      }}
    >
      <div className="text-5xl mb-4">{icon}</div>
      <h3
        className={`${fonts.presets.h3} mb-3`}
        style={{ color: colors.text.primary }}
      >
        {title}
      </h3>
      <p 
        className={`${fonts.sizes.bodySmall} leading-relaxed`}
        style={{ color: colors.text.secondary }}
      >
        {description}
      </p>
    </div>
  );
}
