import type { AnswerValue } from "./questions";

/** Flat drawings for the answer panels, on a 400 by 520 canvas. All of them are original. */

const INK = "#1d1246";
const SUN = "#ffc629";
const CORAL = "#ff6652";
const SKY = "#8ad4ff";

const box = (x: number, y: number, width: number, height: number, fill: string, more = "") =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}" ${more}/>`;

/** One smiling face on a grid. The finer the grid, the sharper the face. */
function face(cells: number): string {
  const cell = 224 / cells;
  let squares = "";
  for (let row = 0; row < cells; row++) {
    for (let column = 0; column < cells; column++) {
      const x = 88 + column * cell;
      const y = 98 + row * cell;
      const dx = x + cell / 2 - 200;
      const dy = y + cell / 2 - 210;
      const far = Math.hypot(dx, dy);
      const eye = Math.hypot(Math.abs(dx) - 40, dy + 26) < 17;
      const mouth = far > 58 && far < 78 && dy > 22;
      if (far < 112)
        squares += box(
          +x.toFixed(2),
          +y.toFixed(2),
          +(cell + 0.4).toFixed(2),
          +(cell + 0.4).toFixed(2),
          eye || mouth ? INK : SUN,
        );
    }
  }
  // Crisp edges, or thin lines show between the squares.
  return `<g shape-rendering="crispEdges">${squares}</g>`;
}

const city = [
  [0, 180, 80],
  [90, 110, 70],
  [170, 220, 60],
  [240, 80, 80],
  [330, 160, 90],
]
  .map(
    ([x, y, width]) =>
      box(x, y, width, 520, "#17103d") +
      [0, 1, 2, 3]
        .map((floor) => box(x + 14, y + 24 + floor * 44, width - 40, 9, floor % 2 ? "#2ff3e0" : "#ffe14d"))
        .join(""),
  )
  .join("");

const blocks = [300, 300, 250, 250, 300, 350, 300, 300]
  .map((y, i) => box(i * 50, y, 51, 270, "#8a5a36") + box(i * 50, y, 51, 24, "#58b947"))
  .join("");

export interface Panel {
  background: string;
  text: string;
  drawing: string;
}

const panel = (background: string, text: string, drawing = ""): Panel => ({ background, text, drawing });

