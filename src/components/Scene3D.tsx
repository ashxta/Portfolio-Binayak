import { Component, useEffect, useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const ACCENT = "#a855f7", PRIMARY = "#7c3aed";
const { clamp, lerp, damp } = THREE.MathUtils;

/** Procedural reflections, no network fetch. */
const Env = () => {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new (RoomEnvironment as any)(), 0.04).texture;
    scene.environment = tex;
    (scene as any).environmentIntensity = 0.55;
    return () => { scene.environment = null; tex.dispose(); pm.dispose(); };
  }, [gl, scene]);
  return null;
};

/**
 * EV wheel assembly. Wireframe fades to shaded as you scroll — concept to execution —
 * while a satellite rides an orbit ring around it.
 */
const Wheel = () => {
  const g = useRef<THREE.Group>(null), sat = useRef<THREE.Group>(null);
  const m = useRef({ x: 0, y: 0 });
  const mats = useMemo(() => ({
    rubber: new THREE.MeshStandardMaterial({ color: "#0d0d14", roughness: 0.85, transparent: true }),
    metal: new THREE.MeshStandardMaterial({ color: "#c4b5fd", metalness: 0.95, roughness: 0.26, transparent: true }),
    wire: new THREE.MeshBasicMaterial({ color: ACCENT, wireframe: true, transparent: true }),
  }), []);
  const parts = useMemo(() => {
    const p: { geo: THREE.BufferGeometry; mat: "rubber" | "metal"; pos: [number, number, number]; rot: [number, number, number] }[] = [
      { geo: new THREE.TorusGeometry(1.5, 0.42, 14, 56), mat: "rubber", pos: [0, 0, 0], rot: [0, 0, 0] },
      { geo: new THREE.TorusGeometry(1.12, 0.09, 12, 56), mat: "metal", pos: [0, 0, 0], rot: [0, 0, 0] },
      { geo: new THREE.CylinderGeometry(0.62, 0.62, 0.04, 40), mat: "metal", pos: [0, 0, -0.12], rot: [Math.PI / 2, 0, 0] },
      { geo: new THREE.CylinderGeometry(0.2, 0.2, 0.34, 28), mat: "metal", pos: [0, 0, 0], rot: [Math.PI / 2, 0, 0] },
    ];
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      p.push({ geo: new THREE.BoxGeometry(0.1, 0.92, 0.12), mat: "metal", pos: [Math.cos(a) * 0.66, Math.sin(a) * 0.66, 0], rot: [0, 0, a - Math.PI / 2] });
    }
    return p;
  }, []);

  useEffect(() => {
    const mv = (e: PointerEvent) => { m.current.x = (e.clientX / innerWidth) * 2 - 1; m.current.y = (e.clientY / innerHeight) * 2 - 1; };
    addEventListener("pointermove", mv, { passive: true });
    return () => removeEventListener("pointermove", mv);
  }, []);

  const cur = useRef({ x: 0, y: 0 });
  useFrame((s, dt) => {
    const sc = scrollY / innerHeight, wide = s.size.width > 820;
    cur.current.x = damp(cur.current.x, m.current.x, 3, dt);
    cur.current.y = damp(cur.current.y, m.current.y, 3, dt);
    const t = clamp(sc / 2.2, 0, 1), reveal = clamp(0.2 + sc * 0.9, 0, 1), o = g.current!;
    o.rotation.y = -0.55 + Math.sin(s.clock.elapsedTime * 0.35) * 0.35 + cur.current.x * 0.5 + sc * 1.4;
    o.rotation.x = -0.25 + cur.current.y * 0.3;
    o.position.set(wide ? lerp(3.3, -2.8, t) : 0.4, lerp(0.3, -0.8, t), 0);
    o.scale.setScalar((wide ? 0.62 : 0.5) * lerp(1, 0.75, t));
    mats.rubber.opacity = mats.metal.opacity = reveal;
    mats.wire.opacity = 0.9 - reveal * 0.72;
    if (sat.current) sat.current.rotation.z = s.clock.elapsedTime * 0.6;
  });

  return (
    <group ref={g}>
      {parts.map((p, i) => (
        <group key={i} position={p.pos} rotation={p.rot}>
          <mesh geometry={p.geo} material={mats[p.mat]} />
          <mesh geometry={p.geo} material={mats.wire} />
        </group>
      ))}
      <group rotation={[1.15, 0.35, 0]}>
        <mesh><torusGeometry args={[2.4, 0.006, 6, 120]} /><meshBasicMaterial color={ACCENT} transparent opacity={0.5} /></mesh>
        <group ref={sat}><mesh position={[2.4, 0, 0]}><sphereGeometry args={[0.05, 16, 16]} /><meshBasicMaterial color="#e9d5ff" /></mesh></group>
      </group>
    </group>
  );
};

const Dust = () => {
  const ref = useRef<THREE.Points>(null);
  const arr = useMemo(() => {
    const a = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i++) {
      const r = 3 + Math.random() * 4, th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1);
      a.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)], i * 3);
    }
    return a;
  }, []);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.02; });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={900} array={arr} itemSize={3} /></bufferGeometry>
      <pointsMaterial size={0.022} color={ACCENT} transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
};

class Boundary extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  render() { return this.state.bad ? null : this.props.children; }
}

const Scene3D = () => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 700, 1500], [1, 0.6, 0.22]);
  return (
    <Boundary>
      <motion.div aria-hidden style={{ opacity }} className="pointer-events-none fixed inset-0 -z-[1]">
        <Canvas dpr={[1, 1.5]} frameloop={reduce ? "demand" : "always"} camera={{ position: [0, 0, 6.4], fov: 42 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
          <Env />
          <ambientLight intensity={0.25} />
          <directionalLight position={[3, 3, 4]} intensity={2.2} color={ACCENT} />
          <pointLight position={[-4, -1, 2]} intensity={30} color={PRIMARY} />
          <Wheel />
          <Dust />
        </Canvas>
      </motion.div>
    </Boundary>
  );
};
export default Scene3D;
