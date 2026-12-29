'use client';

import React, {
  forwardRef,
  useState,
  useEffect,
  useRef,
  useSyncExternalStore,
  useImperativeHandle,
  useMemo,
  CSSProperties,
} from 'react';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

export interface ConcaveCarouselItem {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  href?: string;
  sectionId?: string;
}

export interface ConcaveCarouselHandle {
  next: () => void;
  previous: () => void;
  goTo: (index: number) => void;
}

export interface ConcaveCarouselProps {
  items?: ConcaveCarouselItem[];
  startIndex?: number;
  aspect?: number;
  size?: number;
  curvature?: number;
  distance?: number;
  tilt?: number;
  gap?: number;
  radius?: number;
  reflection?: number;
  dim?: number;
  autoplay?: 'drift' | 'step' | 'off';
  speed?: number;
  interval?: number;
  snap?: boolean;
  inertia?: number;
  pauseOnHover?: boolean;
  draggable?: boolean;
  wheel?: boolean;
  captions?: boolean;
  controls?: boolean;
  backgroundColor?: string;
  paused?: boolean;
  dpr?: number;
  ariaLabel?: string;
  onIndexChange?: (index: number) => void;
  onSelect?: (item: ConcaveCarouselItem, index: number) => void;
  className?: string;
  style?: CSSProperties;
}

const DEFAULT_ITEMS: ConcaveCarouselItem[] = [
  { src: '/images/hero/hero-fabrics.png', alt: 'Fabrics', title: 'Fabrics', subtitle: 'Mill Archives & Fine Textile Retail', href: '/fabrics' },
  { src: '/images/hero/hero-fine-suits.png', alt: 'Fine Suits', title: 'Fine Suits', subtitle: 'Bespoke Western Sartorial Atelier', href: '/collections/suits-blazers' },
  { src: '/images/hero/hero-south-indian-ethnics.png', alt: 'Ethnics', title: 'Ethnics', subtitle: 'South Indian Traditional Silks & Zari Weaves', href: '/collections/ethnics' },
  { src: '/images/hero/hero-indo-western.png', alt: 'Indo Western', title: 'Indo Western', subtitle: 'Contemporary Fusion & Architectural Layering', href: '/collections/modi-coats-jackets' },
  { src: '/images/hero/hero-weddings.png', alt: 'Weddings Collections', title: 'Weddings Collections', subtitle: 'Regal Ceremonial & Bridal Groom Trousseaus', href: '/collections/sherwanis' },
  { src: '/images/hero/hero-corporate-uniforms.png', alt: 'Corporate Uniforms', title: 'Corporate Uniforms', subtitle: 'Institutional Workforce Apparel', href: '/corporate' },
  { src: '/images/hero/hero-custom-tailoring.png', alt: 'Custom Tailorings', title: 'Custom Tailorings', subtitle: 'Bespoke Made-to-Measure Sartorial Discipline', href: '/tailoring' },
];

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

function subscribePrefersReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getPrefersReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function parseHexColor(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace('#', '');
  if (!/^[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(clean)) return null;
  const full = clean.length === 3 ? clean.replace(/./g, (c) => c + c) : clean;
  return [0, 2, 4].map((offset) => parseInt(full.slice(offset, offset + 2), 16) / 255) as [number, number, number];
}

function isLightColor(colorStr: string): boolean {
  const rgb = parseHexColor(colorStr);
  if (!rgb) return false;
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2] > 0.6;
}

