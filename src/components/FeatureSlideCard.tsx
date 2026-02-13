'use client';

interface FeatureSlide {
  id: number;
  title: string;
  description: string;
  image: string;
}

export function FeatureSlideCard({ slide }: { slide: FeatureSlide }) {
  return (
    <div className="relative w-full h-48 md:h-64 lg:h-80 rounded-xl overflow-hidden shadow-lg group">
      {/* Image */}
      <img
        src={slide.image}
        alt={slide.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />

      {/* Dark Overlay (always visible but darker on hover) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-300" />

      {/* Text Overlay (appears on hover) */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 lg:p-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="text-2xl md:text-3xl font-bold font-poppins mb-2">
          {slide.title}
        </h3>
        <p className="text-base md:text-lg leading-relaxed">
          {slide.description}
        </p>
      </div>
    </div>
  );
}
