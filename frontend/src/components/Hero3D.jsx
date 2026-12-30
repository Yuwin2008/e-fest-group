import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let raf = 0;
    let visible = true;
    let t = 0;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 11.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    scene.add(new THREE.HemisphereLight(0x67e8f9, 0x0b1528, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(5, 6, 8);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xf59e0b, 1.1);
    rim.position.set(-6, -4, -5);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    // ---- catalyst nanoparticle core ----
    const coreGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const core = new THREE.Mesh(
      coreGeo,
      new THREE.MeshStandardMaterial({
        color: 0x0f1e38,
        metalness: 0.85,
        roughness: 0.3,
        flatShading: true,
        transparent: true,
        opacity: 0.96,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.14,
      })
    );
    root.add(core);

    const wire = new THREE.Mesh(
      coreGeo,
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.2 })
    );
    wire.scale.setScalar(1.015);
    root.add(wire);

    const pos = coreGeo.attributes.position;
    const seen = new Set();
    const pts = [];
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      const k = v.toArray().map((n) => n.toFixed(3)).join(",");
      if (!seen.has(k)) {
        seen.add(k);
        pts.push(v);
      }
    }
    const atomGeo = new THREE.SphereGeometry(0.085, 12, 12);
    const atomCyan = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
    const atomGold = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    pts.forEach((p, i) => {
      const a = new THREE.Mesh(atomGeo, i % 5 === 0 ? atomGold : atomCyan);
      a.position.copy(p).multiplyScalar(1.02);
      root.add(a);
    });

    // ---- electron orbit rings ----
    const rings = [];
    const ringSpecs = [
      { r: 3.3, color: 0x06b6d4, axis: new THREE.Euler(1.1, 0.3, 0), speed: 0.55 },
      { r: 3.9, color: 0x10b981, axis: new THREE.Euler(-0.7, 0.9, 0.4), speed: -0.42 },
      { r: 4.5, color: 0xf59e0b, axis: new THREE.Euler(0.4, -1.2, 0.9), speed: 0.32 },
    ];
    ringSpecs.forEach((s) => {
      const g = new THREE.Group();
      g.rotation.copy(s.axis);
      g.add(
        new THREE.Mesh(
          new THREE.TorusGeometry(s.r, 0.014, 8, 128),
          new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: 0.42 })
        )
      );
      const electrons = [];
      for (let i = 0; i < 2; i++) {
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), new THREE.MeshBasicMaterial({ color: s.color }));
        const halo = new THREE.Mesh(
          new THREE.SphereGeometry(0.17, 12, 12),
          new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: 0.22 })
        );
        e.add(halo);
        g.add(e);
        electrons.push(e);
      }
      rings.push({ g, electrons, r: s.r, speed: s.speed, offset: Math.random() * Math.PI * 2 });
      root.add(g);
    });

    // ---- floating molecules (H2O / H2 / OH) ----
    const molecules = [];
    function makeMolecule(kind, color) {
      const g = new THREE.Group();
      const matO = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.4,
        roughness: 0.35,
        emissive: color,
        emissiveIntensity: 0.35,
      });
      const matH = new THREE.MeshStandardMaterial({
        color,
        metalness: 0.5,
        roughness: 0.4,
        emissive: color,
        emissiveIntensity: 0.6,
      });
      const bondMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5 });
      const big = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 18), matO);
      g.add(big);
      const smallGeo = new THREE.SphereGeometry(0.17, 14, 14);
      const cylGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.6, 8);
      if (kind === "H2O") {
        [0.95, -0.95].forEach((ang) => {
          const h = new THREE.Mesh(smallGeo, matH);
          h.position.set(Math.sin(ang) * 0.58, Math.cos(ang) * 0.58, 0);
          const b = new THREE.Mesh(cylGeo, bondMat);
          b.position.set(h.position.x / 2, h.position.y / 2, 0);
          b.rotation.z = -ang;
          g.add(h, b);
        });
      } else if (kind === "H2") {
        const h1 = new THREE.Mesh(smallGeo, matH);
        h1.position.set(0.4, 0.09, 0);
        const h2 = new THREE.Mesh(smallGeo, matH);
        h2.position.set(-0.4, -0.09, 0);
        const b = new THREE.Mesh(cylGeo, bondMat);
        b.rotation.z = Math.PI / 2 - 0.22;
        g.add(h1, h2, b);
      } else {
        const h = new THREE.Mesh(smallGeo, matH);
        h.position.set(0.46, 0.3, 0.08);
        const b = new THREE.Mesh(cylGeo, bondMat);
        b.position.set(0.23, 0.15, 0.04);
        b.rotation.z = -0.55;
        g.add(h, b);
      }
      return g;
    }

    const molSpecs = [
      { kind: "H2O", color: 0x38bdf8, pos: [5.2, 1.9, -1.2], s: 1 },
      { kind: "H2", color: 0xe2e8f0, pos: [-5.5, 2.4, -0.8], s: 0.9 },
      { kind: "OH", color: 0xf59e0b, pos: [-4.7, -2.7, 0.6], s: 0.95 },
      { kind: "H2O", color: 0x38bdf8, pos: [4.5, -3.2, 1.2], s: 0.85 },
      { kind: "H2", color: 0x10b981, pos: [-3.3, 4.3, -2.4], s: 0.8 },
      { kind: "OH", color: 0xf59e0b, pos: [2.3, 4.7, -3.2], s: 0.9 },
      { kind: "H2O", color: 0x38bdf8, pos: [-6, -0.6, -3.4], s: 0.75 },
    ];
    molSpecs.forEach((m) => {
      const g = makeMolecule(m.kind, m.color);
      g.position.set(...m.pos);
      g.scale.setScalar(m.s);
      scene.add(g);
      molecules.push({ g, baseY: m.pos[1], phase: Math.random() * Math.PI * 2, bob: 0.5 + Math.random() * 0.5 });
    });

    // ---- ambient electron dust ----
    const pCount = (mount.clientWidth || 800) < 640 ? 180 : 420;
    const pGeo = new THREE.BufferGeometry();
    const arr = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 5.5 + Math.random() * 4.5;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(ph) * Math.cos(th);
      arr[i * 3 + 1] = r * Math.cos(ph) * 0.7;
      arr[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    const dust = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0x67e8f9, size: 0.035, transparent: true, opacity: 0.4, depthWrite: false })
    );
    scene.add(dust);

    // ---- interaction ----
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let userRot = 0;
    let dragging = false;
    let lastX = 0;
    const onMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
    };
    const onDrag = (e) => {
      if (dragging) {
        userRot += (e.clientX - lastX) * 0.005;
        lastX = e.clientX;
      }
    };
    const onUp = () => {
      dragging = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointermove", onDrag);
    window.addEventListener("pointerup", onUp);
    mount.addEventListener("pointerdown", onDown);
    mount.style.cursor = "grab";
    mount.style.touchAction = "pan-y";

    const io = new IntersectionObserver(
      ([en]) => {
        visible = en.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(mount);

    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!visible) return;
      t += dt;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      root.rotation.y = t * 0.1 + userRot + pointer.x * 0.28;
      root.rotation.x = pointer.y * 0.16;
      root.position.y = Math.sin(t * 0.5) * 0.12;

      rings.forEach((r) => {
        r.electrons.forEach((e, i) => {
          const a = t * r.speed + r.offset + i * Math.PI;
          e.position.set(Math.cos(a) * r.r, Math.sin(a) * r.r, 0);
        });
      });

      molecules.forEach((m) => {
        m.g.rotation.y += dt * 0.3;
        m.g.rotation.x += dt * 0.12;
        m.g.position.y = m.baseY + Math.sin(t * m.bob + m.phase) * 0.35;
      });

      dust.rotation.y = t * 0.02;

      camera.position.x = pointer.x * 0.6;
      camera.position.y = -pointer.y * 0.4;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointermove", onDrag);
      window.removeEventListener("pointerup", onUp);
      mount.removeEventListener("pointerdown", onDown);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}
