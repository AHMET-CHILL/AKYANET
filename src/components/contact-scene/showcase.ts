import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * İletişim sayfasının 3B vitrini: veri merkezi modülü. Mimari maket gibi sade:
 * kenarları yuvarlatılmış mat beyaz bir kesit blok (zemin, arka ve yan duvar),
 * içinde üç kabin ve bir soğutma ünitesi; kabinlerin lacivert ön yüzlerinde
 * birkaç turkuaz ışık. "Kil" görünümü: ortam ışığı (RoomEnvironment), yumuşak
 * gölge (VSM) ve altta yumuşak temas gölgesi. Çok yavaş süzülür ve hafifçe salınır.
 */

const WHITE = 0xf3f5f9;
const FLOOR = 0xe8ecf3;
const NAVY = 0x0e1a3a;
const TEAL = 0x0ad5c2;

export class Showcase {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(22, 1, 0.1, 100);
  private model = new THREE.Group();
  private contact: THREE.Mesh;
  private leds: THREE.MeshStandardMaterial;
  private raf = 0;
  private running = false;
  private reduce: boolean;
  private yaw = 0;
  private yawGoal = 0;
  private last = 0;

  constructor(canvas: HTMLCanvasElement, opts: { mobile: boolean; reduce: boolean }) {
    this.reduce = opts.reduce;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.mobile ? 1.5 : 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 0.92;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.VSMShadowMap;

    // Ortam ışığı: yumuşak yansımalar ve köşelerde doğal gölgelenme
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.75;
    pmrem.dispose();

    // Yumuşak, geniş gölge veren tek ışık
    const sun = new THREE.DirectionalLight(0xffffff, 2.3);
    sun.position.set(-4, 9, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(opts.mobile ? 1024 : 2048, opts.mobile ? 1024 : 2048);
    sun.shadow.radius = 9;
    sun.shadow.blurSamples = 20;
    sun.shadow.bias = -0.0004;
    Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 25 });
    this.scene.add(sun);

