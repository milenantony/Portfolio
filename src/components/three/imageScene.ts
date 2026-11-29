import {
  Color,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  Texture,
  WebGLRenderer,
} from "three";
import { createProjectOrbit } from "./projectOrbit";

export type ImageEffect = "portrait" | "project";

export function startImageScene(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  effect: ImageEffect,
  readPointer: () => { x: number; y: number },
  onFirstFrame: () => void
) {
  const portrait = effect === "portrait";
  let renderer: WebGLRenderer;
  try {
    const context = canvas.getContext("webgl2", { alpha: !portrait, antialias: true });
    if (!context) return;
    renderer = new WebGLRenderer({ canvas, context, alpha: !portrait, antialias: true });
  } catch {
    return;
  }

  const scene = new Scene();
  if (portrait) scene.background = new Color(0x111827);

  const camera = new PerspectiveCamera(34, 1, 0.1, 20);
  camera.position.z = 4;
  const planeHeight = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
  const artwork = new Group();
  scene.add(artwork);

  const texture = portrait ? new Texture(image) : null;
  const plateGeometry = new PlaneGeometry(1, 1);
  const edgeGeometry = new EdgesGeometry(plateGeometry);
  const surfaceMaterial = new MeshBasicMaterial({ map: texture });
  const plateMaterial = new MeshBasicMaterial({ color: 0x34465d });
  const edgeMaterial = new LineBasicMaterial({ color: 0xff8a3d });
  const orbit = portrait ? null : createProjectOrbit(artwork);
  const layers = portrait ? [0xff8a3d, 0xa99af5, 0xff8a3d].map((color) =>
    new LineSegments(edgeGeometry, new LineBasicMaterial({ color, transparent: true, opacity: 0.68 }))
  ) : [];
  for (const layer of layers) artwork.add(layer);

  if (texture) {
    texture.colorSpace = SRGBColorSpace;
    texture.needsUpdate = true;
    artwork.add(new Mesh(plateGeometry, surfaceMaterial));
    const back = new Mesh(plateGeometry, plateMaterial);
    back.position.set(0.035, -0.035, -0.12);
    back.add(new LineSegments(edgeGeometry, edgeMaterial));
    artwork.add(back);
  }

  const imageAspect = image.naturalWidth / image.naturalHeight;

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const aspect = width / height;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    const fit = portrait ? 0.79 : 0.86;
    artwork.scale.set(planeHeight * aspect * fit, planeHeight * fit, 1);

    const repeatX = Math.min(1, aspect / imageAspect);
    const repeatY = Math.min(1, imageAspect / aspect);
    texture?.repeat.set(repeatX, repeatY);
    texture?.offset.set((1 - repeatX) / 2, (1 - repeatY) / 2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height, false);
  }

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const startedAt = performance.now();
  let firstFrame = true;
  artwork.rotation.y = portrait ? -0.28 : 0;

  renderer.setAnimationLoop((now) => {
    const { x, y } = readPointer();
    const seconds = Math.max(0, (now - startedAt) / 1000);
    const easeIn = Math.min(seconds / 0.45, 1);
    artwork.rotation.x += (y * (portrait ? 0.17 : 0.04) - artwork.rotation.x) * 0.12;
    artwork.rotation.y += (x * (portrait ? 0.24 : 0.07) - artwork.rotation.y) * 0.12;

    if (portrait) {
      // The frames fan out behind the photo in a staggered wave.
      artwork.position.z = 0.12 * easeIn;
      layers.forEach((layer, index) => {
        const depth = index + 1;
        const wave = (0.5 + 0.5 * Math.sin(seconds * 2.1 - index * 0.65)) * easeIn;
        layer.position.set(depth * 0.027 * wave, -depth * 0.026 * wave, -0.15 - depth * 0.16);
        layer.rotation.z = depth * (0.045 + 0.055 * wave) * easeIn;
        layer.scale.setScalar(1.08 + depth * 0.045);
      });
    } else {
      orbit?.animate(seconds, x, y);
    }

    renderer.render(scene, camera);
    if (firstFrame) {
      firstFrame = false;
      onFirstFrame();
    }
  });

  return () => {
    observer.disconnect();
    renderer.setAnimationLoop(null);
    orbit?.dispose();
    layers.forEach((layer) => layer.material.dispose());
    texture?.dispose();
    surfaceMaterial.dispose();
    plateGeometry.dispose();
    plateMaterial.dispose();
    edgeGeometry.dispose();
    edgeMaterial.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
