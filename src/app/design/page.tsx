"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

// Placeholder base cabinet, dimensions in metres (converted from the
// standard 720mm h x 600mm w x 560mm d base cabinet in the engineering
// standards research). This is just a proof that the 3D pipeline works
// end to end -- the real parametric cabinet model comes next.
function CabinetBox() {
  const width = 0.6;
  const height = 0.72;
  const depth = 0.56;

  return (
    <mesh position={[0, height / 2, 0]}>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color="#d8d3c5" />
    </mesh>
  );
}

export default function DesignPage() {
  return (
    <div className="h-screen w-screen">
      <Canvas camera={{ position: [1.5, 1.2, 1.5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 2]} intensity={1} />
        <CabinetBox />
        <gridHelper args={[4, 16]} />
        <OrbitControls />
      </Canvas>
    </div>
  );
}
