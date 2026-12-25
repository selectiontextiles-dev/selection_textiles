import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import type { Look } from './Hero';

function release(group: T.Object3D) {
  const materials = new Set<T.Material>();
  group.traverse((node) => {
    if (!(node instanceof T.Mesh)) return;
    node.geometry.dispose();
    for (const material of [node.material].flat()) materials.add(material);
  });
  materials.forEach((material) => {
    if (material instanceof T.MeshBasicMaterial) material.map?.dispose();
    material.dispose();
  });
  group.removeFromParent();
}

// The chest, neck, head and eye pivots are authored in the base GLB.
// Garments share the same chest pivot and never replace the face.
export function createStudio(canvas: HTMLCanvasElement, root: HTMLElement) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const basis = new KTX2Loader()
    .setTranscoderPath('/atelier/basis/')
    .setWorkerLimit(2)
    .detectSupport(renderer);
  const loader = new GLTFLoader()
    .setKTX2Loader(basis)
    .setMeshoptDecoder(MeshoptDecoder);
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-335, 335, 0, -860, 1, 2400);
  camera.position.z = 1200;
  const mobile = matchMedia('(pointer: coarse)').matches;
  const interval = 1000 / (mobile ? 30 : 60);
  const maxRatio = Math.min(devicePixelRatio, mobile ? 1.45 : 1.8);
  let ratio = maxRatio,
    slow = 0,
    last = 0,
    frame = 0,
    version = 0,
    disposed = false;
  const height = { value: 1 };
  const progress = { value: 1.02 };
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    height.value = canvas.height;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  let x = 0,
    y = 0,
    smile = 0,
    blinkAt = performance.now() + 3100;
  function point(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    x = T.MathUtils.clamp(
      (e.clientX - rect.left - rect.width * 0.5) / (root.clientWidth * 0.4),
      -1,
      1,
    );
    y = T.MathUtils.clamp(
      (e.clientY - rect.top - rect.height * 0.2) / (rect.height * 0.63),
      -1,
      1,
    );
    smile = Math.max(0, 1 - Math.hypot(x, y) * 0.82);
  }
  function reset() {
    x = y = smile = 0;
  }
  root.addEventListener('pointermove', point);
  root.addEventListener('pointerleave', reset);
  root.addEventListener('pointercancel', reset);
  window.addEventListener('blur', reset);

  const base = loader
    .loadAsync('/atelier/man/base.glb')
    .then(({ scene: body }) => {
      if (disposed) {
        release(body);
        return;
      }
      scene.add(body);
      const joint = (name: string) => body.getObjectByName(name)!;
      return {
        chest: joint('Chest'),
        neck: joint('Neck'),
        head: joint('Head'),
        eyes: [joint('Eye_L'), joint('Eye_R')],
        face: joint('Face') as T.Mesh,
      };
    })
    .catch(() => undefined);

  type Outfit = { group: T.Group; cloth: T.Mesh; side: { value: number } };
  let current: Outfit | undefined, old: Outfit | undefined;
  let start = 0,
    sway = 0;
  let visible = true;
  let draw: FrameRequestCallback | undefined;

  // One moving seam divides the two outfits, avoiding a second figure or doubled hands.
  function prepare(group: T.Group): Outfit {
    const cloth = group.getObjectByName('Garment') as T.Mesh;
    const material = cloth.material as T.MeshBasicMaterial;
    const side = { value: 1 };
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, { height, progress, side });
      shader.fragmentShader =
        'uniform float height, progress, side;\n' +
        shader.fragmentShader.replace(
          '#include <alphatest_fragment>',
          `
        #include <alphatest_fragment>
        float distanceToSeam=progress-(1.0-gl_FragCoord.y/height);
        if(distanceToSeam*side<0.0) discard;
        float glint=1.0-smoothstep(0.0,0.003,abs(distanceToSeam));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.0,.67,.24),glint*.85);
        `,
        );
    };
    group.position.y = 815;
    return { group, cloth, side };
  }

  function hide() {
    cancelAnimationFrame(frame);
    frame = 0;
    draw = undefined;
    delete canvas.dataset.ready;
  }
  canvas.addEventListener('webglcontextlost', hide);
  async function dress(look: Look) {
    const id = ++version;
    try {
      const [{ scene: garment }, rig] = await Promise.all([
        loader.loadAsync(look.model),
        base,
      ]);
      if (disposed || id !== version || !rig) {
        release(garment);
        if (!disposed && id === version && !rig) hide();
        return;
      }
      if (old) release(old.group);
      old = current;
      if (old) old.side.value = -1;
      progress.value = old ? 0 : 1.02;
      current = prepare(garment);
      rig.chest.add(garment);
      start = performance.now();
      sway = look.sway;
      const { chest, neck, head, eyes, face } = rig;
      const weights = face.morphTargetInfluences!;
      const { Blink, Smile } = face.morphTargetDictionary!;
      const tick = (now: number) => {
        if (disposed || !visible || !current) return;
        frame = requestAnimationFrame(tick);
        const dt = now - last;
        if (dt < interval - 1) return;
        last = now - Math.min(Math.max(dt - interval, 0), interval - 1);
        slow = dt > interval * 1.6 ? slow + 1 : Math.max(0, slow - 1);
        if (slow >= 24 && ratio > 0.85) {
          ratio = Math.max(0.85, ratio - 0.18);
          slow = 0;
          resize();
        }
        const ease = (ms: number) => 1 - Math.exp(-Math.min(dt, 64) / ms);
        function turn(
          node: T.Object3D,
          yaw: number,
          pitch: number,
          ms: number,
        ) {
          node.rotation.y += (x * yaw - node.rotation.y) * ease(ms);
          node.rotation.x += (y * pitch - node.rotation.x) * ease(ms);
        }
        for (const eye of eyes) turn(eye, 0.19, 0.105, 55);
        turn(head, 0.143, 0.075, 168);
        turn(neck, 0.032, 0.015, 205);
        turn(chest, 0.037, 0.004, 265);
        head.rotation.z += (-x * 0.035 - head.rotation.z) * ease(218);
        const breath = Math.sin(now * 0.00148);
        chest.scale.y = 1 + 0.003 * breath;
        chest.position.y = -815 + breath * 0.7;
        if (now > blinkAt + 175) blinkAt = now + 2600 + Math.random() * 3600;
        weights[Blink] = Math.max(0, 1 - Math.abs(now - blinkAt - 80) / 80);
        weights[Smile] += (smile * 0.92 - weights[Smile]) * ease(235);
        if (current.cloth.morphTargetInfluences)
          current.cloth.morphTargetInfluences[0] =
            (0.36 + 0.32 * breath + 0.3 * x) * sway;
        if (old) {
          const t = Math.min(1, Math.max(0, now - start) / 570);
          progress.value = 0.26 + 0.76 * t * t * (3 - 2 * t);
          if (t === 1) {
            release(old.group);
            old = undefined;
            progress.value = 1.02;
          }
        }
        renderer.render(scene, camera);
        if (canvas.dataset.ready !== look.slug)
          canvas.dataset.ready = look.slug;
      };
      cancelAnimationFrame(frame);
      draw = tick;
      if (visible) frame = requestAnimationFrame(tick);
    } catch {
      if (id === version) hide();
    }
  }
  return {
    dress,
    setVisible(next: boolean) {
      if (visible === next) return;
      visible = next;
      if (visible && draw) {
        frame = requestAnimationFrame(draw);
      } else {
        cancelAnimationFrame(frame);
        reset();
      }
    },
    dispose() {
      disposed = true;
      ++version;
      hide();
      observer.disconnect();
      root.removeEventListener('pointermove', point);
      root.removeEventListener('pointerleave', reset);
      root.removeEventListener('pointercancel', reset);
      window.removeEventListener('blur', reset);
      canvas.removeEventListener('webglcontextlost', hide);
      release(scene);
      basis.dispose();
      renderer.dispose();
    },
  };
}
export type Studio = ReturnType<typeof createStudio>;
