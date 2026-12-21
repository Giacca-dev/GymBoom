"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import {
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  CylinderGeometry,
  ExtrudeGeometry,
  LatheGeometry,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Shape,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  type Group,
} from "three";

import { SKY, endCapTexture, grainTexture, kettlebellTexture, knurlTexture } from "./textures";

/*
 * Attrezzi 3D di GymBoom, modellati da zero (nessun modello esterno):
 * manubrio esagonale in gomma, kettlebell da gara, dischi bumper. I colori
 * azzurri seguono i codici reali: kettlebell da 12 kg e disco da 20 kg.
 */

type Disposable = { dispose: () => void };

/** Crea geometrie, materiali e texture una volta sola e li libera allo smontaggio. */
function useAssets<T extends Record<string, Disposable>>(factory: () => T): T {
  const [assets] = useState(factory);
  useEffect(
    () => () => {
      for (const asset of Object.values(assets)) asset.dispose();
    },
    [assets],
  );
  return assets;
}

/** Pseudo-casuale deterministico: stessa scena a ogni render, niente Math.random. */
function rand(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Profilo di un tornio campionato a passo costante in altezza (UV v uniforme). */
function latheProfile(from: number, to: number, steps: number, radius: (y: number) => number) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const y = from + ((to - from) * i) / steps;
    return new Vector2(radius(y), y);
  });
}

const smooth = (edge0: number, edge1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

/* -------------------------------------------------------------------------- */
/* Manubrio esagonale                                                         */
/* -------------------------------------------------------------------------- */

const HEAD_RADIUS = 0.6;
const HEAD_DEPTH = 0.42;
const HEAD_BEVEL = 0.05;
const HEAD_X = 0.98;
const HANDLE_HALF = 0.76;
/** Faccia esterna della testa (asse X). */
const HEAD_FACE = HEAD_X + HEAD_DEPTH / 2 + HEAD_BEVEL;

/** Esagono con spigoli arrotondati (lato piatto in basso, come un manubrio appoggiato). */
function roundedHexagon(radius: number, corner: number) {
  const shape = new Shape();
  const vertices = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3;
    return new Vector2(Math.cos(a) * radius, Math.sin(a) * radius);
  });
  vertices.forEach((vertex, i) => {
    const prev = vertices[(i + 5) % 6] as Vector2;
    const next = vertices[(i + 1) % 6] as Vector2;
    const toPrev = prev.clone().sub(vertex).normalize().multiplyScalar(corner);
    const toNext = next.clone().sub(vertex).normalize().multiplyScalar(corner);
    const start = vertex.clone().add(toPrev);
    const end = vertex.clone().add(toNext);
    if (i === 0) shape.moveTo(start.x, start.y);
    else shape.lineTo(start.x, start.y);
    shape.quadraticCurveTo(vertex.x, vertex.y, end.x, end.y);
  });
  shape.closePath();
  return shape;
}

/** Raggio dell'impugnatura lungo l'asse: presa leggermente sagomata, colletto svasato verso le teste. */
function handleRadius(y: number) {
  const d = Math.abs(y);
  const grip = 0.118 + 0.006 * Math.cos((y / 0.5) * Math.PI * 0.5);
  const shoulder = smooth(0.5, 0.6, d) * 0.012;
  const flare = smooth(0.6, 0.72, d) * 0.08;
  return grip + shoulder + flare;
}

/** Manubrio esagonale: impugnatura cromata zigrinata, teste in gomma smussate, tappi d'acciaio con il peso. */
export function Dumbbell() {
  const a = useAssets(() => {
    const knurl = knurlTexture(0.6);
    knurl.repeat.set(8, 1);
    const grain = grainTexture(256, 0.55);
    grain.repeat.set(2, 2);
    const cap = endCapTexture("20");
    return {
      knurl,
      grain,
      cap,
      handle: new LatheGeometry(
        latheProfile(-HANDLE_HALF, HANDLE_HALF, 160, handleRadius),
        48,
      ).rotateZ(Math.PI / 2),
      head: new ExtrudeGeometry(roundedHexagon(HEAD_RADIUS, 0.1), {
        depth: HEAD_DEPTH,
        bevelEnabled: true,
        bevelThickness: HEAD_BEVEL,
        bevelSize: HEAD_BEVEL,
        bevelSegments: 6,
        curveSegments: 8,
      })
        .translate(0, 0, -HEAD_DEPTH / 2)
        .rotateY(Math.PI / 2),
      capDisc: new CircleGeometry(0.33, 64),
      bezel: new TorusGeometry(0.335, 0.02, 16, 64),
      collar: new TorusGeometry(0.2, 0.025, 16, 48).rotateY(Math.PI / 2),
      steel: new MeshStandardMaterial({
        color: "#d8dbe0",
        metalness: 1,
        roughness: 0.32,
        bumpMap: knurl,
        bumpScale: 2.2,
      }),
      chrome: new MeshStandardMaterial({ color: "#e6e8ec", metalness: 1, roughness: 0.14 }),
      rubber: new MeshPhysicalMaterial({
        color: "#18191d",
        roughness: 0.78,
        metalness: 0,
        bumpMap: grain,
        bumpScale: 0.5,
        sheen: 0.4,
        sheenRoughness: 0.6,
        sheenColor: new Color("#3a3d44"),
      }),
      capMaterial: new MeshStandardMaterial({ map: cap, metalness: 0.85, roughness: 0.3 }),
    };
  });

  return (
    <group>
      <mesh geometry={a.handle} material={a.steel} />
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh geometry={a.head} material={a.rubber} position-x={side * HEAD_X} />
          {/* Anello d'acciaio dove il collo entra nella gomma */}
          <mesh geometry={a.collar} material={a.chrome} position-x={side * (HEAD_X - HEAD_DEPTH / 2 - HEAD_BEVEL)} />
          {/* Tappo esterno: disco con il peso + cornice cromata */}
          <group position-x={side * (HEAD_FACE + 0.004)} rotation-y={(side * Math.PI) / 2}>
            <mesh geometry={a.capDisc} material={a.capMaterial} />
            <mesh geometry={a.bezel} material={a.chrome} />
          </group>
        </group>
      ))}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Kettlebell da gara                                                         */
