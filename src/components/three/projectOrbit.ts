import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  DynamicDrawUsage,
  Float32BufferAttribute,
  Group,
  Line,
  LineBasicMaterial,
  Mesh,
  MeshBasicMaterial,
  SphereGeometry,
} from "three";

const segments = 42;
const sweep = 1.9;

export function createProjectOrbit(artwork: Group) {
  const beadGeometry = new SphereGeometry(0.018, 12, 8);
  const paths = [0xff8a3d, 0xa99af5].map((color) => {
    const positions = new Float32BufferAttribute(new Float32Array((segments + 1) * 3), 3);
    positions.setUsage(DynamicDrawUsage);
    const trailGeometry = new BufferGeometry();
    trailGeometry.setAttribute("position", positions);

    const tint = new Color(color);
    const colors = Array.from({ length: segments + 1 }, (_, i) =>
      tint.clone().multiplyScalar((i / segments) ** 1.7).toArray()
    ).flat();
    trailGeometry.setAttribute("color", new Float32BufferAttribute(colors, 3));

    const trail = new Line(trailGeometry, new LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: AdditiveBlending,
      depthWrite: false,
    }));
    trail.frustumCulled = false;

    const bead = new Mesh(beadGeometry, new MeshBasicMaterial({ color }));
    artwork.add(trail, bead);
    return { trail, bead, positions };
  });

  function animate(seconds: number, pointerX: number, pointerY: number) {
    const arrival = Math.min(seconds * 3.5, 1);

    paths.forEach(({ trail, bead, positions }, index) => {
      const head = seconds * 1.85 + index * Math.PI;
      const tilt = index ? -0.6 : 0.6;
      for (let i = 0; i <= segments; i++) {
        const angle = head - (1 - i / segments) * sweep;
        const vertical = Math.sin(angle) * 0.27;
        const x = Math.cos(angle) * 0.43 + pointerX * 0.04;
        const y = vertical * Math.cos(tilt) + pointerY * 0.075;
        const z = 0.08 + vertical * Math.sin(tilt);
        positions.setXYZ(i, x, y, z);
        if (i === segments) bead.position.set(x, y, z);
      }

      positions.needsUpdate = true;
      trail.material.opacity = 0.85 * arrival;
      bead.scale.set(arrival * 0.48, arrival, arrival);
    });
  }

  return {
    animate,
    dispose() {
      for (const { trail, bead } of paths) {
        trail.geometry.dispose();
        trail.material.dispose();
        bead.material.dispose();
      }
      beadGeometry.dispose();
    },
  };
}