export const panels: Record<AnswerValue, Panel> = {
  games: panel(
    "#6a43e0",
    "#fff",
    `${box(70, 170, 260, 130, "#fff", 'rx="65"')}<path d="M140 200v70M105 235h70" stroke="#6a43e0" stroke-width="24"/><circle cx="250" cy="255" r="16" fill="${CORAL}"/><circle cx="284" cy="218" r="16" fill="${SUN}"/>`,
  ),
  films: panel(
    INK,
    "#fff",
    `<path d="M200 60 30 380h340z" fill="${SUN}" opacity=".25"/>${box(60, 130, 280, 160, SKY)}<path d="M170 170v80l75-40z" fill="${INK}"/>`,
  ),
  create: panel(
    CORAL,
    INK,
    `${box(60, 120, 280, 44, SUN)}${box(100, 176, 160, 44, "#fff")}${box(180, 232, 160, 44, SKY)}${box(60, 288, 90, 44, INK)}<path d="M215 90v270" stroke="${INK}" stroke-width="7"/>`,
  ),
  minecraft: panel(
    "#58b947",
    INK,
    `${box(0, 0, 400, 520, SKY)}${box(250, 60, 60, 60, SUN)}${blocks}${box(158, 150, 24, 100, "#6b4326")}${box(120, 90, 100, 80, "#2f8f3f")}`,
  ),
  cs2: panel(
    "#d9a441",
    INK,
    `${box(0, 0, 400, 520, "#f3cf86")}${box(40, 90, 320, 330, "#c98a34")}<path d="M130 420V230a70 70 0 0 1 140 0v190z" fill="${INK}"/><path d="M200 170v50M200 250v50M135 235h50M215 235h50" stroke="#7dff7a" stroke-width="6"/>`,
  ),
  fortnite: panel(
    "#7a3fe0",
    "#fff",
    `${box(0, 0, 400, 520, "#69c8ff")}<path d="M250 0h150v520H290C210 380 330 200 250 0z" fill="#8a4df0"/>${box(110, 230, 110, 190, "#e0a35b")}<path d="M110 230h110M110 290h110M110 350h110M165 230v190" stroke="#8c5a24" stroke-width="7"/>`,
  ),
  apex: panel(
    "#c93a27",
    "#fff",
    `${box(0, 0, 400, 520, "#ffb48a")}<circle cx="200" cy="190" r="110" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="40 14"/><path d="M-20 400 90 190l70 90 90-150 170 270v130H-20z" fill="#b5321f"/><path d="m-20 440 130-120 80 60 90-90 160 150v100H-20z" fill="#7d1d14"/>`,
  ),
  rdr2: panel(
    "#8d2a1c",
    "#fff",
    `${box(0, 0, 400, 520, "#ff9d3c")}<circle cx="190" cy="230" r="95" fill="#ffd96b"/><path d="M-10 330h70l14-90h66l16 90h260v200H-10z" fill="#c4472a"/><path d="M225 400V250m0 100h-32v-46m32 26h34v-50" stroke="#4a130c" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${box(0, 390, 400, 130, "#8d2a1c")}`,
  ),
  cyberpunk: panel(
    "#17103d",
    "#fff",
    `${box(0, 0, 400, 520, "#ff4fa3")}<circle cx="205" cy="180" r="90" fill="#ffe14d"/>${city}`,
  ),
  60: panel(CORAL, INK),
  144: panel("#6a43e0", "#fff"),
  240: panel(INK, "#fff"),
  "1080p": panel(CORAL, INK, face(18)),
  "1440p": panel("#6a43e0", "#fff", face(28)),
  "4K": panel(INK, "#fff", face(56)),
  desk: panel(
    SUN,
    INK,
    `${box(90, 130, 220, 140, INK)}${box(104, 144, 192, 112, SKY)}${box(186, 270, 28, 40, INK)}${box(20, 310, 360, 18, "#6a43e0")}`,
  ),
  tv: panel(
    "#6a43e0",
    "#fff",
    `${box(40, 90, 320, 180, INK)}${box(54, 104, 292, 152, CORAL)}${box(20, 310, 360, 70, SUN)}${box(160, 280, 80, 30, "#fff")}`,
  ),
  photo: panel(
    "#58b947",
    INK,
    `${box(70, 120, 260, 190, "#fff")}${box(88, 138, 224, 154, SKY)}<path d="m88 292 70-90 50 60 40-40 64 70z" fill="${INK}"/><circle cx="260" cy="175" r="18" fill="${SUN}"/>`,
  ),
  music: panel(
    INK,
    "#fff",
    [60, 130, 200, 90, 160, 240, 110, 180, 70]
      .map((height, i) => box(50 + i * 34, 230 - height / 2, 22, height, [SUN, CORAL, SKY][i % 3]))
      .join(""),
  ),
  video: panel(
    CORAL,
    INK,
    `${box(60, 170, 280, 160, INK)}<path d="m60 160 270-60 10 44-270 60z" fill="#fff"/><path d="M165 210v80l70-40z" fill="${SUN}"/>`,
  ),
  "3d": panel(
    "#6a43e0",
    "#fff",
    `<path d="m200 90 120 68v136l-120 68-120-68V158z" fill="${SUN}"/><path d="m200 226 120-68v136l-120 68z" fill="${CORAL}"/><path d="M200 226 80 158v136l120 68z" fill="${SKY}"/>`,
  ),
  none: panel(
    INK,
    "#fff",
    `<path d="M90 130h130l110 110-120 120L90 250z" fill="${SUN}"/><circle cx="135" cy="175" r="17" fill="${INK}"/>`,
  ),
  quiet: panel(
    "#237a59",
    "#fff",
    '<circle cx="200" cy="210" r="100" fill="#fff"/><circle cx="238" cy="180" r="84" fill="#237a59"/>',
  ),
  looks: panel(
    "#ff4fa3",
    INK,
    box(110, 80, 180, 270, INK) +
      [SUN, SKY, "#7dff7a"]
        .map(
          (colour, i) =>
            `<circle cx="200" cy="${128 + i * 86}" r="34" fill="none" stroke="${colour}" stroke-width="12"/>`,
        )
        .join(""),
  ),
  small: panel(
    SUN,
    INK,
    `<path d="M90 90h180v260H90z" fill="none" stroke="${INK}" stroke-width="7" stroke-dasharray="14 12"/>${box(180, 230, 120, 120, CORAL)}<circle cx="240" cy="290" r="28" fill="${INK}"/>`,
  ),
};

export const firstPanel = panel(SUN, INK);