const VERTEX_SHADER = `
uniform float uCenter;
uniform float uWidth;
uniform float uK;
uniform float uFloor;
uniform float uMirror;
varying vec2 vUv;
varying float vLift;

void main() {
  vUv = uv;
  float s = uCenter + (uv.x - 0.5) * uWidth;
  float y = uv.y - 0.5;
  float x = s;
  float z = 0.0;
  if (uK > 1e-5) {
    float a = s * uK;
    float h = sin(a * 0.5);
    x = sin(a) / uK;
    z = 2.0 * h * h / uK;
  }
  vLift = y - uFloor;
  if (uMirror > 0.5) y = 2.0 * uFloor - y;
  gl_Position = projectionMatrix * viewMatrix * vec4(x, y, z, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform sampler2D uImage;
uniform float uImageAspect;
uniform float uWidth;
uniform float uRadius;
uniform float uLoaded;
uniform float uAlpha;
uniform float uMirror;
uniform float uReflect;
uniform float uDim;
uniform float uHover;
uniform float uFocalY;
uniform float uYMin;
uniform float uYMax;
uniform vec2 uResolution;
uniform vec3 uPlaceholder;
varying vec2 vUv;
varying float vLift;

float roundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 size = vec2(uWidth, 1.0);
  vec2 p = (vUv - 0.5) * size;
  float lift = max(vLift, 0.0);
  float mirror = step(0.5, uMirror);
  float soft = 1.0 + mirror * lift * 26.0;
  float d = roundBox(p, size * 0.5, min(uRadius, 0.5 * min(size.x, size.y)));
  float aa = max(fwidth(d), 1e-5) * 0.7 * soft;
  float mask = 1.0 - smoothstep(-aa, aa, d);

  float fade = mix(1.0, uReflect * pow(1.0 - clamp(lift / 0.62, 0.0, 1.0), 2.2), mirror);
  float alpha = mask * fade * uAlpha;
  if (alpha < 0.002) discard;

  // Mathematically exact, undistorted object-fit: cover mapping
  float panelAspect = size.x / size.y;
  vec2 uv;
  if (panelAspect >= uImageAspect) {
    // Panel is wider than image: fit width, crop height centered on uFocalY
    float scaleY = uImageAspect / panelAspect;
    uv.x = vUv.x;
    uv.y = clamp((vUv.y - 0.5) * scaleY + uFocalY, 0.0, 1.0);
  } else {
    // Panel is taller than image: fit height, crop width symmetrically
    float scaleX = panelAspect / uImageAspect;
    uv.x = clamp((vUv.x - 0.5) * scaleX + 0.5, 0.0, 1.0);
    uv.y = vUv.y;
  }
  vec3 color = texture2D(uImage, uv).rgb;

  float loaded = clamp(uLoaded, 0.0, 1.0);
  vec3 rgb = mix(uPlaceholder, color, loaded);
  alpha *= mix(0.12, 1.0, loaded);
  gl_FragColor = vec4(rgb * alpha, alpha);
}
`;

const SR_ONLY_STYLE: CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

const TOUCH_CANVAS_STYLE: CSSProperties = {
  position: 'absolute',
  inset: 0,
  touchAction: 'pan-y',
  userSelect: 'none',
  WebkitUserSelect: 'none',
  WebkitTouchCallout: 'none',
  cursor: 'grab',
  zIndex: 1,
};

const CAPTIONS_LAYER_STYLE: CSSProperties = {
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
  zIndex: 15,
};

const CONTROL_BTN_STYLE: CSSProperties = {
  width: 36,
  height: 36,
  display: 'grid',
  placeItems: 'center',
  padding: 0,
  borderRadius: 999,
  border: '1px solid rgba(23, 63, 53, 0.2)',
  background: '#FFFFFF',
  color: '#173F35',
  cursor: 'pointer',
  pointerEvents: 'auto',
  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
  transition: 'background-color 160ms ease, transform 160ms ease',
};

