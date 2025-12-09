import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, Html } from "@react-three/drei";
import { STLLoader } from "three-stdlib";

export default function App() {
  const [geometry, setGeometry] = useState(null);
  const [color, setColor] = useState("#ffffff");

  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const loader = new STLLoader();
      const geo = loader.parse(reader.result);
      setGeometry(geo);
    };
    reader.readAsArrayBuffer(file);
  }

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-3xl font-bold text-center">
        A and A Creative Studio – STL Viewer
      </h1>

      <input type="file" onChange={handleFile} className="text-white" />

      <div className="w-full h-[500px] bg-gray-800 rounded-xl overflow-hidden">
        <Canvas camera={{ position: [3, 3, 5], fov: 45 }}>
          <color attach="background" args={["#000"]} />

          <OrbitControls />

          {geometry ? (
            <Stage>
              <mesh geometry={geometry}>
                <meshStandardMaterial color={color} />
              </mesh>
            </Stage>
          ) : (
            <Html>
              <p>Upload an STL file to begin.</p>
            </Html>
          )}
        </Canvas>
      </div>

      <div className="flex items-center gap-4">
        <label className="text-lg">Color:</label>
        <input
          type="color"
          value={color}
          onChange={e => setColor(e.target.value)}
        />
      </div>
    </div>
  );
}
