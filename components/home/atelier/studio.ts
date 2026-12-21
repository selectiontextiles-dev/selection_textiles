import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import type { Look } from './Hero';

function release(group: T.Object3D) {
  group.traverse((node) => {
    if (!(node instanceof T.Mesh)) return;
    node.geometry.dispose();
    if (node instanceof T.SkinnedMesh) node.skeleton.dispose();
    for (const material of [node.material].flat()) {
      for (const value of Object.values(material)) {
        if (value instanceof T.Texture) {
          value.image?.close?.();
          value.dispose();
        }
      }
      material.dispose();
    }
  });
  group.removeFromParent();
}

export function createStudio(canvas: HTMLCanvasElement, root: HTMLElement) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const basis = new KTX2Loader()
    .setTranscoderPath('/atelier/basis/')
    .detectSupport(renderer);
  const loader = new GLTFLoader()
    .setKTX2Loader(basis)
    .setMeshoptDecoder(MeshoptDecoder);
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 4;
  const mobile = matchMedia('(pointer: coarse)').matches;
  const interval = 1000 / (mobile ? 30 : 60);
  let ratio = Math.min(devicePixelRatio, mobile ? 1.15 : 1.6);
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.top = Math.max(1, (0.75 * h) / w);
    camera.bottom = -camera.top;
    camera.right = (camera.top * w) / h;
    camera.left = -camera.right;
    camera.position.y = camera.top - 1;
    camera.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  let dead = false,
    version = 0,
    frame = 0,
    last = 0,
    blink = 0,
    slow = 0;
  let x = 0,
    y = 0,
    smile = 0,
    sway = 0;
  let outfit: T.Group | undefined;
  let chestY = 0;
  const base = loader.loadAsync('/atelier/base.glb').then(({ scene: body }) => {
    if (dead) {
      release(body);
      return;
    }
    chestY = body.getObjectByName('Chest')?.position.y ?? 0;
    scene.add(body);
    return body;
  });
  function point(e: PointerEvent) {
    const rect = root.getBoundingClientRect();
    x = T.MathUtils.clamp(
      (2 * (e.clientX - rect.left)) / rect.width - 1,
      -1,
      1,
    );
    y = T.MathUtils.clamp(
      (2 * (e.clientY - rect.top)) / rect.height - 1,
      -1,
      1,
    );
    smile = 1;
  }
  function reset() {
    x = y = smile = 0;
  }
  root.addEventListener('pointermove', point);
  root.addEventListener('pointerleave', reset);
  root.addEventListener('pointercancel', reset);
  function hide() {
    delete canvas.dataset.ready;
    cancelAnimationFrame(frame);
  }
  canvas.addEventListener('webglcontextlost', hide);

  async function dress(look: Look) {
    const id = ++version;
    hide();
    if (outfit) {
      release(outfit);
      outfit = undefined;
    }
    try {
      const body = await base;
      if (dead || !body || id !== version || !look.model) return;
      const { scene: garment } = await loader.loadAsync(look.model);
      if (id !== version) {
        release(garment);
        return;
      }
      outfit = garment;
      scene.add(garment);
      const bones = new Map<string, T.Bone>();
      body.traverse((n) => {
        if (n instanceof T.Bone) bones.set(n.name, n);
      });
      garment.traverse((n) => {
        if (n instanceof T.SkinnedMesh) {
          n.skeleton.bones = n.skeleton.bones.map(
            (b) => bones.get(b.name) ?? b,
          );
        }
      });
      const face = body.getObjectByName('Face') as T.Mesh;
      const joints = ['Chest', 'Neck', 'Head', 'Eye_L', 'Eye_R', 'Lapel'].map(
        (name) => bones.get(name),
      );
      const morph = (name: string, target: number, k: number) => {
        const i = face?.morphTargetDictionary?.[name],
          a = face?.morphTargetInfluences;
        if (i !== undefined && a) a[i] += (target - a[i]) * k;
      };
      sway = look.sway;
      blink = performance.now() + 2200;
      const tick = (t: number) => {
        frame = requestAnimationFrame(tick);
        const dt = t - last;
        if (dt < interval - 1) return;
        last = t - Math.max(0, Math.min(interval - 1, dt - interval));
        slow = dt > interval * 1.5 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 25 && ratio > 0.8) {
          ratio = Math.max(0.8, ratio - 0.2);
          slow = 0;
          resize();
        }
        const k = 1 - Math.exp(-dt / 125);
        joints.forEach((bone, i) => {
          if (!bone) return;
          const limit = [0.045, 0.06, 0.16, 0.17, 0.17, 0.035 * sway][i];
          bone.rotation.y += (x * limit - bone.rotation.y) * k;
          bone.rotation.x += (y * limit * 0.55 - bone.rotation.x) * k;
        });
        if (joints[0])
          joints[0].position.y = chestY + Math.sin(t * 0.00165) * 0.005;
        if (t > blink + 165) blink = t + 2100 + Math.random() * 3600;
        morph('Blink', Math.max(0, 1 - Math.abs(t - blink - 75) / 75), 1);
        morph('Smile', smile * 0.45, k);
        renderer.render(scene, camera);
        if (renderer.info.render.triangles > 45000) {
          hide();
          return;
        }
        if (!canvas.hasAttribute('data-ready')) canvas.dataset.ready = '';
      };
      frame = requestAnimationFrame(tick);
    } catch {
      if (id === version) hide();
    }
  }
  return {
    dress,
    dispose() {
      dead = true;
      version++;
      hide();
      observer.disconnect();
      root.removeEventListener('pointermove', point);
      root.removeEventListener('pointerleave', reset);
      root.removeEventListener('pointercancel', reset);
      canvas.removeEventListener('webglcontextlost', hide);
      release(scene);
      basis.dispose();
      renderer.dispose();
    },
  };
}
export type Studio = ReturnType<typeof createStudio>;
