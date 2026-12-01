import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Kart halkasının altındaki döner tabla: fırçalanmış metal yüzey, üzerinde
 * kazınmış ölçü çizgileri; her kartın altında bir piston (gövde + itici mil +
 * taşıyıcı plaka). Öndeki kartın pistonu uzar, kartı yukarı iter.
 *
 * Sahne, sayfa öğesi olan kartlarla aynı perspektifte çizilir: birim CSS
 * pikseli, kamera sahnenin ortasında ve CSS perspective uzaklığında.
 * Tuval kartların arkasındadır; kartlar pistonların üstüne oturur.
 */

/** keep: pistonun kalan boyu (1 tam, 0 tablanın içine çekilmiş) */
export type Slot = { x: number; z: number; lift: number; rot: number; width: number; keep?: number };

/**
 * Çalışma yaklaşımına geçiş: keep → pistonlar ve kart gölgeleri (1 tam, 0 tablanın içinde);
 * tilt → tabla kalkıp ekrana dönük kadrana dönüşür (0 yatay, 1 dik); center/radius → kadranın
 * son yeri ve yarıçapı (px, dünya).
 */
export type DialState = { keep: number; tilt: number; center: { x: number; y: number; z: number }; radius: number };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const SLEEVE_H = 26; // pistonun sabit gövdesi
const TRACK = 0.84; // kartların yolu, tabla yarıçapına oranı
const DISC_H = 18; // tablanın kalınlığı (px)

