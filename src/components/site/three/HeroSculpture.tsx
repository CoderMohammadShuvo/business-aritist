import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// three.js needs literal colours; these match the brand palette tokens in styles.css.
const SKY = "#3F7994", ICE = "#D1EEEA", GLOW = "#79BBC3", OCEAN = "#2A5674";

function fibonacciSphere(n: number, r: number) {
  const pts: THREE.Vector3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const t = phi * i;
    pts.push(new THREE.Vector3(Math.cos(t) * rad * r, y * r, Math.sin(t) * rad * r));
  }
  return pts;
}

function Sculpture({ still }: { still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);

  const nodes = useMemo(() => fibonacciSphere(46, 1.75), []);
  const lines = useMemo(() => {
    const pos: number[] = [];
    nodes.forEach((a, i) => {
      const near = nodes.map((b, j) => ({ j, d: a.distanceTo(b) })).filter((o) => o.j > i).sort((p, q) => p.d - q.d).slice(0, 2);
      near.forEach(({ j }) => { const b = nodes[j]; if (b) pos.push(a.x, a.y, a.z, b.x, b.y, b.z); });
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, [nodes]);

  useFrame((state, dt) => {
    if (still) return;
    const g = group.current;
    if (g) {
      g.rotation.y += dt * 0.1;
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.pointer.y * 0.35, 0.025);
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -state.pointer.x * 0.25, 0.025);
    }
    if (ringA.current) ringA.current.rotation.z += dt * 0.18;
    if (ringB.current) ringB.current.rotation.x += dt * 0.13;
    if (core.current) { const s = 1 + Math.sin(state.clock.elapsedTime * 0.9) * 0.035; core.current.scale.setScalar(s); }
  });

  return (
    <group ref={group} rotation={[0.3, 0.4, 0]}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshStandardMaterial color={SKY} metalness={0.45} roughness={0.15} flatShading emissive={OCEAN} emissiveIntensity={0.3} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.25, 1]} />
        <meshBasicMaterial color={GLOW} wireframe transparent opacity={0.35} />
      </mesh>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color={SKY} transparent opacity={0.45} />
      </lineSegments>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[i % 5 === 0 ? 0.07 : 0.04, 12, 12]} />
          <meshStandardMaterial color={i % 5 === 0 ? SKY : ICE} emissive={i % 5 === 0 ? SKY : GLOW} emissiveIntensity={0.6} />
        </mesh>
      ))}
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.35, 0.012, 8, 200]} />
        <meshBasicMaterial color={SKY} transparent opacity={0.7} />
      </mesh>
      <mesh ref={ringB} rotation={[0, Math.PI / 3, Math.PI / 5]}>
        <torusGeometry args={[2.05, 0.008, 8, 200]} />
        <meshBasicMaterial color={GLOW} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

export default function HeroSculpture({ still = false }: { still?: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 45 }} gl={{ antialias: true, alpha: true }} frameloop={still ? "demand" : "always"}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <pointLight position={[-3, -2, 3]} color={GLOW} intensity={25} />
      <Sculpture still={still} />
    </Canvas>
  );
}
