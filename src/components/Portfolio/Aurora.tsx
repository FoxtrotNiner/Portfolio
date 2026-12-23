'use client';
import { useLanguage } from './LanguageProvider';
import { useEffect, useRef, useState } from 'react';

// Layer two rippling curtains of vertical light over the stars.
function draw(ctx: CanvasRenderingContext2D, t: number) {
  const { sin, cos } = Math;
  ctx.clearRect(0, 0, 900, 360);
  ctx.globalCompositeOperation = 'lighter';
  for (const far of [true, false]) {
    const light = ctx.createLinearGradient(0, -230, 0, 40);
    light.addColorStop(0, 'transparent');
    light.addColorStop(0.32, '#7651db21');
    light.addColorStop(0.65, '#18bed55a');
    light.addColorStop(0.8, far ? '#4abafa99' : '#3bf5b6df');
    light.addColorStop(0.855, far ? '#587cef77' : '#68ffb9bb');
    light.addColorStop(0.91, '#10ca9f30');
    light.addColorStop(1, 'transparent');
    ctx.fillStyle = light;
    for (let x = 0; x < 900; x++) {
      const u = x / 900;
      const phase = 10 * u + t * 0.28 + (far ? 2 : 0);
      const fold = phase + 0.55 * sin(phase + t * 0.22);
      const y =
        360 *
        ((far ? 0.77 : 0.89) -
          0.52 * u +
          0.098 * sin(fold) +
          0.036 * cos(2.6 * phase - t * 0.45));
      const rays =
        0.78 +
        0.11 * sin(phase * 13 + t) +
        0.075 * cos(phase * 28) +
        0.04 * sin(phase * 63);
      ctx.globalAlpha =
        (far ? 0.44 : 0.87) * rays * (0.77 + 0.22 * sin(3 * fold - t * 0.3));
      ctx.setTransform(
        1,
        0,
        0.14 + 0.065 * sin(phase),
        0.8 + 0.22 * cos(fold),
        x,
        y,
      );
      ctx.fillRect(0, -230, 1.1, 270);
    }
    ctx.resetTransform();
  }
}

export default function Aurora() {
  const { t } = useLanguage();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const elapsed = useRef(0);
  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext('2d');
    if (!element || !ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false,
      frame = 0,
      last = 0;
    const animate = (now: number) => {
      if (now - last >= 50) {
        elapsed.current += Math.min(now - last, 80) / 1000;
        last = now;
        draw(ctx, elapsed.current);
      }
      frame = requestAnimationFrame(animate);
    };
    function update() {
      cancelAnimationFrame(frame);
      if (visible && !paused && !motion.matches)
        frame = requestAnimationFrame(animate);
    }
    draw(ctx, elapsed.current);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    motion.addEventListener('change', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', update);
      cancelAnimationFrame(frame);
    };
  }, [paused]);
  return (
    <>
      <div className='night' aria-hidden='true'>
        <canvas ref={canvas} width={900} height={360} />
      </div>
      <button
        type='button'
        className='motion'
        aria-label={paused ? t.play : t.pause}
        onClick={() => setPaused(!paused)}
      >
        <svg
          aria-hidden='true'
          width='16'
          height='16'
          viewBox='0 0 16 16'
          fill='currentColor'
        >
          <path
            d={paused ? 'M4 2L14 8L4 14Z' : 'M4 2H7V14H4ZM10 2H13V14H10Z'}
          />
        </svg>
      </button>
    </>
  );
}
