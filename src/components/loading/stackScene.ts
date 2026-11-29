import {
  AmbientLight,
  BoxGeometry,
  DirectionalLight,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshLambertMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";

const AMBER = 0xff8a3d;
const IRIS = 0xa99af5;

export function startStackScene(canvas: HTMLCanvasElement, onFirstFrame: () => void) {
  let renderer: WebGLRenderer;
  try {
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) return;
    renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  } catch {
    return;
  }

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 20);
  camera.position.set(0, 2.15, 5.4);
  camera.lookAt(0, 0, 0);

  const key = new DirectionalLight(0xffe0c4, 2.2);
  key.position.set(2, 4, 5);
  scene.add(new AmbientLight(0xb8d7ff, 1.1), key);

  const moduleStack = new Group();
  scene.add(moduleStack);
  const trayGeometry = new BoxGeometry(1.55, 0.17, 1.55);
  const outlineGeometry = new EdgesGeometry(trayGeometry);
  const chipGeometry = new BoxGeometry(0.6, 0.11, 0.6);
  const layers = [AMBER, IRIS, AMBER].map((color, index) => {
    const layer = new Group();
    const tray = new Mesh(trayGeometry, new MeshLambertMaterial({ color: 0x26364b + index * 0x050607 }));
    const outline = new LineSegments(outlineGeometry, new LineBasicMaterial({ color }));
    const chip = new Mesh(chipGeometry, new MeshLambertMaterial({ color, emissive: color, emissiveIntensity: 0.17 }));
    chip.position.y = 0.14;
    layer.add(tray, outline, chip);
    moduleStack.add(layer);
    return { layer, tray, outline, chip };
  });

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  const startedAt = performance.now();
  let firstFrame = true;
  renderer.setAnimationLoop((now) => {
    const seconds = Math.max(0, (now - startedAt) / 1000);
    const pulse = (1 - Math.cos(seconds * Math.PI * 2 / 1.8)) / 2;
    moduleStack.rotation.y = 0.48 + seconds * 0.66;
    moduleStack.position.y = Math.sin(seconds * 2.2) * 0.08;

    layers.forEach(({ layer }, index) => {
      const depth = index - 1;
      layer.position.y = depth * (0.3 + pulse * 0.38);
      layer.rotation.y = depth * pulse * 0.22;
    });

    renderer.render(scene, camera);
    if (firstFrame) {
      firstFrame = false;
      onFirstFrame();
    }
  });

  return () => {
    observer.disconnect();
    renderer.setAnimationLoop(null);
    for (const { tray, outline, chip } of layers) {
      tray.material.dispose();
      outline.material.dispose();
      chip.material.dispose();
    }
    trayGeometry.dispose();
    outlineGeometry.dispose();
    chipGeometry.dispose();
    renderer.dispose();
  };
}
