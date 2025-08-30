import { useEffect, useRef } from "react";

declare global {
  interface Window {
    THREE: any;
  }
}

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<any>(null);
  const rendererRef = useRef<any>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    // Load Three.js dynamically
    const loadThreeJS = async () => {
      if (typeof window !== 'undefined' && !window.THREE) {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
        script.onload = initThreeJS;
        document.head.appendChild(script);
      } else if (window.THREE) {
        initThreeJS();
      }
    };

    const initThreeJS = () => {
      if (!canvasRef.current || !window.THREE) return;

      const THREE = window.THREE;
      
      // Scene
      const scene = new THREE.Scene();
      sceneRef.current = scene;
      
      // Camera
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 5;
      
      // Renderer
      const renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(window.devicePixelRatio);
      rendererRef.current = renderer;
      
      // Create particles
      createParticles(THREE, scene);
      
      // Animation loop
      const animate = () => {
        animationRef.current = requestAnimationFrame(animate);
        
        // Animate particles and shapes
        const particles = scene.getObjectByName('particles');
        if (particles) {
          particles.rotation.x += 0.0003;
          particles.rotation.y += 0.0008;
        }
        
        const shapes = scene.getObjectByName('floatingShapes');
        if (shapes) {
          shapes.rotation.x += 0.0002;
          shapes.rotation.y += 0.0005;
          shapes.rotation.z += 0.0001;
        }
        
        renderer.render(scene, camera);
      };
      
      animate();
      
      // Handle resize
      const onWindowResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      
      window.addEventListener('resize', onWindowResize, false);
      
      return () => {
        window.removeEventListener('resize', onWindowResize);
      };
    };

    const createParticles = (THREE: any, scene: any) => {
      const geometry = new THREE.BufferGeometry();
      const vertices = [];
      const colors = [];
      
      // Color palette: blue, orange, purple as specified in PRD
      const colorPalette = [
        [0.235, 0.51, 0.96],  // Blue #3B82F6
        [1.0, 0.647, 0.0],    // Orange #FF9500
        [0.573, 0.322, 0.902] // Purple #9233E6
      ];
      
      for (let i = 0; i < 1500; i++) {
        vertices.push(
          (Math.random() - 0.5) * 25,
          (Math.random() - 0.5) * 25,
          (Math.random() - 0.5) * 25
        );
        
        // Use the color palette
        const colorIndex = Math.floor(Math.random() * colorPalette.length);
        const selectedColor = colorPalette[colorIndex];
        colors.push(...selectedColor);
      }
      
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      
      const material = new THREE.PointsMaterial({
        size: 0.025,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
      });
      
      const particles = new THREE.Points(geometry, material);
      particles.name = 'particles';
      scene.add(particles);
      
      // Add floating geometric shapes
      createFloatingShapes(THREE, scene);
    };

    const createFloatingShapes = (THREE: any, scene: any) => {
      const shapesGroup = new THREE.Group();
      shapesGroup.name = 'floatingShapes';
      
      // Create various geometric shapes
      const shapes = [
        new THREE.BoxGeometry(0.1, 0.1, 0.1),
        new THREE.OctahedronGeometry(0.08),
        new THREE.TetrahedronGeometry(0.08),
      ];
      
      const materials = [
        new THREE.MeshBasicMaterial({ 
          color: 0x3B82F6, 
          transparent: true, 
          opacity: 0.3,
          wireframe: true 
        }),
        new THREE.MeshBasicMaterial({ 
          color: 0xFF9500, 
          transparent: true, 
          opacity: 0.3,
          wireframe: true 
        }),
        new THREE.MeshBasicMaterial({ 
          color: 0x9233E6, 
          transparent: true, 
          opacity: 0.3,
          wireframe: true 
        })
      ];
      
      for (let i = 0; i < 20; i++) {
        const geometry = shapes[Math.floor(Math.random() * shapes.length)];
        const material = materials[Math.floor(Math.random() * materials.length)];
        const mesh = new THREE.Mesh(geometry, material);
        
        mesh.position.set(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20
        );
        
        mesh.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        );
        
        shapesGroup.add(mesh);
      }
      
      scene.add(shapesGroup);
    };

    loadThreeJS();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
      data-testid="three-background"
    />
  );
}
