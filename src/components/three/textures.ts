import { CanvasTexture, RepeatWrapping, SRGBColorSpace, type Texture } from "three";

/*
 * Texture generate in codice (canvas 2D), niente immagini esterne:
 * zigrinatura dell'impugnatura, grana della gomma e della vernice, tappi con il
 * peso inciso e la scritta sul kettlebell. Solo browser (usate da Canvas3D).
 */

/** Palette azzurra delle scene 3D. */
export const SKY = {
  /** Accento luminoso (scintille, luci, scritte). */
  light: "#7dd3fc",
  /** Azzurro principale. */
  base: "#38b6f5",
  /** Vernice: più scura perché tone mapping e riflessi la schiariscono. */
  paint: "#1e8fd6",
  /** Gomma colorata dei dischi. */
  rubber: "#1d86c9",
} as const;

/** Rumore pseudo-casuale deterministico in [0, 1). */
function hash(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function canvas(width: number, height: number) {
  const element = document.createElement("canvas");
  element.width = width;
  element.height = height;
  const context = element.getContext("2d");
  if (!context) throw new Error("Canvas 2D non disponibile");
  return { element, context };
}

function finish(texture: Texture, repeat?: [number, number], color = false) {
  if (repeat) {
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.repeat.set(repeat[0], repeat[1]);
  }
  if (color) texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/** Font display del sito (Bebas Neue via next/font), con ripieghi di sistema. */
function displayFont() {
  const family = getComputedStyle(document.body).getPropertyValue("--font-bebas").trim();
  return family ? `${family}, Impact, "Arial Narrow", sans-serif` : `Impact, "Arial Narrow", sans-serif`;
}

/** Grana fine in scala di grigi: bump e roughness per gomma e vernice a polvere. */
export function grainTexture(size = 256, contrast = 0.5) {
  const { element, context } = canvas(size, size);
  const image = context.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      // Due ottave di rumore: grana fine + macchie più morbide.
      const fine = hash(x, y);
      const soft = hash(Math.floor(x / 4), Math.floor(y / 4));
      const value = 128 + ((fine * 0.6 + soft * 0.4) - 0.5) * 255 * contrast;
      const i = (y * size + x) * 4;
      image.data[i] = image.data[i + 1] = image.data[i + 2] = value;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return finish(new CanvasTexture(element), [3, 3]);
}

/**
 * Zigrinatura a diamante dell'impugnatura, solo nella fascia centrale (la UV v
 * corre lungo il manubrio). `knurl` = frazione della lunghezza zigrinata.
 */
export function knurlTexture(knurl = 0.62) {
  const width = 64;
  const height = 1024;
  const period = 16;
  const { element, context } = canvas(width, height);
  const image = context.createImageData(width, height);
  const from = ((1 - knurl) / 2) * height;
  const to = height - from;
  for (let y = 0; y < height; y += 1) {
    const inside = y > from && y < to;
    for (let x = 0; x < width; x += 1) {
      let value = 150;
      if (inside) {
        // Piramidi a diamante: distanza dalle due famiglie di diagonali.
        const a = ((x + y) / period) % 1;
        const b = ((x - y + height) / period) % 1;
        const peak = 1 - 2 * Math.max(Math.abs(a - 0.5), Math.abs(b - 0.5));
        value = 40 + peak * 200;
      }
      const i = (y * width + x) * 4;
      image.data[i] = image.data[i + 1] = image.data[i + 2] = value;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  const texture = finish(new CanvasTexture(element));
  texture.wrapS = RepeatWrapping;
  texture.repeat.set(6, 1);
  return texture;
}

/** Tappo d'acciaio spazzolato a cerchi concentrici con il peso stampato in azzurro. */
export function endCapTexture(weight: string) {
  const size = 512;
  const c = size / 2;
  const { element, context } = canvas(size, size);

  context.fillStyle = "#b9bcc2";
  context.fillRect(0, 0, size, size);
  // Spazzolatura: tanti cerchi sottili di grigi diversi.
  for (let r = 2; r < c; r += 1.5) {
    const shade = 165 + Math.round((hash(r, 3) - 0.5) * 60);
    context.strokeStyle = `rgb(${shade} ${shade + 2} ${shade + 6})`;
    context.lineWidth = 1;
    context.beginPath();
    context.arc(c, c, r, 0, Math.PI * 2);
    context.stroke();
  }
  // Anello incassato vicino al bordo.
  context.strokeStyle = "rgb(70 74 82 / 0.75)";
  context.lineWidth = 6;
  context.beginPath();
  context.arc(c, c, c * 0.86, 0, Math.PI * 2);
  context.stroke();

  const font = displayFont();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = SKY.paint;
  context.font = `${size * 0.3}px ${font}`;
  context.fillText(weight, c, c - size * 0.02);
  context.fillStyle = "rgb(40 44 52 / 0.85)";
  context.font = `${size * 0.075}px ${font}`;
  context.fillText("KG · GYMBOOM", c, c + size * 0.2);

  return finish(new CanvasTexture(element), undefined, true);
}

/**
 * Vernice del kettlebell con il peso stampato in bianco sul davanti.
 * La UV u del tornio parte dal davanti (+z): la scritta va a u = 0 / 1, cioè
 * a cavallo del bordo, quindi la si disegna metà a sinistra e metà a destra.
 * `labelV` è la quota (0 in basso, 1 in alto) dove centrare il testo.
 */
export function kettlebellTexture(labelV: number) {
  const width = 2048;
  const height = 1024;
  const { element, context } = canvas(width, height);

  context.fillStyle = SKY.paint;
  context.fillRect(0, 0, width, height);

  const font = displayFont();
  const y = (1 - labelV) * height;
  const draw = (x: number) => {
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "rgb(255 255 255 / 0.92)";
    context.font = `${height * 0.3}px ${font}`;
    context.fillText("12", x, y - height * 0.02);
    context.font = `${height * 0.085}px ${font}`;
    context.fillText("KG", x, y + height * 0.16);
  };
  // Il tornio stira la texture lungo la circonferenza (~5,3 unità su 2048 px)
  // più che in altezza (~1,7 su 1024): il testo va compresso in orizzontale.
  const squeeze = 0.64;
  context.save();
  context.scale(squeeze, 1);
  draw(0);
  draw(width / squeeze);
  context.restore();

  return finish(new CanvasTexture(element), undefined, true);
}
