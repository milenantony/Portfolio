import {
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";

export type SectionMotif = "home" | "projects" | "about" | "skills" | "experience" | "certifications" | "contact";

type Point = [number, number, number];
type Segment = [Point, Point];

const amber = 0xff8a3d;
const iris = 0xa99af5;

function path(points: Point[], closed = false): Segment[] {
  const segments = points.slice(1).map((point, i): Segment => [points[i], point]);
  if (closed) segments.push([points[points.length - 1], points[0]]);
  return segments;
}

function ring(radius: number, centerX = 0, tilt = 0, centerY = 0): Segment[] {
  return path(Array.from({ length: 36 }, (_, i): Point => {
    const angle = i * Math.PI / 18;
    const y = Math.sin(angle) * radius;
    return [centerX + Math.cos(angle) * radius, centerY + y * Math.cos(tilt), y * Math.sin(tilt)];
  }), true);
}

function panel(z: number): Segment[] {
  const shift = z * 0.54;
  return path([
    [-0.86 + shift, -0.53 + shift, z], [0.86 + shift, -0.53 + shift, z],
    [0.86 + shift, 0.53 + shift, z], [-0.86 + shift, 0.53 + shift, z],
  ], true);
}

function facetedGeometry(): Segment[] {
  const belt: Point[] = [[-0.82, 0, 0], [0, 0, 0.65], [0.82, 0, 0], [0, 0, -0.65]];
  return [
    ...path(belt, true),
    ...belt.flatMap((point): Segment[] => [[[0, 1, 0], point], [[0, -1, 0], point]]),
  ];
}

const milestones: Point[] = [
  [-1.05, -0.59, 0.18], [-0.53, -0.36, -0.15], [0, 0.17, 0],
  [0.53, 0.12, 0.2], [1.05, 0.67, -0.12],
];

const motifs: Record<SectionMotif, { lines: Segment[]; points: Point[] }> = {
  home: {
    lines: [...facetedGeometry(), ...ring(1.14, 0, 0.9), ...ring(1.14, 0, -0.65)],
    points: [[0, 1, 0], [0.82, 0, 0], [0, -1, 0], [-1.14, 0, 0], [1.14, 0, 0]],
  },
  projects: {
    lines: [-0.44, 0, 0.44].flatMap(panel),
    points: [[-0.86, -0.53, 0], [0.86, 0.53, 0], [1.1, 0.77, 0.44]],
  },
  about: {
    lines: [...ring(0.68, -0.4, 0.68), ...ring(0.68, 0.4, -0.68)],
    points: [[-1.08, 0, 0], [1.08, 0, 0], [0, 0.33, 0.36], [0, -0.33, -0.36]],
  },
  skills: {
    lines: [-0.75, 0, 0.75].flatMap((offset): Segment[] => [
      [[-0.75, offset, 0], [0.75, offset, 0]],
      [[offset, -0.75, 0], [offset, 0.75, 0]],
      [[offset, -0.75, 0], [offset, 0.75, -0.45]],
    ]),
    points: [-0.75, 0, 0.75].flatMap((x) => [-0.75, 0, 0.75].map((y): Point => [x, y, 0])),
  },
  experience: {
    lines: [...path(milestones), ...milestones.map((point): Segment => [point, [point[0], -0.72, point[2]]]), ...ring(1.23, 0, 0.7)],
    points: milestones,
  },
  certifications: {
    lines: [...facetedGeometry(), ...ring(1.08, 0, 0.55), ...ring(1.23, 0, 0.7)],
    points: [[0, 1, 0], [0.82, 0, 0], [0, -1, 0], [-0.82, 0, 0]],
  },
  contact: {
    lines: [0.4, 0.73, 1.06].flatMap((radius) => ring(radius, 0, 0.6)),
    points: [[0, 0, 0], [1.06, 0, 0], [-1.06, 0, 0]],
  },
};

function positionGeometry(points: Point[]) {
  return new BufferGeometry().setAttribute("position", new Float32BufferAttribute(points.flat(), 3));
}

export function startSectionScene(
  canvas: HTMLCanvasElement,
  readMotif: () => SectionMotif | null,
  timelineMotif?: "experience" | "certifications",
) {
  let renderer: WebGLRenderer;
  try {
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) return;
    renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  } catch {
    return;
  }

  const scene = new Scene();
  const camera = new PerspectiveCamera(40, 1, 0.1, 20);
  camera.position.z = timelineMotif ? 4.6 : 4.2;
  const group = new Group();
  scene.add(group);

  const lineMaterial = new LineBasicMaterial({ color: amber, transparent: true, opacity: 0 });
  const pointMaterial = new PointsMaterial({ color: iris, size: 0.043, transparent: true, opacity: 0 });
  const geometry = Object.fromEntries(Object.entries(motifs).map(([id, motif]) => [
    id, { lines: positionGeometry(motif.lines.flat()), points: positionGeometry(motif.points) },
  ])) as Record<SectionMotif, { lines: BufferGeometry; points: BufferGeometry }>;
  let shown: SectionMotif = timelineMotif ?? "home";
  const lines = new LineSegments(geometry[shown].lines, lineMaterial);
  const points = new Points(geometry[shown].points, pointMaterial);
  group.add(lines, points);

  // Whirl's Double Ringed spinner uses two markers on opposite sides of a ring.
  const markerGeometry = positionGeometry([[0, 0, 0]]);
  const markers = timelineMotif ? [amber, iris].map((color) =>
    new Points(markerGeometry, new PointsMaterial({ color, size: 0.11, transparent: true }))
  ) : [];
  for (const marker of markers) group.add(marker);
  const ringTilt = new Vector3(1, 0, 0);

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  let opacity = 0;
  let lastFrame = 0;
  const startedAt = performance.now();
  renderer.setAnimationLoop((now) => {
    if (now - lastFrame < 32) return;
    lastFrame = now;

    const target = readMotif();
    if (!target && opacity < 0.03 && canvas.dataset.visible === "false") return;

    const seconds = (now - startedAt) / 1000;
    opacity += ((target === shown ? 1 : 0) - opacity) * 0.18;
    if (target && target !== shown && opacity < 0.045) {
      shown = target;
      lines.geometry = geometry[shown].lines;
      points.geometry = geometry[shown].points;
    }

    lineMaterial.opacity = opacity * 0.68;
    pointMaterial.opacity = opacity * 0.82;
    group.rotation.set(
      -0.13 + Math.sin(seconds * 0.85) * 0.14,
      Math.sin(seconds * 0.52) * 0.62,
      Math.sin(seconds * 0.33) * 0.12,
    );
    group.position.y = Math.sin(seconds * 0.72) * 0.11;
    markers.forEach((marker, index) => {
      const angle = seconds * 1.8 + index * Math.PI;
      marker.position.set(1.23 * Math.cos(angle), 1.23 * Math.sin(angle), 0).applyAxisAngle(ringTilt, 0.7);
      marker.material.opacity = opacity;
    });
    renderer.render(scene, camera);
    if (canvas.dataset.scene !== shown) canvas.dataset.scene = shown;
    const visible = String(opacity > 0.03);
    if (canvas.dataset.visible !== visible) canvas.dataset.visible = visible;
  });

  return () => {
    observer.disconnect();
    renderer.setAnimationLoop(null);
    for (const shape of Object.values(geometry)) {
      shape.lines.dispose();
      shape.points.dispose();
    }
    lineMaterial.dispose();
    pointMaterial.dispose();
    markerGeometry.dispose();
    markers.forEach((marker) => marker.material.dispose());
    renderer.dispose();
    delete canvas.dataset.scene;
    delete canvas.dataset.visible;
  };
}
