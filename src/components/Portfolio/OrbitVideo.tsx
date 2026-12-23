'use client';

import { useEffect, useState } from 'react';

export default function OrbitVideo() {
  const [motionEnabled, setMotionEnabled] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setMotionEnabled(!preference.matches);

    updatePreference();
    preference.addEventListener('change', updatePreference);

    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  return (
    <div className='planet' aria-hidden='true'>
      {motionEnabled && (
        <video
          autoPlay
          muted
          playsInline
          poster='/planet.webp'
          src='/arrival.mp4'
        />
      )}
    </div>
  );
}