/** Fırçalanmış metal + kazınmış ölçek dokusu (dairesel; düzlem elips olarak gerilir) */
function floorTexture(slots: number) {
  const S = 2048;
  const cv = document.createElement("canvas");
  cv.width = S;
  cv.height = S;
  const c = cv.getContext("2d")!;
  const r = S / 2;
  c.translate(r, r);
  // Fırçalanmış açık metal: merkezden kenara hafif koyulaşır
  const base = c.createRadialGradient(0, 0, 0, 0, 0, r);
  base.addColorStop(0, "#eef1f5");
  base.addColorStop(0.7, "#e2e6ed");
  base.addColorStop(0.96, "#d6dbe3");
  base.addColorStop(1, "#c3c9d3");
  c.fillStyle = base;
  c.beginPath();
  c.arc(0, 0, r, 0, Math.PI * 2);
  c.fill();
  // Kenar pahı: ince açık çizgi
  c.strokeStyle = "rgba(255,255,255,0.9)";
  c.lineWidth = 6;
  c.beginPath();
  c.arc(0, 0, r - 8, 0, Math.PI * 2);
  c.stroke();
  // Torna izi: çok ince eş merkezli halkalar
  for (let k = 0; k < 640; k++) {
    const rr = (k / 640) * r * 0.97;
    c.strokeStyle = `rgba(${k % 2 ? 255 : 110},${k % 2 ? 255 : 120},${k % 2 ? 255 : 140},${0.08 + Math.random() * 0.08})`;
    c.lineWidth = 1;
    c.beginPath();
    c.arc(0, 0, rr, 0, Math.PI * 2);
    c.stroke();
  }
  // Kartların yürüdüğü yol: kazınmış ölçek
  const track = r * TRACK;
  c.strokeStyle = "rgba(38,44,56,0.45)";
  c.lineWidth = 3;
  c.beginPath();
  c.arc(0, 0, track - 26, 0, Math.PI * 2);
  c.stroke();
  c.beginPath();
  c.arc(0, 0, track + 26, 0, Math.PI * 2);
  c.stroke();
  const ticks = slots * 12;
  for (let i = 0; i < ticks; i++) {
    const a = (i / ticks) * Math.PI * 2;
    const major = i % 12 === 0;
    const mid = i % 6 === 0;
    const len = major ? 26 : mid ? 16 : 9;
    c.strokeStyle = major ? "rgba(29,67,196,0.85)" : "rgba(38,44,56,0.5)";
    c.lineWidth = major ? 5 : 2.5;
    c.beginPath();
    c.moveTo(Math.sin(a) * (track + 26), Math.cos(a) * (track + 26));
    c.lineTo(Math.sin(a) * (track + 26 + len), Math.cos(a) * (track + 26 + len));
    c.stroke();
  }
  // İç halkalar
  for (const k of [0.32, 0.46]) {
    c.strokeStyle = "rgba(38,44,56,0.12)";
    c.lineWidth = 2;
    c.beginPath();
    c.arc(0, 0, r * k, 0, Math.PI * 2);
    c.stroke();
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.center.set(0.5, 0.5);
  tex.anisotropy = 8;
  return { tex };
}

/** Yumuşak temas gölgesi dokusu */
function shadowTexture() {
  const cv = document.createElement("canvas");
  cv.width = 256;
  cv.height = 128;
  const c = cv.getContext("2d")!;
  const g = c.createRadialGradient(128, 64, 4, 128, 64, 120);
  g.addColorStop(0, "rgba(14,26,58,0.55)");
  g.addColorStop(0.5, "rgba(14,26,58,0.18)");
  g.addColorStop(1, "rgba(14,26,58,0)");
  c.fillStyle = g;
  c.scale(1, 0.5);
  c.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(cv);
  return tex;
}

export class TurntableFloor {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(30, 1, 10, 20000);
  private floor: THREE.Mesh;
  private floorTex: THREE.CanvasTexture;
  private floorShadow: THREE.Mesh;
  private pistons: {
    flange: THREE.Mesh;
    sleeve: THREE.Mesh;
    collar: THREE.Mesh;
    rod: THREE.Mesh;
    plate: THREE.Mesh;
    pad: THREE.Mesh;
    shadow: THREE.Mesh;
    group: THREE.Group;
  }[] = [];

  constructor(
    private canvas: HTMLCanvasElement,
    count: number,
  ) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    // Gölgelendirici hata denetimi derlemede GPU'yu bekletir; gölgelendiriciler sabit
    this.renderer.debug.checkShaderErrors = false;
    // Çizim bağlamı koparsa (sekme arka planda, sürücü sıfırlanması, çok sayıda
    // yeniden yükleme) tuval siyah kalmasın: gizlenir, bağlam dönünce geri gelir
    canvas.addEventListener("webglcontextlost", this.onLost);
    canvas.addEventListener("webglcontextrestored", this.onRestored);
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.75;
    pmrem.dispose();
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(-400, 900, 600);
    this.scene.add(key);

    // Tabla: kalınlığı olan elips disk; üst yüzde doku, kenarda fırçalanmış metal bant
    const { tex } = floorTexture(count);
    this.floorTex = tex;
    const edge = new THREE.MeshStandardMaterial({ color: 0xb4bbc6, roughness: 0.3, metalness: 0.9 });
    const top = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0.25 });
    const under = new THREE.MeshStandardMaterial({ color: 0x8e96a3, roughness: 0.6, metalness: 0.5 });
    this.floor = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, DISC_H, 160, 1), [edge, top, under]);
    this.scene.add(this.floor);
    // Tablanın altına düşen geniş yumuşak gölge: sayfadan hafifçe yükselmiş durur
    const shadowTex = shadowTexture();
    this.floorShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.55 }),
    );
    this.floorShadow.rotation.x = -Math.PI / 2;
    this.scene.add(this.floorShadow);

    const chrome = new THREE.MeshStandardMaterial({ color: 0xe4e8ee, roughness: 0.12, metalness: 1 });
    const metal = new THREE.MeshStandardMaterial({ color: 0xc3c9d2, roughness: 0.3, metalness: 0.9 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x262c38, roughness: 0.45, metalness: 0.5 });
    for (let i = 0; i < count; i++) {
      const group = new THREE.Group();
      const flange = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 48), dark);
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40), metal);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40), dark);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 32), chrome);
      const plate = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), metal);
      const pad = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), dark);
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
      );
      shadow.rotation.x = -Math.PI / 2;
      group.add(flange, sleeve, collar, rod, plate, pad);
      this.scene.add(group, shadow);
      this.pistons.push({ flange, sleeve, collar, rod, plate, pad, shadow, group });
    }
  }

  /**
   * CSS ile aynı kamera: göz sahnenin üst kenarının ortasında (perspective-origin
   * 50% 0%), ekrandan P px uzakta, ekrana dik bakar. Görüntü, gözün merkezde
   * olduğu 2H yüksekliğindeki tam karenin alt yarısıdır.
   */
  resize(w: number, h: number, perspective: number, dpr: number) {
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / (2 * h);
    this.camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(h / perspective));
    this.camera.position.set(0, h / 2, perspective);
    this.camera.lookAt(0, h / 2, 0);
    this.camera.setViewOffset(w, 2 * h, 0, h, w, h);
    this.camera.updateProjectionMatrix();
  }

  /**
   * floorY: tabla yüzeyi (dünya y, px); ring: halka yarıçapları ve merkezi;
   * angle: halkanın açısı (tabla onunla döner); slots: piston yerleri.
   */
  render(floorY: number, radiusX: number, radiusZ: number, centerZ: number, angle: number, slots: Slot[], dial?: DialState) {
    const keep = dial ? dial.keep : 1;
    const tilt = dial ? dial.tilt : 0;
    // Tabla: dokudaki yol çizgisi kartların yoluna otursun
    const sx = radiusX / TRACK;
    const sz = radiusZ / TRACK;
    // Kadrana dönüşürken elips daireye, yatay disk dik yüze döner
    const rd = dial ? dial.radius : sx;
    this.floor.scale.set(lerp(sx, rd, tilt), 1, lerp(sz, rd, tilt));
    this.floor.rotation.x = (tilt * Math.PI) / 2;
    this.floor.position.set(
      lerp(0, dial?.center.x ?? 0, tilt),
      lerp(floorY - DISC_H / 2, dial?.center.y ?? 0, tilt),
      lerp(centerZ, (dial?.center.z ?? 0) - DISC_H / 2, tilt),
    );
    this.floorTex.rotation = angle;
    this.floorShadow.visible = tilt < 0.99;
    (this.floorShadow.material as THREE.MeshBasicMaterial).opacity = 0.55 * (1 - tilt);
    this.floorShadow.position.set(0, floorY - DISC_H - 6, centerZ + sz * 0.08);
    this.floorShadow.scale.set(sx * 2.5, sz * 2.4, 1);

    slots.forEach((s, i) => {
      const p = this.pistons[i];
      if (!p) return;
      const r = s.width * 0.055;
      const height = SLEEVE_H + s.lift;
      // Geçişte piston tablanın içine çekilir
      const pk = (s.keep ?? 1) * keep;
      p.group.visible = pk > 0.01 && tilt < 0.05;
      p.shadow.visible = p.group.visible;
      p.group.position.set(s.x, floorY, s.z);
      p.group.rotation.y = s.rot;
      p.group.scale.set(1, Math.max(0.01, pk), 1);
      // Flanşlı taban, gövde, bilezik, krom mil, taşıyıcı plaka ve lastik ped
      p.flange.scale.set(r * 2.4, 5, r * 2.4);
      p.flange.position.y = 2.5;
      p.sleeve.scale.set(r * 1.3, SLEEVE_H - 5, r * 1.3);
      p.sleeve.position.y = 5 + (SLEEVE_H - 5) / 2;
      p.collar.scale.set(r * 1.45, 4, r * 1.45);
      p.collar.position.y = SLEEVE_H - 2;
      p.rod.scale.set(r * 0.62, Math.max(1, height - SLEEVE_H), r * 0.62);
      p.rod.position.y = SLEEVE_H + (height - SLEEVE_H) / 2;
      p.plate.scale.set(s.width * 0.55, 7, r * 3);
      p.plate.position.y = height - 5;
      p.pad.scale.set(s.width * 0.5, 2, r * 2.4);
      p.pad.position.y = height;
      // Kartın zemine düşen gölgesi: kart yükseldikçe yayılır, açılır
      const spread = 1 + s.lift / 120;
      p.shadow.position.set(s.x, floorY + 0.5, s.z + 12);
      p.shadow.rotation.z = -s.rot;
      p.shadow.scale.set(s.width * 1.25 * spread, s.width * 0.45 * spread, 1);
      (p.shadow.material as THREE.MeshBasicMaterial).opacity = (0.75 / spread) * pk;
    });
    this.renderer.render(this.scene, this.camera);
  }

  private onLost = (e: Event) => {
    e.preventDefault();
    this.canvas.dataset.lost = "";
  };

  private onRestored = () => {
    delete this.canvas.dataset.lost;
  };

  dispose() {
    this.canvas.removeEventListener("webglcontextlost", this.onLost);
    this.canvas.removeEventListener("webglcontextrestored", this.onRestored);
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      // Tabla diski üç malzemeli (kenar, üst, alt): dizi de olabilir
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose();
    });
    this.floorTex.dispose();
    this.renderer.dispose();
  }
}
