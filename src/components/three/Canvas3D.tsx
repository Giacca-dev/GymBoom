"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MathUtils, PMREMGenerator, type Group } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import { Dumbbell, Kettlebell, OrbitingPlates, Sparks } from "./models";
import { SKY } from "./textures";

export type SceneModel = "dumbbell" | "kettlebell";

export type Canvas3DProps = {
  model: SceneModel;
  /** La scena è (quasi) nel viewport: fuori schermo il render loop si ferma. */
  active: boolean;
  /** prefers-reduced-motion: un solo frame, in posa, senza inseguire il puntatore. */
  still: boolean;
  /** Primo frame pronto: il contenitore può comparire in dissolvenza. */
  onReady: () => void;
};

type Pointer = { x: number; y: number };

/** Ingresso: l'attrezzo arriva ruotando e crescendo (s). */
const INTRO_SECONDS = 1.6;

/**
 * Riflessi da "studio" generati in locale (RoomEnvironment + PMREM): metallo e
 * vernice lucida senza scaricare mappe HDR da CDN esterni.
 */
function StudioEnvironment() {
  const get = useThree((state) => state.get);

  useEffect(() => {
    // La scena di three.js è un oggetto mutabile per natura: la si legge qui, non dal render.
    const { gl, scene } = get();
    const pmrem = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const texture = pmrem.fromScene(room, 0.04).texture;
    scene.environment = texture;
    scene.environmentIntensity = 0.9;
    return () => {
      scene.environment = null;
      texture.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [get]);

  return null;
}

type RigProps = {
  children: ReactNode;
  pointer: RefObject<Pointer>;
  still: boolean;
  /** Posa di riposo [x, y, z] in radianti. */
  pose: [number, number, number];
  /** Velocità di rotazione attorno a Y (rad/s); con `sway` è la velocità dell'oscillazione. */
  spin: number;
  /**
   * Ampiezza (rad) di un'oscillazione attorno alla posa invece del giro completo:
   * l'attrezzo resta di tre quarti e non si presenta mai di taglio.
   */
  sway?: number;
  /** Larghezza in unità della scena da far stare nel canvas. */
  fit: number;
  /** Scala massima quando il canvas è largo (default 1). */
  maxScale?: number;
  /** Spostamento orizzontale nel canvas, in frazione della sua larghezza. */
  shiftX?: number;
};

/**
 * Muove l'attrezzo: ingresso, galleggiamento, rotazione continua, inclinazione
 * verso il puntatore e mezzo giro distribuito sullo scroll della sezione.
 * Tutto smorzato (damp), così nessun cambio di input produce scatti.
 */
function Rig({ children, pointer, still, pose, spin, sway, fit, maxScale = 1, shiftX = 0 }: RigProps) {
  const group = useRef<Group>(null);
  const spun = useRef(0);
  const age = useRef(0);

  useFrame((state, rawDelta) => {
    const g = group.current;
    if (!g) return;
    const delta = Math.min(rawDelta, 0.05);
    const { width } = state.viewport;
    const scale = Math.min(maxScale, width / fit);
    g.position.x = shiftX * width;

    if (still) {
      g.rotation.set(pose[0], pose[1], pose[2]);
      g.scale.setScalar(scale);
      return;
    }

    age.current += delta;
    spun.current += delta * spin;
    const intro = MathUtils.clamp(age.current / INTRO_SECONDS, 0, 1);
    const eased = 1 - Math.pow(1 - intro, 3);

    // Progresso della sezione nel viewport: -0.5 entra dal basso, +0.5 esce in alto.
    const rect = state.gl.domElement.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const scroll = MathUtils.clamp((vh - rect.top) / (vh + rect.height), 0, 1) - 0.5;

    const p = pointer.current;
    const targetX = pose[0] + p.y * 0.35 + scroll * 0.5;
    const swaying = sway !== undefined;
    const turn = swaying ? Math.sin(spun.current) * sway : spun.current;
    const scrollTurn = scroll * Math.PI * (swaying ? 0.5 : 1);
    const introTurn = (1 - eased) * -2.4;
    const targetY = pose[1] + turn + p.x * 0.45 + scrollTurn + introTurn;
    const targetZ = pose[2] - p.x * 0.12;

    g.rotation.x = MathUtils.damp(g.rotation.x, targetX, 4, delta);
    g.rotation.y = MathUtils.damp(g.rotation.y, targetY, 4, delta);
    g.rotation.z = MathUtils.damp(g.rotation.z, targetZ, 4, delta);
    g.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.09 - scroll * 0.6;
    g.scale.setScalar(scale * (0.6 + 0.4 * eased));
  });

  return <group ref={group}>{children}</group>;
}

/** Puntatore normalizzato in [-1, 1] su tutta la finestra (il canvas non riceve eventi). */
function usePointer(still: boolean) {
  const pointer = useRef<Pointer>({ x: 0, y: 0 });

  useEffect(() => {
    if (still) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [still]);

  return pointer;
}

/** Canvas WebGL con l'attrezzo scelto. Caricato solo nel browser (vedi Scene3D). */
export default function Canvas3D({ model, active, still, onReady }: Canvas3DProps) {
  const pointer = usePointer(still);

  return (
    <Canvas
      frameloop={active && !still ? "always" : "demand"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={onReady}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.3} />
      {/* Luce principale calda-neutra dall'alto a destra, come un faretto da studio */}
      <directionalLight position={[4, 6, 6]} intensity={2.6} color="#fff6ee" />
      {/* Controluce azzurra da sinistra in basso: disegna i bordi */}
      <pointLight position={[-4, -2, 3]} intensity={45} color={SKY.base} distance={16} />
      {/* Luce di taglio da dietro per staccare gli oggetti dallo sfondo scuro */}
      <pointLight position={[3, 3, -4]} intensity={26} color={SKY.light} distance={14} />
      <StudioEnvironment />

      {model === "dumbbell" ? (
        <Rig
          pointer={pointer}
          still={still}
          pose={[0.3, -0.7, -0.4]}
          spin={0.45}
          sway={0.3}
          fit={3.2}
          maxScale={1.22}
        >
          <Dumbbell />
          <Sparks still={still} />
        </Rig>
      ) : (
        <Rig
          pointer={pointer}
          still={still}
          pose={[0.16, 0.3, 0.06]}
          spin={0.35}
          sway={0.4}
          fit={5}
          maxScale={1.25}
          shiftX={0.06}
        >
          <Kettlebell />
          <OrbitingPlates still={still} />
          <Sparks still={still} />
        </Rig>
      )}
    </Canvas>
  );
}