/* -------------------------------------------------------------------------- */

const BELL_R = 0.85;
const BELL_FROM = -52;
const BELL_TO = 66;
const BELL_STEP = 2;

/** Profilo del corpo: base piatta con incavo, sfera, spalla appena tagliata in alto. */
function bellProfile() {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const bottom = BELL_R * Math.sin(rad(BELL_FROM));
  const points = [
    new Vector2(0, bottom + 0.025),
    new Vector2(0.34, bottom + 0.025),
    new Vector2(0.37, bottom),
  ];
  const equator = points.length + (0 - BELL_FROM) / BELL_STEP;
  for (let deg = BELL_FROM; deg <= BELL_TO; deg += BELL_STEP) {
    points.push(new Vector2(BELL_R * Math.cos(rad(deg)), BELL_R * Math.sin(rad(deg))));
  }
  points.push(new Vector2(0, BELL_R * Math.sin(rad(BELL_TO)) + 0.01));
  return { points, labelV: equator / (points.length - 1), bottom };
}

/** Maniglia: montanti dritti, spigoli arrotondati, traversa piana (forma "da gara"). */
function handleCurve() {
  return new CatmullRomCurve3(
    [
      [-0.47, 0.5],
      [-0.5, 0.82],
      [-0.5, 1.04],
      [-0.44, 1.2],
      [-0.27, 1.29],
      [0, 1.31],
      [0.27, 1.29],
      [0.44, 1.2],
      [0.5, 1.04],
      [0.5, 0.82],
      [0.47, 0.5],
    ].map(([x, y]) => new Vector3(x, y, 0)),
    false,
    "centripetal",
  );
}

