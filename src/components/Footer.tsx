'use client';

import { colors } from '@/config/colors';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0E1A17] text-mintcream py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        
        {/* Footer Top - Four Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 mb-12 md:mb-16">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col">
            <h3 className="text-2xl font-bold font-poppins mb-3" style={{ color: colors.primary }}>
              GYMIX
            </h3>
            <p className="text-base leading-relaxed mb-6" style={{ color: colors.accent }}>
              Your ultimate fitness tracking companion. Track. Achieve. Grow.
            </p>
            <div className="flex gap-4">
              <a href="#" className="transition-colors" style={{ color: colors.primary }}>
                Facebook
              </a>
              <a href="#" className="transition-colors" style={{ color: colors.primary }}>
                Instagram
              </a>
              <a href="#" className="transition-colors" style={{ color: colors.primary }}>
                Twitter
              </a>
            </div>
          </div>

          {/* Column 2: Product */}
          <div className="flex flex-col">
            <h4 className="text-lg font-bold font-poppins mb-6 text-mintcream">
              Product
            </h4>
            <ul className="flex flex-col gap-3">
              {['Features', 'Pricing', 'Security', 'Integrations'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors text-base"
                    style={{ color: colors.accent }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="flex flex-col">
            <h4 className="text-lg font-bold font-poppins mb-6 text-mintcream">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors text-base"
                    style={{ color: colors.accent }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div className="flex flex-col">
            <h4 className="text-lg font-bold font-poppins mb-6 text-mintcream">
              Legal
            </h4>
            <ul className="flex flex-col gap-3">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors text-base"
                    style={{ color: colors.accent }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t mb-8" style={{ borderColor: '#313C3A' }}></div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <p className="text-sm mb-6 md:mb-0" style={{ color: colors.accent }}>
            © {currentYear} GYMIX. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm font-medium transition-colors"
                style={{ color: colors.accent }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
