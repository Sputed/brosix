import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'motion/react';

const bulbColors = ['#ef4444', '#22c55e', '#facc15', '#38bdf8'];
const lights = Array.from({ length: 20 }, (_, index) => {
  const position = 2 + (index * 96) / 19;
  return {
    position,
    top: 8 + 32 * (1 - Math.abs(position - 50) / 50),
    color: bulbColors[index % bulbColors.length]
  };
});

const snowflakes = Array.from({ length: 44 }, (_, index) => ({
  left: (index * 47 + 13) % 100,
  size: 6 + ((index * 11) % 10),
  duration: 11 + ((index * 7) % 13),
  delay: -((index * 5) % 23),
  drift: ((index * 17) % 45) - 22
}));

function HolidayEffects() {
  const [systemReducedMotion, setSystemReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [manualReducedMotion, setManualReducedMotion] = useState(() =>
    document.body.classList.contains('reduced-motion')
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateSystemPreference = (event) => setSystemReducedMotion(event.matches);
    const observer = new MutationObserver(() => {
      setManualReducedMotion(document.body.classList.contains('reduced-motion'));
    });
    mediaQuery.addEventListener('change', updateSystemPreference);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => {
      mediaQuery.removeEventListener('change', updateSystemPreference);
      observer.disconnect();
    };
  }, []);

  const reducedMotion = systemReducedMotion || manualReducedMotion;

  return (
    <div className="holiday-effects" aria-hidden="true">
      <div className="holiday-lights">
        <svg className="holiday-lights__wire" viewBox="0 0 1000 56" preserveAspectRatio="none">
          <path d="M0 5 C 245 5, 260 48, 500 48 S 755 5, 1000 5" />
        </svg>
        {lights.map((light, index) => (
          <motion.span
            className="holiday-light"
            key={index}
            style={{
              left: `${light.position}%`,
              top: `${light.top}px`,
              '--bulb-color': light.color
            }}
            animate={
              reducedMotion
                ? { opacity: 0.9 }
                : {
                    opacity: [0.55, 1, 0.65],
                    scale: [0.92, 1.08, 0.92],
                    filter: ['brightness(0.8)', 'brightness(1.7)', 'brightness(0.8)']
                  }
            }
            transition={{
              duration: 2.4,
              delay: index * 0.11,
              repeat: reducedMotion ? 0 : Infinity,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>
      <div className="holiday-snow">
        {snowflakes.map((flake, index) => (
          <motion.span
            className="holiday-snowflake"
            key={index}
            style={{ left: `${flake.left}%`, fontSize: `${flake.size}px` }}
            initial={{ y: '-8vh', x: 0, rotate: 0 }}
            animate={
              reducedMotion
                ? { opacity: 0.45 }
                : {
                    y: ['-8vh', '108vh'],
                    x: [0, flake.drift, -flake.drift / 2, 0],
                    rotate: [0, 180, 360]
                  }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    y: { duration: flake.duration, delay: flake.delay, repeat: Infinity, ease: 'linear' },
                    x: { duration: 5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' },
                    rotate: { duration: flake.duration * 2, repeat: Infinity, ease: 'linear' }
                  }
            }
          >
            ❄
          </motion.span>
        ))}
      </div>
    </div>
  );
}

const rootElement = document.getElementById('holiday-effects');
if (rootElement) createRoot(rootElement).render(<HolidayEffects />);