/** Kettlebell da gara da 12 kg (azzurro per codice colore) con maniglia d'acciaio. */
export function Kettlebell() {
  const a = useAssets(() => {
    const profile = bellProfile();
    const paint = kettlebellTexture(profile.labelV);
    const grain = grainTexture(256, 0.4);
    grain.repeat.set(10, 5);
    const steelGrain = grainTexture(128, 0.3);
    steelGrain.repeat.set(12, 1);
    return {
      paint,
      grain,
      steelGrain,
      body: new LatheGeometry(profile.points, 96),
      handle: new TubeGeometry(handleCurve(), 120, 0.088, 24, false),
      base: new CylinderGeometry(0.36, 0.36, 0.012, 48).translate(0, profile.bottom + 0.02, 0),
      bodyMaterial: new MeshPhysicalMaterial({
        map: paint,
        roughness: 0.5,
        metalness: 0.05,
        bumpMap: grain,
        bumpScale: 0.25,
        clearcoat: 0.35,
        clearcoatRoughness: 0.4,
      }),
      steel: new MeshStandardMaterial({
        color: "#b4b8bf",
        metalness: 1,
        roughness: 0.34,
        bumpMap: steelGrain,
        bumpScale: 0.3,
      }),
      dark: new MeshStandardMaterial({ color: "#2a2d33", metalness: 0.8, roughness: 0.5 }),
    };
  });

  return (
    <group position-y={-0.36}>
      <mesh geometry={a.body} material={a.bodyMaterial} />
      <mesh geometry={a.base} material={a.dark} />
      <mesh geometry={a.handle} material={a.steel} />
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Dischi bumper in orbita                                                    */
/* -------------------------------------------------------------------------- */

/** Sezione del disco in gomma: facce con leggero incavo e labbro al bordo. */
function bumperProfile() {
  return [
    new Vector2(0.155, -0.05),
    new Vector2(0.38, -0.05),
    new Vector2(0.41, -0.062),
    new Vector2(0.44, -0.062),
    new Vector2(0.455, -0.05),
    new Vector2(0.455, 0.05),
    new Vector2(0.44, 0.062),
    new Vector2(0.41, 0.062),
    new Vector2(0.38, 0.05),
    new Vector2(0.155, 0.05),
    new Vector2(0.155, -0.05),
  ];
}

/** Inserto d'acciaio con foro centrale. */
function insertProfile() {
  return [
    new Vector2(0.07, -0.062),
    new Vector2(0.16, -0.062),
    new Vector2(0.165, -0.055),
    new Vector2(0.165, 0.055),
    new Vector2(0.16, 0.062),
    new Vector2(0.07, 0.062),
    new Vector2(0.07, -0.062),
  ];
}

const PLATES = [0, 1, 2].map((i) => ({
  offset: (i / 3) * Math.PI * 2,
  scale: 0.75 + rand(i + 1) * 0.35,
  spin: 0.6 + rand(i + 7) * 0.8,
  sky: i !== 1,
}));

type AnimatedProps = {
  /** Con movimento ridotto la scena resta in posa. */
  still: boolean;
};

/** Tre dischi bumper (due azzurri da 20 kg, uno nero) che orbitano su un anello inclinato. */
export function OrbitingPlates({ still }: AnimatedProps) {
  const a = useAssets(() => {
    const grain = grainTexture(256, 0.5);
    grain.repeat.set(4, 2);
    const rubber = (color: string) =>
      new MeshPhysicalMaterial({
        color,
        roughness: 0.75,
        bumpMap: grain,
        bumpScale: 0.4,
        sheen: 0.3,
        sheenRoughness: 0.7,
        sheenColor: new Color("#9fdcff"),
      });
    return {
      grain,
      bumper: new LatheGeometry(bumperProfile(), 72),
      insert: new LatheGeometry(insertProfile(), 48),
      sky: rubber(SKY.rubber),
      black: rubber("#17181c"),
      chrome: new MeshStandardMaterial({ color: "#e2e4e8", metalness: 1, roughness: 0.18 }),
    };
  });
  const ring = useRef<Group>(null);
  const angle = useRef(0);

  useFrame((_, delta) => {
    const group = ring.current;
    if (!group) return;
    if (!still) angle.current += Math.min(delta, 0.05) * 0.35;
    group.children.forEach((child, i) => {
      const plate = PLATES[i];
      if (!plate) return;
      const t = angle.current + plate.offset;
      child.position.set(Math.cos(t) * 2, Math.sin(t * 2) * 0.12, Math.sin(t) * 2);
      child.rotation.set(angle.current * plate.spin + i, t, 0.6);
    });
  });

  return (
    <group ref={ring} position-y={-0.15} rotation={[0.3, 0, -0.2]}>
      {PLATES.map((plate, i) => (
        <group key={i} scale={plate.scale}>
          <mesh geometry={a.bumper} material={plate.sky ? a.sky : a.black} />
          <mesh geometry={a.insert} material={a.chrome} />
        </group>
      ))}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Scintille "/"                                                              */
/* -------------------------------------------------------------------------- */

const SPARK_COUNT = 14;
const SPARK_HEIGHT = 4.4;

const SPARKS = Array.from({ length: SPARK_COUNT }, (_, i) => {
  const angle = rand(i * 3 + 1) * Math.PI * 2;
  const radius = 1.5 + rand(i * 3 + 2) * 1.2;
  return {
    x: Math.cos(angle) * radius,
    z: Math.sin(angle) * radius * 0.6 - 0.4,
    y: (rand(i * 3 + 3) - 0.5) * SPARK_HEIGHT,
    speed: 0.15 + rand(i + 40) * 0.25,
    scale: 0.5 + rand(i + 80) * 0.55,
  };
});

/** Piccoli tratti azzurri inclinati come la scintilla del logo, che salgono lenti attorno all'attrezzo. */
export function Sparks({ still }: AnimatedProps) {
  const a = useAssets(() => ({
    geometry: new CylinderGeometry(0.016, 0.016, 0.26, 8),
    material: new MeshStandardMaterial({
      color: SKY.light,
      emissive: SKY.light,
      emissiveIntensity: 1.6,
      toneMapped: false,
    }),
  }));
  const group = useRef<Group>(null);
  const lift = useRef(0);

  useFrame((_, delta) => {
    const root = group.current;
    if (!root) return;
    if (!still) lift.current += Math.min(delta, 0.05);
    root.children.forEach((child, i) => {
      const spark = SPARKS[i];
      if (!spark) return;
      const half = SPARK_HEIGHT / 2;
      const travelled = spark.y + half + lift.current * spark.speed;
      const y = (travelled % SPARK_HEIGHT) - half;
      child.position.set(spark.x, y, spark.z);
      // Dissolvenza ai bordi del percorso, così il ritorno in basso non si nota.
      const edge = Math.min(1, (half - Math.abs(y)) / 0.6);
      child.scale.setScalar(spark.scale * Math.max(edge, 0.001));
    });
  });

  return (
    <group ref={group}>
      {SPARKS.map((spark, i) => (
        <mesh
          key={i}
          geometry={a.geometry}
          material={a.material}
          rotation-z={-0.45}
          position={[spark.x, spark.y, spark.z]}
        />
      ))}
    </group>
  );
}
