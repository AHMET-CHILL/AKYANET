import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { modelFactories, type Model } from "./models";

/**
 * Kartlardaki 3B modeller tek bir WebGL bağlamıyla çizilir: her kart için
 * yalnızca o kartın modeli görünür yapılır, görüntü kartın kendi tuvaline
 * kopyalanır. Böylece kartlar sayfa öğesi olarak kalır (yazılar keskin,
 * üst üste binme sırası doğru) ve 8 ayrı 3B bağlam açılmaz.
 */

type Entry = { model: Model; center: THREE.Vector3; radius: number; spin: number; lift: number };

const FOV = 28;
const VIEW = new THREE.Vector3(0.62, 0.48, 1).normalize(); // kameranın modele bakış yönü

export class CardModels {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 60);
  private entries = new Map<string, Entry>();
  private width = 0;
  private height = 0;

  constructor(slugs: string[]) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: false });
    this.renderer.setPixelRatio(1);
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.VSMShadowMap;
    // Gölgelendirici hata denetimi her derlemede GPU'yu bekletir (getProgramInfoLog):
    // ana sayfanın açılışında hero'yu takılttıran buydu. Gölgelendiriciler sabit, denetim kapalı.
    this.renderer.debug.checkShaderErrors = false;

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.55;
    pmrem.dispose();

    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-3, 6, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 8;
    key.shadow.blurSamples = 16;
    key.shadow.bias = -0.0005;
    const sc = key.shadow.camera as THREE.OrthographicCamera;
    sc.left = -2.5;
    sc.right = 2.5;
    sc.top = 2.5;
    sc.bottom = -2.5;
    this.scene.add(key);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xc9d3e6, 0.4));

    // Gölge zemini: yalnızca gölgeyi gösterir, kartın kendi zemini arkada kalır
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.16 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    for (const slug of slugs) {
      const make = modelFactories[slug];
      if (!make) continue;
      const model = make();
      model.group.traverse((o) => {
        if ((o as THREE.Mesh).isMesh) o.castShadow = true;
      });
      model.group.visible = false;
      this.scene.add(model.group);
      // Çerçeveleme: modelin kutusuna göre uzaklık
      const box = new THREE.Box3().setFromObject(model.group);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const radius = Math.max(size.x, size.y * 1.1, size.z) * 0.62;
      this.entries.set(slug, { model, center, radius, spin: 0, lift: 0 });
    }
  }

  /** Çizim yüzeyi en büyük kart alanını karşılasın */
  ensure(w: number, h: number) {
    if (w <= this.width && h <= this.height) return;
    this.width = Math.max(w, this.width);
    this.height = Math.max(h, this.height);
    this.renderer.setSize(this.width, this.height, false);
  }

  get canvas() {
    return this.renderer.domElement;
  }

  /** Çizim bağlamı koptuysa kopyalanacak görüntü siyahtır: çağıran kopyalamaz */
  get lost() {
    return this.renderer.getContext().isContextLost();
  }

  /** Bir kartın modelini çizer (w×h cihaz pikseli, çizim yüzeyinin sol altına) */
  /** turn: kullanıcının sürükleyerek verdiği ek dönüş (radyan) */
  render(slug: string, w: number, h: number, t: number, active: boolean, animate: boolean, turn = 0) {
    const e = this.entries.get(slug);
    if (!e) return;
    for (const x of this.entries.values()) x.model.group.visible = x === e;
    if (animate) e.model.tick(t);
    // Öndeki kartın modeli hafifçe yükselir ve döner
    e.lift += ((active ? 1 : 0) - e.lift) * 0.08;
    e.spin = animate ? Math.sin(t * 0.35) * 0.35 + e.lift * Math.sin(t * 0.6) * 0.15 : 0;
    e.model.group.rotation.y = e.spin + turn;
    e.model.group.position.y = e.lift * 0.06;

    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const target = e.center.clone();
    // Model hem dikeyde hem yatayda sığsın: dar alanda yatay görüş açısı belirler
    const aspect = w / h;
    const half = THREE.MathUtils.degToRad(FOV / 2);
    const halfH = Math.atan(Math.tan(half) * aspect);
    const dist = e.radius / Math.tan(Math.min(half, halfH));
    this.camera.position.copy(target).addScaledVector(VIEW, dist);
    this.camera.lookAt(target);

    this.renderer.setViewport(0, 0, w, h);
    this.renderer.setScissor(0, 0, w, h);
    this.renderer.setScissorTest(true);
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
  }

  /**
   * Son çizimdeki kamera ve model duruşuyla, modelin yerel noktalarının
   * çizim alanındaki konumu (0–1). render'dan hemen sonra çağrılır.
   */
  project(slug: string, points: [number, number, number][]) {
    const e = this.entries.get(slug);
    if (!e) return [];
    e.model.group.updateMatrixWorld();
    const v = new THREE.Vector3();
    return points.map(([x, y, z]) => {
      v.set(x, y, z).applyMatrix4(e.model.group.matrixWorld).project(this.camera);
      return { x: (v.x + 1) / 2, y: (1 - v.y) / 2 };
    });
  }

  /**
   * Önceden ısıtma: modelin gölgelendiricileri önce tarayıcının arka planında
   * derlenir (compileAsync, destekleyen tarayıcıda ana iş parçacığını
   * bekletmez), sonra model küçük bir alanda bir kez çizilir (gölge haritası).
   * Kaydırma sırasında değil, sayfa boştayken çağrılır.
   */
  async warm(slug: string) {
    const e = this.entries.get(slug);
    if (!e) return;
    this.ensure(96, 128);
    for (const x of this.entries.values()) x.model.group.visible = x === e;
    try {
      await this.renderer.compileAsync(this.scene, this.camera);
    } catch {
      // Eski tarayıcı: derleme ilk çizimde olur
    }
    this.render(slug, 96, 128, 0, false, false);
  }

  get slugs() {
    return [...this.entries.keys()];
  }

  /** Modelin verilen boyutta bir karesini 2B tuvale çizer (geçişte ara görüntü olarak) */
  snapshot(slug: string, w: number, h: number, t: number) {
    this.ensure(w, h);
    this.render(slug, w, h, t, true, true);
    const out = document.createElement("canvas");
    out.width = w;
    out.height = h;
    out.getContext("2d")?.drawImage(this.canvas, 0, this.canvas.height - h, w, h, 0, 0, w, h);
    return out;
  }

  dispose() {
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose();
    });
    this.renderer.dispose();
  }
}
