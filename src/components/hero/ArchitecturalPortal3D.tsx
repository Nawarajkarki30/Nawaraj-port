import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const checkWebGL = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
};

export const ArchitecturalPortal3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webGLSupported] = useState<boolean>(() => checkWebGL());

  useEffect(() => {
    if (!webGLSupported) return;
    const container = mountRef.current;
    if (!container) return;

    let isVisible = true;
    let animationFrameId: number;

    // Check user preference for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene with soft atmospheric fog tuned to #0D0E0C
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0d0e0c, 0.038);

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    // Architectural three-quarter camera framing
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0.15, 0.1, 6.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    // Root architectural sculpture group
    const portalGroup = new THREE.Group();
    portalGroup.scale.set(0.92, 0.92, 0.92);
    // Initial stately architectural three-quarter angle
    portalGroup.rotation.y = -0.14;
    portalGroup.rotation.x = 0.04;
    scene.add(portalGroup);

    // ==========================================
    // 1. REFINED MATERIALS (Basalt, Titanium, Smoked Glass)
    // ==========================================

    // Honed Dark Basalt Stone (Visible dark charcoal mineral surface)
    const basaltStoneMaterial = new THREE.MeshStandardMaterial({
      color: 0x222620,
      roughness: 0.76,
      metalness: 0.08,
      flatShading: false,
    });

    // Dark Basalt Recess Material (Slightly deeper tone for shadow slits)
    const basaltDeepMaterial = new THREE.MeshStandardMaterial({
      color: 0x161914,
      roughness: 0.85,
      metalness: 0.05,
    });

    // Brushed Titanium / Matte Metal (Bright razor-sharp metallic glints)
    const brushedTitaniumMaterial = new THREE.MeshStandardMaterial({
      color: 0xa6b0a0,
      roughness: 0.22,
      metalness: 0.94,
    });

    // Precision Smoked Glass (Nordic optical refraction & dark reflection)
    const smokedGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x141b12,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.88,
      thickness: 1.5,
      ior: 1.54,
      transparent: true,
      opacity: 0.78,
      reflectivity: 0.96,
    });

    // Floating Satin-Titanium Sphere
    const satinSphereMaterial = new THREE.MeshStandardMaterial({
      color: 0xc6d0c2,
      metalness: 0.94,
      roughness: 0.15,
    });

    // Hairline Precision Electric-Lime Ring
    const limeAccentMaterial = new THREE.MeshStandardMaterial({
      color: 0xc7f36b,
      emissive: 0xc7f36b,
      emissiveIntensity: 0.38,
      roughness: 0.22,
      metalness: 0.82,
    });

    // Soft Contact Shadow Plane (Under the pedestal plinth)
    const contactShadowMaterial = new THREE.MeshBasicMaterial({
      color: 0x050604,
      transparent: true,
      opacity: 0.55,
    });

    // ==========================================
    // 2. SCULPTURAL ARCHITECTURAL GEOMETRY
    // ==========================================

    // Contact shadow beneath stepped plinth
    const shadowGeo = new THREE.PlaneGeometry(4.4, 1.8);
    const shadowMesh = new THREE.Mesh(shadowGeo, contactShadowMaterial);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -1.88, 0);
    portalGroup.add(shadowMesh);

    // Stepped Base Plinths (Grounded architectural pedestal)
    const basePlinthTier1 = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.18, 1.05),
      basaltStoneMaterial
    );
    basePlinthTier1.position.set(0, -1.8, 0);
    portalGroup.add(basePlinthTier1);

    const basePlinthTier2 = new THREE.Mesh(
      new THREE.BoxGeometry(3.3, 0.14, 0.85),
      brushedTitaniumMaterial
    );
    basePlinthTier2.position.set(0, -1.64, 0);
    portalGroup.add(basePlinthTier2);

    const basePlinthTier3 = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.1, 0.72),
      basaltDeepMaterial
    );
    basePlinthTier3.position.set(0, -1.52, 0);
    portalGroup.add(basePlinthTier3);

    // Left Monolithic Pillar (Basalt Monolith + Titanium Inset Bevels)
    const leftBasaltPillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 3.1, 0.46),
      basaltStoneMaterial
    );
    leftBasaltPillar.position.set(-1.42, 0.08, 0);
    portalGroup.add(leftBasaltPillar);

    // Left Inner Titanium Edge
    const leftTitaniumChamfer = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 3.1, 0.48),
      brushedTitaniumMaterial
    );
    leftTitaniumChamfer.position.set(-1.18, 0.08, 0);
    portalGroup.add(leftTitaniumChamfer);

    // Left Precision Horizontal Datum Slits (Laser-etched architectural reveals)
    for (const yOffset of [-0.6, 0.1, 0.8]) {
      const datumSlit = new THREE.Mesh(
        new THREE.BoxGeometry(0.44, 0.025, 0.47),
        brushedTitaniumMaterial
      );
      datumSlit.position.set(-1.42, yOffset, 0);
      portalGroup.add(datumSlit);
    }

    // Right Monolithic Pillar (Basalt Monolith + Titanium Inset Bevels)
    const rightBasaltPillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 3.1, 0.46),
      basaltStoneMaterial
    );
    rightBasaltPillar.position.set(1.42, 0.08, 0);
    portalGroup.add(rightBasaltPillar);

    // Right Inner Titanium Edge
    const rightTitaniumChamfer = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 3.1, 0.48),
      brushedTitaniumMaterial
    );
    rightTitaniumChamfer.position.set(1.18, 0.08, 0);
    portalGroup.add(rightTitaniumChamfer);

    // Right Precision Horizontal Datum Slits
    for (const yOffset of [-0.6, 0.1, 0.8]) {
      const datumSlit = new THREE.Mesh(
        new THREE.BoxGeometry(0.44, 0.025, 0.47),
        brushedTitaniumMaterial
      );
      datumSlit.position.set(1.42, yOffset, 0);
      portalGroup.add(datumSlit);
    }

    // Top Cantilevered Transom / Lintel Beam
    const topTransom = new THREE.Mesh(
      new THREE.BoxGeometry(3.5, 0.36, 0.5),
      basaltStoneMaterial
    );
    topTransom.position.set(0, 1.72, 0);
    portalGroup.add(topTransom);

    const topTransomUnderside = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 0.07, 0.52),
      brushedTitaniumMaterial
    );
    topTransomUnderside.position.set(0, 1.51, 0);
    portalGroup.add(topTransomUnderside);

    // Central Smoked-Glass Gateway Arch Disc
    const glassDiscGeometry = new THREE.CylinderGeometry(1.22, 1.22, 0.08, 64);
    const smokedGlassDisc = new THREE.Mesh(glassDiscGeometry, smokedGlassMaterial);
    smokedGlassDisc.rotation.x = Math.PI / 2;
    smokedGlassDisc.position.set(0, 0, -0.06);
    portalGroup.add(smokedGlassDisc);

    // Precision Hairline Titanium Retaining Bezel for Glass
    const glassBezelGeometry = new THREE.TorusGeometry(1.24, 0.016, 24, 96);
    const glassBezel = new THREE.Mesh(glassBezelGeometry, brushedTitaniumMaterial);
    glassBezel.position.set(0, 0, -0.06);
    portalGroup.add(glassBezel);

    // Precision Hairline Orbit Ring (Restrained Electric Lime)
    const orbitRingGeometry = new THREE.TorusGeometry(1.3, 0.012, 24, 96);
    const limeOrbitRing = new THREE.Mesh(orbitRingGeometry, limeAccentMaterial);
    limeOrbitRing.rotation.x = Math.PI / 4.5;
    limeOrbitRing.rotation.y = Math.PI / 7;
    portalGroup.add(limeOrbitRing);

    // Central Floating Satin-Titanium Sphere
    const sphereGeometry = new THREE.SphereGeometry(0.58, 64, 64);
    const floatingSphere = new THREE.Mesh(sphereGeometry, satinSphereMaterial);
    floatingSphere.position.set(0, 0, 0.09);
    portalGroup.add(floatingSphere);

    // ==========================================
    // 3. DIMENSIONAL STUDIO LIGHTING SYSTEM
    // ==========================================

    // Balanced ambient light preserving basalt facet legibility
    const ambientLight = new THREE.AmbientLight(0x1a1e17, 1.35);
    scene.add(ambientLight);

    // Key Studio Light (High-right directional light casting razor-sharp metallic glints)
    const keyStudioLight = new THREE.DirectionalLight(0xffffff, 3.6);
    keyStudioLight.position.set(5.0, 5.0, 5.4);
    scene.add(keyStudioLight);

    // Rim / Kicker Light (High-back-left light separating monolith silhouettes from #0D0E0C)
    const rimKickerLight = new THREE.DirectionalLight(0x9cb098, 2.8);
    rimKickerLight.position.set(-5.2, 4.2, -4.0);
    scene.add(rimKickerLight);

    // Front-low Fill Light (Keeps architectural recesses clear and crisp)
    const fillLight = new THREE.DirectionalLight(0x384033, 1.3);
    fillLight.position.set(-2.2, -1.2, 3.8);
    scene.add(fillLight);

    // Concealed Architectural Electric-Lime Grazing Light (Inside plinth recess)
    const limeGrazingLight = new THREE.PointLight(0xc7f36b, 2.2, 5.5);
    limeGrazingLight.position.set(0, -1.25, 0.4);
    scene.add(limeGrazingLight);

    // Secondary subtle lime glint light
    const limeRimLight = new THREE.PointLight(0xc7f36b, 0.8, 3.5);
    limeRimLight.position.set(0, 1.4, -0.2);
    scene.add(limeRimLight);

    // ==========================================
    // 4. INTERACTION & ANIMATION LOOP
    // ==========================================

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollDepthOffset = 0;

    const handleMouseMove = (event: MouseEvent) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      // Strictly bounded to ~5 degrees (0.09 rad)
      targetX = x * 0.09;
      targetY = y * 0.06;
    };

    const handleScroll = () => {
      if (prefersReducedMotion) return;
      const scrollY = window.scrollY;
      if (scrollY < 800) {
        scrollDepthOffset = (scrollY / 800) * 0.08;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // IntersectionObserver to pause rendering when scrolled out of view
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // Responsive resize handling
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const elapsedTime = (performance.now() - startTime) * 0.001;

      if (!prefersReducedMotion) {
        // Stately hover for central sphere (dual sine harmonics)
        floatingSphere.position.y =
          Math.sin(elapsedTime * 1.1) * 0.055 + Math.cos(elapsedTime * 0.55) * 0.015;
        floatingSphere.rotation.y = elapsedTime * 0.09;

        // Controlled orbital rotation of lime ring
        limeOrbitRing.rotation.z = elapsedTime * 0.09;
        limeOrbitRing.rotation.y = Math.PI / 7 + Math.sin(elapsedTime * 0.4) * 0.04;

        // Delicate breathing pulse on lime grazing slit
        limeGrazingLight.intensity = 1.9 + Math.sin(elapsedTime * 1.6) * 0.3;

        // Smooth damping (lerp factor 0.038) for heavy physical tactile inertia
        currentX += (targetX - currentX) * 0.038;
        currentY += (targetY - currentY) * 0.038;

        portalGroup.rotation.y =
          -0.14 + currentX + Math.sin(elapsedTime * 0.32) * 0.022;
        portalGroup.rotation.x =
          0.04 - currentY + scrollDepthOffset + Math.cos(elapsedTime * 0.28) * 0.012;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement.parentElement) {
        renderer.domElement.parentElement.removeChild(renderer.domElement);
      }
      renderer.dispose();
      basaltStoneMaterial.dispose();
      basaltDeepMaterial.dispose();
      brushedTitaniumMaterial.dispose();
      smokedGlassMaterial.dispose();
      satinSphereMaterial.dispose();
      limeAccentMaterial.dispose();
      contactShadowMaterial.dispose();
      sphereGeometry.dispose();
      glassDiscGeometry.dispose();
      glassBezelGeometry.dispose();
      orbitRingGeometry.dispose();
      shadowGeo.dispose();
    };
  }, [webGLSupported]);

  return (
    <div className="relative w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[560px] xl:min-h-[620px] flex items-center justify-center">
      {/* Real-time 3D Canvas Mount with seamless edge feathering */}
      {webGLSupported ? (
        <div
          ref={mountRef}
          className="relative w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[560px] xl:min-h-[620px] cursor-grab active:cursor-grabbing z-10 [mask-image:radial-gradient(ellipse_at_center,black_64%,transparent_95%)]"
          aria-label="Interactive 3D Architectural Portal Sculpture"
        />
      ) : (
        /* WebGL Fallback: Precision Architectural Vector Silhouette */
        <div className="relative w-full h-[480px] flex items-center justify-center p-8 z-10">
          <div className="relative w-64 h-80 border border-[#30332D]/90 bg-[#161814]/60 flex flex-col items-center justify-center shadow-2xl">
            <div className="w-32 h-32 rounded-full border border-[#C7F36B]/30 flex items-center justify-center relative">
              <div className="absolute inset-2 rounded-full border border-[#C7F36B]/20 border-dashed" />
              <div className="w-16 h-16 rounded-full bg-[#1c2019] border border-[#C7F36B]/70 shadow-[0_0_24px_rgba(199,243,107,0.2)]" />
            </div>
            <div className="mt-8 text-center space-y-1">
              <div className="text-xs font-display font-medium text-[#F5F5EF]">
                Architectural Portal
              </div>
              <div className="text-[10px] font-mono tracking-widest text-[#9B9E95] uppercase">
                Studio Spatial Installation
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
