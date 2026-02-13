/**
 * GYMIX Assets Configuration
 * Centralized paths for images, icons, and media
 */

export const assets = {
  // Logo
  logo: '/gymix-logo.svg',
  
  // Hero video
  hero: {
    videoUrl: 'https://www.pexels.com/fr-fr/download/video/5319747/',
    fallbackImage: '/hero-fallback.jpg',
  },

  // Feature section icons
  features: {
    workoutLogging: '/icons/workout-logging.svg',
    performanceTracking: '/icons/performance-tracking.svg',
    progressPhotos: '/icons/progress-photos.svg',
    community: '/icons/community.svg',
    multiPlatform: '/icons/multi-platform.svg',
  },

  // User persona icons
  personas: {
    beginner: '/icons/beginner.svg',
    enthusiast: '/icons/enthusiast.svg',
    athlete: '/icons/athlete.svg',
    coach: '/icons/coach.svg',
    recovery: '/icons/recovery.svg',
  },

  // Social media icons
  social: {
    facebook: '/icons/facebook.svg',
    instagram: '/icons/instagram.svg',
    twitter: '/icons/twitter.svg',
    linkedin: '/icons/linkedin.svg',
  },

  // Other
  favicon: '/favicon.ico',
} as const;
