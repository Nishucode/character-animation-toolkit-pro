import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader';

interface AnimationPreviewProps {
  filePath: string;
}

const AnimationPreview: React.FC<AnimationPreviewProps> = ({ filePath }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true });
    renderer.setSize(200, 200);

    const loader = new FBXLoader();
    loader.load(`http://localhost:5000${filePath}`, (fbx) => {
      scene.add(fbx);
      fbx.scale.set(0.01, 0.01, 0.01);
      fbx.position.set(0, 0, 0);

      const mixer = new THREE.AnimationMixer(fbx);
      fbx.animations.forEach((clip) => {
        mixer.clipAction(clip).play();
      });

      const clock = new THREE.Clock();
      const animate = () => {
        requestAnimationFrame(animate);
        const delta = clock.getDelta();
        mixer.update(delta);
        renderer.render(scene, camera);
      };
      animate();
    });

    camera.position.z = 5;
    scene.add(new THREE.AmbientLight(0xffffff));

    return () => {
      renderer.dispose();
    };
  }, [filePath]);

  return (
    <div ref={mountRef} className="w-full h-48 mb-2">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default AnimationPreview;