    const clay = (color: number, rough = 0.82) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 });
    const box = (w: number, h: number, d: number, r: number, mat: THREE.Material) => {
      const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat);
      m.castShadow = m.receiveShadow = true;
      return m;
    };

    const white = clay(WHITE);
    const shell = new THREE.Group();

    // Kesit blok: zemin, arka duvar, sol duvar (kalın, yuvarlatılmış paneller)
    const floor = box(4.4, 0.3, 3.0, 0.1, clay(FLOOR));
    floor.position.y = -0.15;
    const back = box(4.4, 2.3, 0.22, 0.1, white);
    back.position.set(0, 1.0, -1.39);
    const side = box(0.22, 2.3, 3.0, 0.1, white);
    side.position.set(-2.09, 1.0, 0);
    shell.add(floor, back, side);

    // Zeminde ince derzler (karo hissi), çok açık
    const seams: number[] = [];
    for (let x = -1.6; x <= 2.0; x += 0.6) seams.push(x, 0.002, -1.28, x, 0.002, 1.5);
    for (let z = -0.9; z <= 1.5; z += 0.6) seams.push(-1.98, 0.002, z, 2.2, 0.002, z);
    shell.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(seams, 3)),
        new THREE.LineBasicMaterial({ color: 0xd8dee9 }),
      ),
    );
    this.model.add(shell);

    // Kabinler: beyaz gövde, lacivert ön yüz, birkaç turkuaz ışık
    const navy = new THREE.MeshStandardMaterial({ color: NAVY, roughness: 0.42, metalness: 0.25 });
    this.leds = new THREE.MeshStandardMaterial({ color: TEAL, emissive: TEAL, emissiveIntensity: 1.6, roughness: 0.4 });
    const rack = (x: number, z: number) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const body = box(0.62, 1.7, 0.95, 0.05, white);
      body.position.y = 0.85;
      const face = box(0.54, 1.6, 0.04, 0.02, navy);
      face.position.set(0, 0.85, 0.48);
      g.add(body, face);
      for (let i = 0; i < 5; i++) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.01), this.leds);
        led.position.set(-0.12, 0.3 + i * 0.28, 0.505);
        g.add(led);
      }
      // Kapı kolu
      const handle = box(0.025, 0.28, 0.03, 0.01, clay(0xc9d0dc, 0.5));
      handle.position.set(0.22, 0.9, 0.51);
      g.add(handle);
      this.model.add(g);
    };
    rack(-1.35, -0.55);
    rack(-0.66, -0.55);
    rack(0.03, -0.55);

    // Soğutma ünitesi: açık gri, önde yatay ızgara oyukları
    const cooler = new THREE.Group();
    cooler.position.set(0.82, 0, -0.55);
    const cBody = box(0.72, 1.7, 0.95, 0.05, clay(0xe9edf4));
    cBody.position.y = 0.85;
    cooler.add(cBody);
    for (let i = 0; i < 8; i++) {
      const slot = box(0.5, 0.035, 0.02, 0.01, clay(0xc5ccd9));
      slot.position.set(0, 0.45 + i * 0.12, 0.48);
      cooler.add(slot);
    }
    this.model.add(cooler);

    // Kabinlerin üstünde ince kablo tavası
    const tray = box(2.6, 0.05, 0.28, 0.02, clay(0xd3d9e4, 0.6));
    tray.position.set(-0.3, 1.95, -0.55);
    this.model.add(tray);

    // Altta yumuşak temas gölgesi (radyal geçişli doku)
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, "rgba(14,26,58,0.28)");
    grad.addColorStop(0.55, "rgba(14,26,58,0.1)");
    grad.addColorStop(1, "rgba(14,26,58,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    this.contact = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 4.6),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
    );
    this.contact.rotation.x = -Math.PI / 2;
    this.contact.position.y = -0.62;
    this.scene.add(this.contact);

    // Modelin merkezi: bloğun ortası
    this.model.position.set(0.2, 0, 0.1);
    const pivot = new THREE.Group();
    pivot.add(this.model);
    this.scene.add(pivot);
    this.pivot = pivot;

    this.camera.position.set(7.6, 5.4, 8.8);
    this.camera.lookAt(0, 0.5, 0);
  }

  private pivot: THREE.Group;

  /** Sürükleyerek çevirme (radyan, sınırlı) */
  turn(d: number) {
    this.yawGoal = Math.max(-0.9, Math.min(0.9, this.yawGoal + d));
    this.kick();
  }

  resize(w: number, h: number) {
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Dar kadrajda model sığsın
    const k = (w / h < 1.1 ? 1.45 : 1) * 1.12;
    this.camera.position.set(7.6 * k, 5.4 * k, 8.8 * k);
    this.camera.lookAt(0, 0.5, 0);
    this.camera.updateProjectionMatrix();
    this.kick();
  }

  start() {
    this.running = true;
    this.kick();
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private kick() {
    if (!this.raf && (this.running || this.reduce)) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.frame);
    }
  }

  private frame = (now: number) => {
    this.raf = 0;
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    const t = now / 1000;
    this.yaw += (this.yawGoal - this.yaw) * (this.reduce ? 1 : 1 - Math.exp(-dt * 5));
    // Hafif süzülme ve salınım
    const float = this.reduce ? 0 : Math.sin(t * 0.7) * 0.06;
    this.pivot.position.y = float;
    this.pivot.rotation.y = -0.35 + this.yaw + (this.reduce ? 0 : Math.sin(t * 0.2) * 0.14);
    // Model yükseldikçe temas gölgesi biraz açılır ve solar
    this.contact.scale.setScalar(1 + float * 0.6);
    (this.contact.material as THREE.MeshBasicMaterial).opacity = 1 - float * 2.5;
    // Turkuaz ışıklar çok hafif nefes alır
    this.leds.emissiveIntensity = this.reduce ? 1.6 : 1.4 + Math.sin(t * 1.6) * 0.3;

    this.renderer.render(this.scene, this.camera);
    if (this.running && !this.reduce) this.raf = requestAnimationFrame(this.frame);
  };

  dispose() {
    this.stop();
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
      for (const mat of mats) {
        (mat as THREE.MeshBasicMaterial).map?.dispose();
        mat.dispose();
      }
    });
    this.scene.environment?.dispose();
    this.renderer.dispose();
  }
}
