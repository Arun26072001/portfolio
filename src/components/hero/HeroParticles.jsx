import { useMemo } from 'react';
import Particles, { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { useTheme } from '../../hooks/useTheme';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// Must remain referentially stable across the entire app lifecycle
async function initParticlesEngine(engine) {
  await loadSlim(engine);
}

function ParticlesCanvas({ options }) {
  return (
    <Particles
      id="hero-particles"
      className="pointer-events-none absolute inset-0 h-full w-full"
      options={options}
    />
  );
}

export default function HeroParticles() {
  const { isDark } = useTheme();
  const reducedMotion = useReducedMotion();

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: 'grab',
          },
        },
        modes: {
          grab: {
            distance: 140,
            links: {
              opacity: isDark ? 0.45 : 0.35,
            },
          },
        },
      },
      particles: {
        color: {
          value: isDark ? ['#22d3ee', '#818cf8'] : ['#0284c7', '#4f46e5'],
        },
        links: {
          color: isDark ? '#38bdf8' : '#0284c7',
          distance: 140,
          enable: true,
          opacity: isDark ? 0.16 : 0.14,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.75,
          direction: 'none',
          random: false,
          straight: false,
          outModes: { default: 'bounce' },
        },
        number: {
          value: 34,
          density: {
            enable: true,
            width: 900,
            height: 700,
          },
        },
        opacity: {
          value: isDark ? 0.45 : 0.35,
        },
        shape: {
          type: 'circle',
        },
        size: {
          value: { min: 1.5, max: 3 },
        },
      },
    }),
    [isDark]
  );

  if (reducedMotion) {
    return null;
  }

  return (
    <ParticlesProvider init={initParticlesEngine}>
      <ParticlesCanvas options={options} />
    </ParticlesProvider>
  );
}
