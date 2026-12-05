import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { useTheme } from "@/contexts/ThemeContext";

type ScrollState = {
  progress: number;
  velocity: number;
};

// Soft circular sprite texture so WebGL points render as smooth round stars.
const createCircleStarTexture = () => {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const center = size / 2;
    const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
    gradient.addColorStop(0.28, "rgba(255, 255, 255, 0.8)");
    gradient.addColorStop(0.62, "rgba(255, 255, 255, 0.2)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

const MinimalStarDrift = ({
  count,
  color,
  size,
  baseSpeed,
  opacity,
  isDark,
  starTexture,
  reducedMotion,
  scrollRef,
}: {
  count: number;
  color: string;
  size: number;
  baseSpeed: number;
  opacity: number;
  isDark: boolean;
  starTexture: THREE.Texture;
  reducedMotion: boolean;
  scrollRef: React.MutableRefObject<ScrollState>;
}) => {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 34;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 2] = Math.random() * 44 - 38;
    }
    return arr;
  }, [count]);

  useFrame(({ pointer }, dt) => {
    if (!pointsRef.current || reducedMotion) return;
    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const scrollBoost = 1 + Math.min(2.2, Math.abs(scrollRef.current.velocity) * 0.06);
    const dz = dt * baseSpeed * scrollBoost;

    for (let i = 0; i < count; i++) {
      const zi = i * 3 + 2;
      arr[zi] += dz;
      if (arr[zi] > 6.5) {
        arr[i * 3] = (Math.random() - 0.5) * 34;
        arr[i * 3 + 1] = (Math.random() - 0.5) * 24;
        arr[zi] = -38;
      }
    }
    attr.needsUpdate = true;

    pointsRef.current.rotation.x = THREE.MathUtils.lerp(pointsRef.current.rotation.x, pointer.y * 0.03, 0.025);
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(pointsRef.current.rotation.y, -pointer.x * 0.04, 0.025);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        map={starTexture}
        size={size}
        sizeAttenuation
        transparent
        alphaTest={0.01}
        opacity={opacity}
        depthWrite={false}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
};

const SpaceCamera = ({
  scrollRef,
  reducedMotion,
}: {
  scrollRef: React.MutableRefObject<ScrollState>;
  reducedMotion: boolean;
}) => {
  useFrame(({ camera, pointer }) => {
    if (reducedMotion) return;
    const s = scrollRef.current.progress;
    const targetX = pointer.x * 0.14;
    const targetY = pointer.y * 0.1 - s * 0.7;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.03);
    camera.lookAt(0, targetY * 0.35, -18);

    scrollRef.current.velocity = THREE.MathUtils.lerp(scrollRef.current.velocity, 0, 0.08);
  });
  return null;
};

// Rare, minimal shooting-star light streaks gliding across deep space.
const ShootingStars = ({
  isDark,
  reducedMotion,
}: {
  isDark: boolean;
  reducedMotion: boolean;
}) => {
  const streakRef = useRef<THREE.Mesh>(null);
  const stateRef = useRef({
    active: false,
    progress: 0,
    cooldown: 2.5,
    start: new THREE.Vector3(-8, 5, -14),
    end: new THREE.Vector3(7, -2, -10),
  });

  useFrame((_, dt) => {
    const mesh = streakRef.current;
    if (!mesh || reducedMotion) return;
    const st = stateRef.current;

    if (!st.active) {
      st.cooldown -= dt;
      mesh.visible = false;
      if (st.cooldown <= 0) {
        st.active = true;
        st.progress = 0;
        const leftToRight = Math.random() > 0.4;
        const y0 = 2 + Math.random() * 5;
        st.start.set(leftToRight ? -10 : 10, y0, -14 - Math.random() * 8);
        st.end.set(leftToRight ? 9 : -9, y0 - 4.5 - Math.random() * 2, st.start.z + 4);
      }
      return;
    }

    st.progress += dt * 1.15;
    if (st.progress >= 1) {
      st.active = false;
      st.cooldown = 4 + Math.random() * 4.5;
      mesh.visible = false;
      return;
    }

    mesh.visible = true;
    mesh.position.lerpVectors(st.start, st.end, st.progress);
    const dir = new THREE.Vector3().subVectors(st.end, st.start).normalize();
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
    const fade = Math.sin(st.progress * Math.PI);
    const mat = mesh.material as THREE.MeshBasicMaterial;
    mat.opacity = fade * (isDark ? 0.55 : 0.3);
  });

  return (
    <mesh ref={streakRef} visible={false}>
      <boxGeometry args={[0.95, 0.016, 0.016]} />
      <meshBasicMaterial
        color={isDark ? "#93c5fd" : "#3b82f6"}
        transparent
        opacity={0}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </mesh>
  );
};

const LiquidGlassScene3D = () => {
  const { isDark } = useTheme();
  const reducedMotion = Boolean(useReducedMotion());
  const scrollRef = useRef<ScrollState>({ progress: 0, velocity: 0 });
  const lastScrollY = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  const starTexture = useMemo(() => createCircleStarTexture(), []);

  useEffect(() => {
    return () => {
      starTexture.dispose();
    };
  }, [starTexture]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current.progress = h > 0 ? Math.min(1, Math.max(0, y / h)) : 0;
      scrollRef.current.velocity = y - lastScrollY.current;
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: isDark ? "#050507" : "#F5F5F7" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 75% 55% at 50% 25%, rgba(96,165,250,0.09), transparent 72%), radial-gradient(ellipse 60% 45% at 80% 80%, rgba(167,139,250,0.07), transparent 72%)"
            : "radial-gradient(ellipse 75% 55% at 50% 25%, rgba(59,130,246,0.07), transparent 72%), radial-gradient(ellipse 60% 45% at 80% 80%, rgba(100,116,139,0.05), transparent 72%)",
        }}
      />

      <Canvas
        frameloop={reducedMotion ? "demand" : "always"}
        camera={{ position: [0, 0, 5.5], fov: 56 }}
        dpr={isMobile ? [1, 1.15] : [1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={[isDark ? "#050507" : "#F5F5F7", 12, 38]} />
        <SpaceCamera scrollRef={scrollRef} reducedMotion={reducedMotion} />

        <MinimalStarDrift
          count={isMobile ? 140 : 320}
          color={isDark ? "#f8fafc" : "#475569"}
          size={0.12}
          baseSpeed={0.45}
          opacity={isDark ? 0.78 : 0.42}
          isDark={isDark}
          starTexture={starTexture}
          reducedMotion={reducedMotion}
          scrollRef={scrollRef}
        />
        <MinimalStarDrift
          count={isMobile ? 70 : 160}
          color={isDark ? "#60a5fa" : "#2563eb"}
          size={0.15}
          baseSpeed={0.68}
          opacity={isDark ? 0.68 : 0.34}
          isDark={isDark}
          starTexture={starTexture}
          reducedMotion={reducedMotion}
          scrollRef={scrollRef}
        />

        {isDark && (
          <Stars
            radius={65}
            depth={40}
            count={isMobile ? 450 : 1100}
            factor={2.2}
            saturation={0.15}
            fade
            speed={reducedMotion ? 0 : 0.2}
          />
        )}

        <ShootingStars isDark={isDark} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
};

export default LiquidGlassScene3D;
