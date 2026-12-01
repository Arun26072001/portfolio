import { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Code2, Cpu, Database, Layers } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useReducedMotion } from '../../hooks/useReducedMotion';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function GeometricDevCore({ isDark }) {
  const groupRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const coreRef = useRef(null);

  const primaryColor = isDark ? '#22d3ee' : '#0284c7';
  const secondaryColor = isDark ? '#818cf8' : '#4f46e5';
  const accentColor = isDark ? '#34d399' : '#059669';

  const orbitNodes = useMemo(
    () => [
      { position: [2.05, 0, 0], color: '#10b981' }, // MongoDB
      { position: [-2.05, 0, 0], color: '#6366f1' }, // Express
      { position: [0, 2.05, 0], color: '#06b6d4' }, // React
      { position: [0, -2.05, 0], color: '#22c55e' }, // Node
    ],
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Subtle pointer tilt
    const targetX = state.pointer.y * 0.25;
    const targetY = state.pointer.x * 0.35;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;
    groupRef.current.position.y = Math.sin(t * 1.1) * 0.08;

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35;
      coreRef.current.rotation.x += delta * 0.2;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.28;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.36;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central wireframe icosahedron */}
      <group ref={coreRef}>
        <mesh>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshStandardMaterial
            color={primaryColor}
            wireframe
            transparent
            opacity={isDark ? 0.55 : 0.72}
          />
        </mesh>

        {/* Inner faceted octahedron */}
        <mesh>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            color={secondaryColor}
            metalness={0.45}
            roughness={0.2}
            transparent
            opacity={0.85}
          />
        </mesh>
      </group>

      {/* Orbital Ring 1 */}
      <group ref={outerRingRef} rotation={[Math.PI / 3, 0.3, 0]}>
        <mesh>
          <torusGeometry args={[2.05, 0.016, 16, 84]} />
          <meshBasicMaterial color={primaryColor} transparent opacity={0.45} />
        </mesh>
        {orbitNodes.slice(0, 2).map((node, idx) => (
          <mesh key={idx} position={node.position}>
            <sphereGeometry args={[0.095, 16, 16]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.6}
            />
          </mesh>
        ))}
      </group>

      {/* Orbital Ring 2 */}
      <group ref={innerRingRef} rotation={[-Math.PI / 3.2, -0.4, 0]}>
        <mesh>
          <torusGeometry args={[2.05, 0.014, 16, 84]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.35} />
        </mesh>
        {orbitNodes.slice(2).map((node, idx) => (
          <mesh key={idx} position={node.position}>
            <sphereGeometry args={[0.095, 16, 16]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.6}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function StaticDevEmblem() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-emerald-500/10 shadow-2xl">
        <div className="flex h-44 w-44 items-center justify-center rounded-full border border-indigo-400/30 bg-slate-900/60 dark:bg-slate-900/80 backdrop-blur-md">
          <Code2 className="h-16 w-16 text-cyan-400" />
        </div>
        <span className="absolute -top-3 rounded-full border border-emerald-500/30 bg-slate-900/90 px-3 py-1 text-xs font-mono-code text-emerald-400 shadow">
          MongoDB
        </span>
        <span className="absolute -bottom-3 rounded-full border border-cyan-500/30 bg-slate-900/90 px-3 py-1 text-xs font-mono-code text-cyan-400 shadow">
          React.js
        </span>
        <span className="absolute -left-4 rounded-full border border-indigo-500/30 bg-slate-900/90 px-3 py-1 text-xs font-mono-code text-indigo-400 shadow">
          Express
        </span>
        <span className="absolute -right-4 rounded-full border border-green-500/30 bg-slate-900/90 px-3 py-1 text-xs font-mono-code text-green-400 shadow">
          Node.js
        </span>
      </div>
    </div>
  );
}

export default function Hero3DScene() {
  const { isDark } = useTheme();
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      {/* Ambient radial glow */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-cyan-500/20 via-indigo-500/15 to-emerald-500/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="glass-card relative aspect-square w-full overflow-hidden rounded-3xl">
        {/* Top bar indicator */}
        <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/80 px-3 py-1 text-[11px] font-mono-code text-slate-700 dark:text-slate-300 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>MERN.architecture</span>
          </div>
          <span className="hidden sm:inline-block rounded-full border border-slate-200/80 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/80 px-2.5 py-1 text-[11px] font-mono-code text-cyan-600 dark:text-cyan-400 backdrop-blur">
            Interactive 3D
          </span>
        </div>

        {/* 3D Canvas or Reduced-Motion Fallback */}
        {reducedMotion ? (
          <StaticDevEmblem />
        ) : (
          <WebGLErrorBoundary fallback={<StaticDevEmblem />}>
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0, 5.4], fov: 42 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <ambientLight intensity={isDark ? 0.75 : 1.0} />
              <directionalLight position={[4, 5, 5]} intensity={1.3} color="#ffffff" />
              <pointLight position={[-4, -3, 3]} intensity={0.9} color="#06b6d4" />
              <GeometricDevCore isDark={isDark} />
            </Canvas>
          </WebGLErrorBoundary>
        )}

        {/* Bottom mini stack bar */}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 grid grid-cols-3 gap-2">
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/80 px-2 py-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-300 backdrop-blur">
            <Layers className="h-3.5 w-3.5 text-cyan-500" />
            <span>React UI</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/80 px-2 py-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-300 backdrop-blur">
            <Cpu className="h-3.5 w-3.5 text-indigo-500" />
            <span>Node API</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/80 px-2 py-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-300 backdrop-blur">
            <Database className="h-3.5 w-3.5 text-emerald-500" />
            <span>MongoDB</span>
          </div>
        </div>
      </div>
    </div>
  );
}
