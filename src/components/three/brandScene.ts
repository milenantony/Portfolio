import {
  Mesh, MeshBasicMaterial, OrthographicCamera, Scene, SphereGeometry, TorusGeometry, WebGLRenderer,
} from "three";

export function startBrandScene(canvas: HTMLCanvasElement, onFrame: () => void, onFinish: () => void) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  const scene = new Scene();
  const camera = new OrthographicCamera(-1.35, 1.35, 1.35, -1.35, 0.1, 10);
  camera.position.z = 4;

  const ring = new Mesh(
    new TorusGeometry(1.04, 0.025, 8, 48),
    new MeshBasicMaterial({ color: 0xff8a3d }),
  );
  const dotGeometry = new SphereGeometry(0.105, 12, 8);
  const dots = [0xff8a3d, 0xa99af5].map((color) => {
    const dot = new Mesh(dotGeometry, new MeshBasicMaterial({ color }));
    ring.add(dot);
    return dot;
  });
  scene.add(ring);

  let frame = 0;
  const startedAt = performance.now();
  let first = true;
  function draw(now: number) {
    const progress = Math.min((now - startedAt) / 1500, 1);
    const angle = progress * Math.PI * 2;
    ring.rotation.set(Math.sin(angle) * 0.42, Math.cos(angle) * 0.4, 0);
    dots.forEach((dot, index) => {
      const opposite = angle + index * Math.PI;
      dot.position.set(Math.cos(opposite) * 1.04, Math.sin(opposite) * 1.04, 0.08);
    });
    renderer.render(scene, camera);
    if (first) {
      first = false;
      onFrame();
    }
    if (progress < 1) frame = requestAnimationFrame(draw);
    else onFinish();
  }
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    ring.geometry.dispose();
    ring.material.dispose();
    dotGeometry.dispose();
    dots.forEach((dot) => dot.material.dispose());
    renderer.dispose();
  };
}
