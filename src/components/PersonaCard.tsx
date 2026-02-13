'use client';

import { colors } from '@/config/colors';
import { fonts } from '@/config/fonts';

interface PersonaCardProps {
  icon: any; // React component from lucide-react
  name: string;
  description: string;
  gradient: string;
}

export function PersonaCard({ icon: IconComponent, name, description, gradient }: PersonaCardProps) {
  return (
    <div
      className={`bg-gradient-to-br ${gradient} border border-accent rounded-xl p-6 md:p-8 hover:shadow-lg hover:scale-105 transition-all duration-300 h-full flex flex-col items-center text-center`}
      style={{
        borderColor: colors.accent,
        background: gradient || `linear-gradient(135deg, rgba(192, 204, 201, 0.1), rgba(61, 232, 132, 0.05))`,
      }}
    >
      {/* Icon */}
      <div className="mb-4 p-3 rounded-lg transition-all duration-300" style={{ backgroundColor: `${colors.primary}15` }}>
        <IconComponent
          size={48}
          style={{ color: colors.primary }}
          className="transition-colors duration-300 hover:text-green-600"
        />
      </div>

      {/* Name */}
      <h4
        className={`${fonts.sizes.h4} font-bold mb-3 font-poppins`}
        style={{ color: colors.text.primary }}
      >
        {name}
      </h4>

      {/* Description */}
      <p 
        className={`${fonts.sizes.bodySmall} leading-relaxed`}
        style={{ color: colors.text.secondary }}
      >
        {description}
      </p>
    </div>
  );
}
