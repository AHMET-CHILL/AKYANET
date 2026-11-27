/**
 * Ölçek halkası: şeridin döndüğü silindirin alt ve üst kenarı.
 * Alt kenarda bir ölçü aletinin skalası gibi çentikler var; kartlarla
 * aynı geometriden (R, perspektif, dönüş açısı) çizilir ve onlarla birlikte döner.
 *
 * Sahne kendi rAF döngüsünden draw() çağırır.
 */

const INK = "14, 26, 58"; // --ink

export type RingGeometry = {
  cx: number; // halkanın ekrandaki merkezi (tuval koordinatı)
  cy: number;
  R: number; // silindir yarıçapı
  P: number; // perspektif uzaklığı
  step: number; // kartlar arası açı
  offset: number; // dönüş açısı
  cardH: number;
  edge: number; // görünür açı sınırı
};

export class RingScale {
  private ctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  private dpr = 1;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d")!;
  }

  resize(w: number, h: number) {
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
    this.w = w;
    this.h = h;
  }

  /**
   * @param wave  açılışta belirme dalgası (açı, rad): |a| < wave olan kısım görünür
   * @param alpha genel görünürlük (sahneden çıkarken söner)
   */
  draw(g: RingGeometry, wave: number, alpha: number) {
    const { ctx, w, h, dpr } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (alpha <= 0.001) return;

    const { cx, cy, R, P, step, offset, cardH, edge } = g;
    const reach = Math.min(edge, 1.9);
    const project = (a: number, y: number) => {
      const s = P / (P - (R - R * Math.cos(a)));
      return { x: cx + R * Math.sin(a) * s, y: cy + y * s, s };
    };
    // Kenarlara ve açılış dalgasına göre görünürlük
    const vis = (a: number, x: number) => {
      const screen = smoothstep(-20, 90, x) * (1 - smoothstep(w - 90, w + 20, x));
      const intro = smoothstep(0, 0.5, wave - Math.abs(a));
      const far = 1 - smoothstep(reach - 0.5, reach, Math.abs(a));
      return screen * intro * far * alpha;
    };

    const floorY = cardH / 2 + Math.max(18, cardH * 0.1);
    const ceilY = -floorY;

    // Alt ve üst kenar çizgileri: kısa parçalarla, her parça kendi görünürlüğüyle
    ctx.lineWidth = 1;
    for (const [y, strength] of [
      [floorY, 0.34],
      [ceilY, 0.16],
    ] as const) {
      const n = 160;
      let prev = project(-reach, y);
      for (let i = 1; i <= n; i++) {
        const a = -reach + (2 * reach * i) / n;
        const cur = project(a, y);
        const v = vis(a, cur.x);
        if (v > 0.002) {
          ctx.strokeStyle = `rgba(${INK}, ${(strength * v).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(cur.x, cur.y);
          ctx.stroke();
        }
        prev = cur;
      }
    }

    // Skala çentikleri: kartların arasında uzun, aralarda kısa; halkayla birlikte döner
    const minor = step / 6;
    const k0 = Math.ceil((offset - reach) / minor);
    const k1 = Math.floor((offset + reach) / minor);
    for (let k = k0; k <= k1; k++) {
      const a = k * minor - offset;
      const p = project(a, floorY);
      const v = vis(a, p.x);
      if (v <= 0.002) continue;
      // k * minor = kart merkezi + yarım adım → kartların tam arası
      const phase = ((k % 6) + 6) % 6;
      const major = phase === 3;
      const mid = phase === 0;
      const len = (major ? 16 : mid ? 9 : 5) * p.s;
      ctx.strokeStyle = `rgba(${INK}, ${((major ? 0.55 : mid ? 0.34 : 0.22) * v).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x, p.y + len);
      ctx.stroke();
    }
  }
}

/**
 * Büyük çentiklerin (kartların tam arası) ekran noktaları: çentiğe asılan
 * küçük kartlar için. `slots`: hangi aralıklar (j: j. kart ile sonrakinin arası).
 * Görünürlük ve ölçek, çizgilerinkiyle aynı hesaptan gelir.
 */
export function scaleAnchors(
  g: RingGeometry,
  wave: number,
  alpha: number,
  size: { w: number },
  slots: number[],
): { j: number; x: number; y: number; s: number; v: number; a: number }[] {
  const { cx, cy, R, P, step, offset, cardH, edge } = g;
  const reach = Math.min(edge, 1.9);
  const floorY = cardH / 2 + Math.max(18, cardH * 0.1);
  const out = [];
  for (const j of slots) {
    // Açıyı (-π, π] aralığına getir: halkanın görünen yüzü
    let a = (j + 0.5) * step - offset;
    a = Math.atan2(Math.sin(a), Math.cos(a));
    if (Math.abs(a) > reach) continue;
    const sc = P / (P - (R - R * Math.cos(a)));
    const x = cx + R * Math.sin(a) * sc;
    const y = cy + floorY * sc + 16 * sc; // büyük çentiğin ucu
    const screen = smoothstep(-20, 90, x) * (1 - smoothstep(size.w - 90, size.w + 20, x));
    const intro = smoothstep(0, 0.5, wave - Math.abs(a));
    const far = 1 - smoothstep(reach - 0.5, reach, Math.abs(a));
    const v = screen * intro * far * alpha;
    if (v > 0.01) out.push({ j, x, y, s: sc, v, a });
  }
  return out;
}

function smoothstep(a: number, b: number, v: number) {
  const x = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return x * x * (3 - 2 * x);
}
