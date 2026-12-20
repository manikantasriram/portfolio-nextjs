import { createRoot, extend } from "@react-three/fiber";
import { animate, type JSAnimation } from "animejs/animation";
import { Group, Mesh, MeshBasicMaterial, SphereGeometry, TorusGeometry, WebGLRenderer } from "three";

extend({ Group, Mesh, MeshBasicMaterial, SphereGeometry, TorusGeometry });

/** A single demand-rendered canvas. No WebGL contexts or render loop on the default page. */
export async function createOrbit(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const root = createRoot(canvas);
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const frame = canvas.parentElement!;
  const size = () => {
    const { width, height } = frame.getBoundingClientRect();
    return { width, height, left: 0, top: 0 };
  };
  await root.configure({
    gl: renderer, size: size(), dpr: Math.min(devicePixelRatio, 1.5),
    frameloop: "demand", camera: { position: [0, 0, 6], fov: 45 },
  });
  const system = new Group();
  const store = root.render(
    <primitive object={system}>
      <mesh>
        <sphereGeometry args={[0.19, 24, 16]} />
        <meshBasicMaterial color="#0891b2" />
      </mesh>
      {["#0891b2", "#6366f1", "#8b5cf6"].map((color, i) => (
        <group key={color} rotation={[0, 0, i * Math.PI / 3]}>
          <group rotation={[1.18, 0, 0]}>
            <mesh>
              <torusGeometry args={[1.93, 0.022, 8, 100]} />
              <meshBasicMaterial color={color} />
            </mesh>
            <mesh position={[i === 1 ? -1.93 : 1.93, 0, 0]}>
              <sphereGeometry args={[0.09, 16, 12]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        </group>
      ))}
    </primitive>,
  );
  const resize = new ResizeObserver(() => {
    const { width, height } = size();
    store.getState().setSize(width, height);
  });
  resize.observe(frame);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let tween: JSAnimation | undefined;
  let angle = 0;
  const turn = () => {
    tween?.cancel();
    angle += Math.PI / 3;
    if (reduced.matches) {
      system.rotation.z = angle;
      store.getState().invalidate();
      return;
    }
    tween = animate(system.rotation, {
      z: angle, x: [0, 0.6, 0], duration: 750, ease: "outCubic",
      onUpdate: () => store.getState().invalidate(),
    });
  };
  if (!reduced.matches) turn();
  return {
    turn,
    dispose() {
      tween?.cancel();
      resize.disconnect();
      root.unmount();
      renderer.dispose();
    },
  };
}