export const ConcaveCarousel = forwardRef<ConcaveCarouselHandle, ConcaveCarouselProps>(
  function ConcaveCarousel(
    {
      items = DEFAULT_ITEMS,
      startIndex = 0,
      aspect = 1.25,
      size = 0.46,
      curvature = 0.72,
      distance = 4,
      tilt = 0,
      gap = 16,
      radius = 14,
      reflection = 0.06,
      dim = 0.35,
      autoplay = 'drift',
      speed = 0.16,
      interval = 4,
      snap = true,
      inertia = 0.5,
      pauseOnHover = true,
      draggable = true,
      wheel = true,
      captions = true,
      controls = true,
      backgroundColor = 'transparent',
      paused = false,
      dpr = 2,
      ariaLabel = 'Concave carousel. Drag, scroll or use arrow keys to navigate.',
      onIndexChange,
      onSelect,
      className,
      style,
    },
    ref
  ) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasWrapRef = useRef<HTMLDivElement>(null);
    const captionsRef = useRef<HTMLDivElement>(null);
    const controlsRef = useRef<{ step: (dir: number) => void; goTo: (idx: number) => void } | null>(null);

    const prefersReducedMotion = useSyncExternalStore(
      subscribePrefersReducedMotion,
      getPrefersReducedMotionSnapshot,
      () => false
    );

    const activeList = items.length ? items : DEFAULT_ITEMS;
    const itemsRef = useRef(activeList);
    const [initialIndex] = useState(() => clamp(Math.round(startIndex), 0, Math.max(activeList.length - 1, 0)));
    const [activeIndex, setActiveIndex] = useState(initialIndex);
    const activeIndexRef = useRef(initialIndex);
    const [isPointerDown, setIsPointerDown] = useState(false);
    const [isFallbackMode, setIsFallbackMode] = useState(false);

    const config = {
      aspect,
      size,
      curvature,
      distance,
      tilt,
      gap,
      radius,
      reflection,
      dim,
      autoplay,
      speed,
      interval,
      snap,
      inertia,
      pauseOnHover,
      draggable,
      wheel,
      captions,
      controls,
      backgroundColor,
      paused,
      dpr,
      reduced: prefersReducedMotion,
      held: isPointerDown,
    };

    const configRef = useRef(config);
    const callbacksRef = useRef({ onIndexChange, onSelect });

    useEffect(() => {
      configRef.current = config;
      itemsRef.current = activeList;
      callbacksRef.current = { onIndexChange, onSelect };
    });

    useImperativeHandle(
      ref,
      () => ({
        next: () => controlsRef.current?.step(1),
        previous: () => controlsRef.current?.step(-1),
        goTo: (idx: number) => controlsRef.current?.goTo(idx),
      }),
      []
    );

    useEffect(() => {
      const container = containerRef.current;
      const canvasWrap = canvasWrapRef.current;
      const captionsLayer = captionsRef.current;
      if (!container || !canvasWrap || !captionsLayer) return;

      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          premultipliedAlpha: true,
          powerPreference: 'high-performance',
        });
      } catch {
        setIsFallbackMode(true);
        return;
      }

      canvasWrap.appendChild(canvas);
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.02, 400);
      const geometry = new THREE.PlaneGeometry(1, 1, 72, 1);

      const placeholderTex = new THREE.DataTexture(new Uint8Array([230, 240, 235, 255]), 1, 1);
      placeholderTex.needsUpdate = true;

      const resVec = new THREE.Vector2(1, 1);
      const camPosVec = new THREE.Vector3(1, 1, 1);
      const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

      interface PanelMesh {
        mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
        mirror: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
        uniforms: Record<string, THREE.IUniform>;
        mirrorUniforms: Record<string, THREE.IUniform>;
      }

      const panels: PanelMesh[] = [];
      for (let i = 0; i < 28; i++) {
        const uniforms: Record<string, THREE.IUniform> = {
          uCenter: { value: 0 },
          uWidth: { value: 1.25 },
          uK: { value: 0 },
          uFloor: { value: 0 },
          uMirror: { value: 0 },
          uImage: { value: placeholderTex },
          uImageAspect: { value: 1.25 },
          uRadius: { value: 0.04 },
          uLoaded: { value: 0 },
          uAlpha: { value: 1 },
          uReflect: { value: 0.06 },
          uDim: { value: 0.35 },
          uHover: { value: 0 },
          uResolution: { value: resVec },
          uPlaceholder: { value: new THREE.Color(0.9, 0.94, 0.91) },
          uFocalY: { value: 0.40 },
          uYMin: { value: 0.02 },
          uYMax: { value: 0.88 },
        };

        const mirrorUniforms: Record<string, THREE.IUniform> = {
          ...uniforms,
          uMirror: { value: 1 },
        };

        const mat = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
        });

        const mirrorMat = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms: mirrorUniforms,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
        });

        const mesh = new THREE.Mesh(geometry, mat);
        const mirror = new THREE.Mesh(geometry, mirrorMat);
        mesh.frustumCulled = false;
        mirror.frustumCulled = false;
        scene.add(mesh);
        scene.add(mirror);

        panels.push({ mesh, mirror, uniforms, mirrorUniforms });
      }

      if (typeof window !== 'undefined') {
        (window as any).__debugCarousel = {
          scene,
          camera,
          renderer,
          panels,
          getImageSlots: () => imageSlots,
        };
      }

      interface ImageSlot {
        image: HTMLImageElement;
        texture: THREE.Texture;
        aspect: number;
        ready: boolean;
        uploaded: boolean;
        fade: number;
      }

      let imageSlots: ImageSlot[] = [];
      let itemSignature = '';
      let width = 0;
      let height = 0;
      let dprVal = 1;
      let isInitialized = false;
      let scrollPos = initialIndex;
      let targetPos: number | null = initialIndex;
      let dragTargetPos: number | null = null;
      let wheelTargetPos: number | null = null;
      let velocity = 0;
      let dragHold = false;
      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragStartPos = 0;
      let lastMoveX = 0;
      let lastMoveTime = 0;
      let lastAnimTime = 0;
      let isVisible = true;
      let animFrameId = 0;
      let isHovered = false;

      const geom = {
        labelGap: 24,
        controlsTop: 28,
        unit: 1,
        pitch: 1.3,
        width: 1.25,
        k: 0.3,
        distance: 2.2,
        lift: 0,
        radius: 0.04,
      };

      const getCount = () => Math.max(itemsRef.current.length, 1);
      const wrapIdx = (n: number) => ((n % getCount()) + getCount()) % getCount();

      const syncItems = () => {
        const curItems = itemsRef.current;
        const sig = curItems.map((it) => it.src).join(' ');
        if (sig === itemSignature) return;
        itemSignature = sig;

        imageSlots.forEach((slot) => {
          slot.image.onload = null;
          slot.texture.dispose();
        });

        imageSlots = curItems.map((it) => {
          const img = new Image();
          if (!it.src.startsWith('/') && !it.src.startsWith('.')) {
            img.crossOrigin = 'anonymous';
          }
          const tex = new THREE.Texture(img);
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.generateMipmaps = true;
          tex.anisotropy = maxAniso;

          const slot: ImageSlot = {
            image: img,
            texture: tex,
            aspect: 0.78,
            ready: false,
            uploaded: false,
            fade: 0,
          };

          const handleLoad = () => {
            if (img.naturalWidth && img.naturalHeight) {
              slot.aspect = img.naturalWidth / img.naturalHeight;
            }
            slot.ready = true;
            tex.needsUpdate = true;
            slot.uploaded = true;
            slot.fade = 1;
            kick();
          };

          img.onload = handleLoad;
          img.src = it.src;
          if (img.complete && img.naturalWidth) {
            handleLoad();
          }
          return slot;
        });
      };

      const updateLayout = () => {
        const rect = container.getBoundingClientRect();
        if (rect.width < 1 || rect.height < 1) return false;
        width = Math.floor(rect.width);
        height = Math.floor(rect.height);
        dprVal = Math.min(window.devicePixelRatio || 1, configRef.current.dpr);

        renderer.setSize(width, height, false);
        renderer.setPixelRatio(dprVal);
        resVec.set(width * dprVal, height * dprVal);

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        const vFovRad = (camera.fov * Math.PI) / 180;
        const visibleHAtDist1 = 2 * Math.tan(vFovRad / 2);

        const cfg = configRef.current;
        const panelHeight = Math.min(height * cfg.size, (width * cfg.size) / cfg.aspect);
        geom.unit = panelHeight;
        geom.width = cfg.aspect;
        geom.pitch = cfg.aspect + cfg.gap / panelHeight;
        geom.radius = (cfg.radius / panelHeight);
        geom.k = clamp(cfg.curvature, 0, 1) * 0.8;
        geom.distance = cfg.distance;

        // Position camera: centered on optical axis for balanced vertical framing
        camera.position.set(0, 0, geom.distance);
        camera.lookAt(0, 0, 0);
        camera.updateMatrixWorld(true);

        isInitialized = true;
        return true;
      };

      const render = (timeMs: number) => {
        animFrameId = 0;
        if (!isVisible) return;
        if (!isInitialized) {
          if (!updateLayout()) return;
        }

        const delta = lastAnimTime ? Math.min((timeMs - lastAnimTime) / 1000, 0.05) : 1 / 60;
        lastAnimTime = timeMs;

        const cfg = configRef.current;

        // Auto drift if applicable — stops immediately when hovered
        const isPausedByHover = Boolean(cfg.pauseOnHover && isHovered);

        const isSnapping = targetPos !== null && Math.abs(targetPos - scrollPos) > 0.002;

        if (isDragging && dragTargetPos !== null) {
          // Silky-smooth ball-wheel tracking while holding and moving
          scrollPos += (dragTargetPos - scrollPos) * Math.min(1, delta * 24);
        } else if (wheelTargetPos !== null) {
          // Smoothly interpolate trackpad / wheel scrolling every frame
          const diff = wheelTargetPos - scrollPos;
          scrollPos += diff * Math.min(1, delta * 18);
          if (Math.abs(diff) < 0.001) {
            scrollPos = wheelTargetPos;
            wheelTargetPos = null;
          }
        } else if (Math.abs(velocity) > 0.02 && !dragHold) {
          // Revolver-cylinder momentum / inertia coasting after release
          scrollPos += velocity * delta;
          const friction = Math.max(1.5, 5.0 - cfg.inertia * 3.0);
          velocity *= Math.exp(-friction * delta);
          if (Math.abs(velocity) <= 0.18 && cfg.snap) {
            targetPos = Math.round(scrollPos + velocity * 0.15);
            velocity = 0;
          }
        } else if (isSnapping && !dragHold) {
          // Smooth, crisp spring-like ease snap towards targetPos
          const diff = targetPos! - scrollPos;
          scrollPos += diff * Math.min(1, delta * 7.5);
          if (Math.abs(diff) < 0.002) {
            scrollPos = targetPos!;
            targetPos = null;
          }
        } else if (cfg.autoplay === 'drift' && !cfg.paused && !cfg.reduced && !dragHold && !cfg.held && !isPausedByHover) {
          scrollPos += cfg.speed * delta;
        } else if (cfg.snap && !dragHold && !isPausedByHover) {
          const nearest = Math.round(scrollPos);
          if (Math.abs(nearest - scrollPos) > 0.002) {
            scrollPos += (nearest - scrollPos) * Math.min(1, delta * 7.5);
          }
        }

        const centerIdx = wrapIdx(Math.round(scrollPos));
        if (centerIdx !== activeIndexRef.current) {
          activeIndexRef.current = centerIdx;
          setActiveIndex(centerIdx);
          callbacksRef.current.onIndexChange?.(centerIdx);
        }

        // Update meshes along concave arc (front visible cards, full 1.0 opacity, zero fade on images)
        const count = getCount();
        const baseIdx = Math.round(scrollPos);

        for (let i = 0; i < panels.length; i++) {
          const slotIdx = i - Math.floor(panels.length / 2);
          const itemIdx = baseIdx + slotIdx;
          const panel = panels[i];
          const wrapped = wrapIdx(itemIdx);
          const it = itemsRef.current[wrapped];
          const imgSlot = imageSlots[wrapped];

          const arcOffset = (itemIdx - scrollPos) * geom.pitch;
          const dist = Math.abs(itemIdx - scrollPos);
          // Render cards well past the viewport edges at full 1.0 opacity so they scroll in/out like a fixed reel with no pop-in or fade effects
          const inView = dist <= 4.5;

          panel.mesh.visible = inView;
          panel.mirror.visible = inView && cfg.reflection > 0;

          if (inView) {
            panel.uniforms.uCenter.value = arcOffset;
            panel.uniforms.uWidth.value = geom.width;
            panel.uniforms.uK.value = geom.k;
            panel.uniforms.uRadius.value = geom.radius;
            panel.uniforms.uReflect.value = cfg.reflection;
            panel.uniforms.uDim.value = cfg.dim;
            panel.uniforms.uAlpha.value = 1.0;

            // Images are custom-framed first-half crops (collar down to waist, zero face)
            panel.uniforms.uFocalY.value = 0.50;
            panel.uniforms.uYMin.value = 0.0;
            panel.uniforms.uYMax.value = 1.0;

            if (imgSlot && imgSlot.uploaded) {
              panel.uniforms.uImage.value = imgSlot.texture;
              panel.uniforms.uImageAspect.value = imgSlot.aspect;
              panel.uniforms.uLoaded.value = 1.0;
            } else {
              panel.uniforms.uLoaded.value = 0.0;
            }

            panel.mirrorUniforms.uCenter.value = arcOffset;
            panel.mirrorUniforms.uWidth.value = geom.width;
            panel.mirrorUniforms.uK.value = geom.k;
            panel.mirrorUniforms.uRadius.value = geom.radius;
            panel.mirrorUniforms.uReflect.value = cfg.reflection;
            panel.mirrorUniforms.uDim.value = cfg.dim;
            panel.mirrorUniforms.uAlpha.value = 1.0;
            panel.mirrorUniforms.uFocalY.value = 0.50;
            panel.mirrorUniforms.uYMin.value = 0.0;
            panel.mirrorUniforms.uYMax.value = 1.0;
            if (imgSlot && imgSlot.uploaded) {
              panel.mirrorUniforms.uImage.value = imgSlot.texture;
              panel.mirrorUniforms.uImageAspect.value = imgSlot.aspect;
              panel.mirrorUniforms.uLoaded.value = 1.0;
            }
          }
        }

        // Render WebGL scene
        renderer.render(scene, camera);
        animFrameId = requestAnimationFrame(render);
      };

      const kick = () => {
        if (!animFrameId) {
          animFrameId = requestAnimationFrame(render);
        }
      };

      const step = (dir: number) => {
        const cur = targetPos !== null ? targetPos : scrollPos;
        targetPos = Math.round(cur) + dir;
        kick();
      };

      const goTo = (targetIdx: number) => {
        const count = getCount();
        const cur = targetPos !== null ? targetPos : scrollPos;
        const curWrapped = wrapIdx(Math.round(cur));
        const diff =
          (((targetIdx - curWrapped) % count) + count + Math.floor(count / 2)) % count -
          Math.floor(count / 2);
        targetPos = Math.round(cur) + diff;
        kick();
      };

      controlsRef.current = { step, goTo };
      if (typeof window !== 'undefined') {
        (window as any).__debugCarousel = {
          ...((window as any).__debugCarousel || {}),
          controls: controlsRef.current,
          getScrollPos: () => scrollPos,
          getTargetPos: () => targetPos,
          step,
          goTo,
        };
      }

      // Pointer event handlers
      const onPointerDown = (e: PointerEvent) => {
        if (!configRef.current.draggable) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        dragHold = true;
        isDragging = false;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragStartPos = scrollPos;
        dragTargetPos = scrollPos;
        lastMoveX = e.clientX;
        lastMoveTime = performance.now();
        targetPos = null;
        velocity = 0;
      };

      const onPointerMove = (e: PointerEvent) => {
        // Track hover state for pausing motion when cursor is over the carousel / images
        if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
          const rect = container.getBoundingClientRect();
          const inside =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;

          if (inside && !isHovered) {
            isHovered = true;
          } else if (!inside && isHovered && !dragHold) {
            isHovered = false;
          }

          // Dynamic cursor: pointer when hovering over any visible card, grab when over empty canvas
          if (inside && !dragHold && !isDragging) {
            const hasInternalDock = Boolean(configRef.current.captions || configRef.current.controls);
            const clickY = e.clientY - rect.top;
            if (!hasInternalDock || clickY < rect.height * 0.76) {
              const mouseVec = new THREE.Vector2(
                ((e.clientX - rect.left) / rect.width) * 2 - 1,
                -(((e.clientY - rect.top) / rect.height) * 2 - 1)
              );
              const raycaster = new THREE.Raycaster();
              raycaster.setFromCamera(mouseVec, camera);
              const visibleMeshes = panels.filter((p) => p.mesh.visible).map((p) => p.mesh);
              const hits = raycaster.intersectObjects(visibleMeshes);
              canvasWrap.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
            } else {
              canvasWrap.style.cursor = 'default';
            }
          }
        }

        if (!dragHold) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;

        if (!isDragging) {
          // If vertical gesture, release immediately to let browser scroll the page
          if (Math.abs(dy) > 5 && Math.abs(dy) >= Math.abs(dx)) {
            dragHold = false;
            return;
          }
          if (Math.abs(dx) > 4 && Math.abs(dx) > Math.abs(dy)) {
            isDragging = true;
            setIsPointerDown(true);
            canvasWrap.style.cursor = 'grabbing';
            try {
              (canvasWrap as HTMLElement)?.setPointerCapture(e.pointerId);
            } catch {}
          }
        }

        if (isDragging) {
          const scale = Math.max(width * 0.75, 360);
          const deltaPos = -dx / scale;
          dragTargetPos = dragStartPos + deltaPos;

          const now = performance.now();
          const dt = (now - lastMoveTime) / 1000;
          if (dt > 0.001) {
            const instVel = (-(e.clientX - lastMoveX) / scale) / dt;
            velocity = velocity * 0.45 + instVel * 0.55;
            lastMoveX = e.clientX;
            lastMoveTime = now;
          }
          kick();
        }
      };

      const onPointerUp = (e: PointerEvent) => {
        if (e.pointerType === 'touch') {
          isHovered = false;
        }
        if (!dragHold && !isDragging) return;
        const wasDragging = isDragging;
        dragHold = false;
        isDragging = false;
        setIsPointerDown(false);
        canvasWrap.style.cursor = 'grab';
        try {
          (canvasWrap as HTMLElement)?.releasePointerCapture(e.pointerId);
        } catch {}

        if (wasDragging) {
          dragTargetPos = null;
          // If pointer was held still before release, clear stale velocity
          if (performance.now() - lastMoveTime > 90) {
            velocity = 0;
          }
          if (Math.abs(velocity) <= 0.18 && configRef.current.snap) {
            targetPos = Math.round(scrollPos);
            velocity = 0;
          }
        } else {
          // Card Click Detection: Raycast into 3D scene to detect which collection card was clicked
          const rect = canvasWrap.getBoundingClientRect();
          const clickY = e.clientY - rect.top;
          // Ignore clicks below cards only when internal caption dock is active
          const hasInternalDock = Boolean(configRef.current.captions || configRef.current.controls);
          if (!hasInternalDock || clickY < rect.height * 0.76) {
            const mouseVec = new THREE.Vector2(
              ((e.clientX - rect.left) / rect.width) * 2 - 1,
              -(((e.clientY - rect.top) / rect.height) * 2 - 1)
            );
            const raycaster = new THREE.Raycaster();
            raycaster.setFromCamera(mouseVec, camera);
            const visibleMeshes = panels.filter((p) => p.mesh.visible).map((p) => p.mesh);
            const intersects = raycaster.intersectObjects(visibleMeshes);
            if (intersects.length > 0) {
              const hitMesh = intersects[0].object;
              const panelIdx = panels.findIndex((p) => p.mesh === hitMesh);
              if (panelIdx !== -1) {
                const slotIdx = panelIdx - Math.floor(panels.length / 2);
                const itemIdx = Math.round(scrollPos) + slotIdx;
                const wrapped = wrapIdx(itemIdx);
                const clickedItem = itemsRef.current[wrapped];
                if (clickedItem) {
                  callbacksRef.current.onSelect?.(clickedItem, wrapped);
                  if (slotIdx !== 0) {
                    goTo(wrapped);
                  }
                  if (clickedItem.sectionId) {
                    window.dispatchEvent(
                      new CustomEvent('expand-collection', { detail: { sectionId: clickedItem.sectionId } })
                    );
                    const el = document.getElementById(clickedItem.sectionId);
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      el.classList.add('ring-2', 'ring-forest', 'transition-all');
                      setTimeout(() => el.classList.remove('ring-2', 'ring-forest'), 2500);
                    }
                  } else if (clickedItem.href) {
                    window.location.href = clickedItem.href;
                  }
                }
              }
            }
          }
        }
        kick();
      };

      let lastWheelTime = 0;
      let wheelTimeout: ReturnType<typeof setTimeout> | null = null;

      const onWheel = (e: WheelEvent) => {
        if (!configRef.current.wheel) return;
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (Math.abs(delta) < 1) return;

        // Prevent page scroll while hovered over carousel so wheel/trackpad turns it
        e.preventDefault();

        const now = performance.now();
        // Detect discrete notched mouse wheel (line/page mode or exact 100/120px vertical ticks)
        const isNotchedWheel =
          e.deltaMode !== 0 ||
          (e.deltaX === 0 &&
            Math.abs(e.deltaY) >= 100 &&
            Number.isInteger(e.deltaY) &&
            (e.deltaY % 100 === 0 || e.deltaY % 120 === 0));

        if (isNotchedWheel) {
          if (now - lastWheelTime < 180) return;
          lastWheelTime = now;
          wheelTargetPos = null;
          const dir = delta < 0 ? 1 : -1;
          step(dir);
        } else {
          // Smooth trackpad scrolling: accumulate into wheelTargetPos and let rAF interpolate
          wheelTargetPos = (wheelTargetPos ?? scrollPos) - delta * 0.0022;
          targetPos = null;
          velocity = 0;
          kick();
          if (wheelTimeout) clearTimeout(wheelTimeout);
          wheelTimeout = setTimeout(() => {
            if (configRef.current.snap && wheelTargetPos !== null) {
              targetPos = Math.round(wheelTargetPos);
              wheelTargetPos = null;
              kick();
            }
          }, 180);
        }
      };

      const onPointerEnter = (e: PointerEvent) => {
        if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
          isHovered = true;
        }
      };

      const onPointerLeave = (e: PointerEvent) => {
        if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
          isHovered = false;
          canvasWrap.style.cursor = 'grab';
          kick();
        }
      };

      container.addEventListener('pointerenter', onPointerEnter);
      container.addEventListener('pointerleave', onPointerLeave);
      canvasWrap.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      container.addEventListener('wheel', onWheel, { passive: false });

      syncItems();
      updateLayout();
      kick();

      const resizeObserver = new ResizeObserver(() => {
        if (updateLayout()) kick();
      });
      resizeObserver.observe(container);

      return () => {
        if (animFrameId) cancelAnimationFrame(animFrameId);
        if (wheelTimeout) clearTimeout(wheelTimeout);
        resizeObserver.disconnect();
        container.removeEventListener('pointerenter', onPointerEnter);
        container.removeEventListener('pointerleave', onPointerLeave);
        canvasWrap.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        container.removeEventListener('wheel', onWheel);
        renderer.dispose();
        geometry.dispose();
        placeholderTex.dispose();
        imageSlots.forEach((slot) => {
          slot.image.onload = null;
          slot.texture.dispose();
        });
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      };
    }, [initialIndex]);

    const isLight = isLightColor(backgroundColor) || backgroundColor === 'transparent';
    const textColor = isLight ? '#173F35' : '#FAFDFB';
    const activeItem = activeList[activeIndex];

    return (
      <div
        ref={containerRef}
        className={cn(
          'relative h-full min-h-[420px] w-full overflow-hidden select-none outline-none focus-visible:ring-2 focus-visible:ring-forest/40',
          className
        )}
        style={{
          backgroundColor,
          color: textColor,
          ...style,
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        tabIndex={0}
      >
        <div ref={canvasWrapRef} style={TOUCH_CANVAS_STYLE} />
        <div ref={captionsRef} style={CAPTIONS_LAYER_STYLE} />

        {/* Accessible screen reader list */}
        <ul style={SR_ONLY_STYLE}>
          {activeList.map((item, idx) => (
            <li key={idx} aria-current={idx === activeIndex ? 'true' : undefined}>
              {item.title ? `${item.title}: ${item.alt}` : item.alt}
            </li>
          ))}
        </ul>

        {/* Centered Active Caption & Controls Dock (Unified flex column, zero overlap) */}
        {(captions || controls) && (
          <div className="absolute left-0 right-0 bottom-4 sm:bottom-6 z-20 flex flex-col items-center justify-center text-center pointer-events-none px-4">
            {captions && activeItem && (
              <div className="pointer-events-auto transition-all duration-300 max-w-[min(90vw,600px)]">
                {activeItem.href ? (
                  <a
                    href={activeItem.sectionId ? `#${activeItem.sectionId}` : activeItem.href}
                    onClick={(e) => {
                      if (activeItem.sectionId) {
                        e.preventDefault();
                        window.dispatchEvent(
                          new CustomEvent('expand-collection', { detail: { sectionId: activeItem.sectionId } })
                        );
                        const el = document.getElementById(activeItem.sectionId);
                        if (el) {
                          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          el.classList.add('ring-2', 'ring-forest', 'transition-all');
                          setTimeout(() => el.classList.remove('ring-2', 'ring-forest'), 2500);
                        }
                      }
                    }}
                    className="group inline-flex items-center justify-center gap-1.5 text-2xl sm:text-3xl font-serif font-medium text-forest hover:text-emerald-900 tracking-tight transition-colors cursor-pointer"
                  >
                    <span>{activeItem.title || activeItem.alt}</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="opacity-0 group-hover:opacity-100 transition-opacity -mr-1 text-forest"
                      aria-hidden="true"
                    >
                      <path d="M7 7h10v10" />
                      <path d="M7 17 17 7" />
                    </svg>
                  </a>
                ) : (
                  <h3 className="text-2xl sm:text-3xl font-serif font-medium text-forest tracking-tight">
                    {activeItem.title || activeItem.alt}
                  </h3>
                )}
                {activeItem.subtitle && (
                  <p className="text-xs sm:text-sm text-forest/75 font-sans mt-1.5 line-clamp-1 max-w-lg mx-auto">
                    {activeItem.subtitle}
                  </p>
                )}
              </div>
            )}

            {controls && (
              <div className="flex items-center justify-center gap-4 mt-3 sm:mt-3.5 pointer-events-auto">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() => controlsRef.current?.step(-1)}
                  style={CONTROL_BTN_STYLE}
                  className="hover:scale-105 active:scale-95 shadow-sm transition-all"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>

                <span className="font-mono font-medium tracking-wider text-xs px-3 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest select-none shadow-xs">
                  <span className="font-semibold">{String(activeIndex + 1).padStart(2, '0')}</span>
                  <span className="opacity-45"> / </span>
                  <span className="opacity-70">{String(activeList.length).padStart(2, '0')}</span>
                </span>

                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() => controlsRef.current?.step(1)}
                  style={CONTROL_BTN_STYLE}
                  className="hover:scale-105 active:scale-95 shadow-sm transition-all"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);

ConcaveCarousel.displayName = 'ConcaveCarousel';
