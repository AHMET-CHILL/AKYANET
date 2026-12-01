import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * Çözüm alanlarının 3B modelleri: mühendislik ürün çizimi dili. Mat toz boyalı
 * beyaz gövdeler, fırçalanmış alüminyum, koyu grafit paneller; kenarlar az
 * yuvarlatılmış. Renk yalnızca küçük durum ışıklarında ve göstergelerde, o da
 * sitenin kendi tonları (Akya mavisi, durum yeşili, amber). Hepsi kodla kurulur
 * (dış dosya, lisans yok). Her model tabanı y = 0'da durur ve küçük bir iş yapar.
 */

export const C = {
  white: 0xf2f4f7,
  panel: 0xe1e5ec,
  alu: 0xc9ced6,
  graphite: 0x262c38,
  akya: 0x1d43c4,
  akyaSoft: 0x9db2ea,
  green: 0x2aa77a,
  amber: 0xe3a008,
};

/** Toz boyalı metal */
export const coat = (color: number = C.white, rough = 0.62) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.05 });
/** Fırçalanmış alüminyum */
export const alu = () => new THREE.MeshStandardMaterial({ color: C.alu, roughness: 0.32, metalness: 0.85 });
/** Koyu grafit (kapak, ekran çerçevesi) */
export const graphite = (rough = 0.45) => new THREE.MeshStandardMaterial({ color: C.graphite, roughness: rough, metalness: 0.3 });
const glow = (color: number, intensity = 1.4) =>
  new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity });

export function box(w: number, h: number, d: number, mat: THREE.Material, r = 0.012) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2)), mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function cyl(rt: number, rb: number, h: number, mat: THREE.Material, seg = 32) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** Ekran yüzü için tuval dokusu */
function screenTexture(draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, w = 512, h = 320) {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  draw(cv.getContext("2d")!, w, h);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, cv };
}

export type Model = { group: THREE.Group; tick: (t: number) => void };

/* ---------- Veri Merkezi: 42U kabin, grafit delikli kapı, sunucu ışıkları ---------- */
function rack(): Model {
  const g = new THREE.Group();
  const body = box(0.8, 1.9, 0.9, coat());
  body.position.y = 0.05 + 0.95;
  g.add(body);
  // Delikli ön kapı: koyu grafit, ince ızgara dokusu
  const { tex } = screenTexture(
    (c, w, h) => {
      c.fillStyle = "#262c38";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "rgba(255,255,255,0.06)";
      for (let y = 4; y < h; y += 8) for (let x = 4; x < w; x += 8) c.fillRect(x, y, 3, 3);
    },
    256,
    512,
  );
  const door = box(0.7, 1.78, 0.02, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0.3 }), 0.006);
  door.position.set(0, 1.0, 0.455);
  g.add(door);
  const handle = box(0.025, 0.22, 0.03, alu(), 0.006);
  handle.position.set(0.29, 1.0, 0.475);
  g.add(handle);
  // Ayaklar
  for (const x of [-0.32, 0.32])
    for (const z of [-0.36, 0.36]) {
      const foot = cyl(0.035, 0.04, 0.05, alu(), 16);
      foot.position.set(x, 0.025, z);
      g.add(foot);
    }
  // Kapının arkasından görünen sunucu ışıkları
  const leds: { mat: THREE.MeshStandardMaterial; phase: number; speed: number }[] = [];
  const ledGeo = new THREE.BoxGeometry(0.03, 0.012, 0.005);
  for (let i = 0; i < 12; i++) {
    for (let k = 0; k < 2; k++) {
      const mat = glow(k ? C.green : C.akya, 1.2);
      const led = new THREE.Mesh(ledGeo, mat);
      led.position.set(-0.24 + k * 0.05, 0.3 + i * 0.12, 0.467);
      g.add(led);
      leds.push({ mat, phase: Math.random() * 10, speed: 1.5 + Math.random() * 3 });
    }
  }
  return {
    group: g,
    tick: (t) => {
      for (const l of leds) l.mat.emissiveIntensity = Math.sin(t * l.speed + l.phase) > -0.3 ? 1.4 : 0.1;
    },
  };
}

/* ---------- DCIM: kontrol ekranı; koyu ekranda canlı güç grafiği ---------- */
function dcimScreen(): Model {
  const g = new THREE.Group();
  const base = box(0.52, 0.03, 0.34, alu());
  base.position.y = 0.015;
  g.add(base);
  const neck = box(0.07, 0.56, 0.05, alu());
  neck.position.set(0, 0.31, -0.05);
  g.add(neck);

  const head = new THREE.Group();
  head.position.y = 0.88;
  head.rotation.x = -0.06;
  g.add(head);
  head.add(box(1.24, 0.76, 0.05, coat(C.white, 0.5)));

  const { tex, cv } = screenTexture(() => {});
  const ctx = cv.getContext("2d")!;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 0.66), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  face.position.z = 0.026;
  head.add(face);

  const bars = Array.from({ length: 12 }, () => 0.3 + Math.random() * 0.5);
  const goals = [...bars];
  let last = -1;
  const draw = () => {
    const w = cv.width;
    const h = cv.height;
    ctx.fillStyle = "#1a2030";
    ctx.fillRect(0, 0, w, h);
    // Üst şerit
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fillRect(24, 22, w - 48, 22);
    ctx.fillStyle = "#2aa77a";
    ctx.beginPath();
    ctx.arc(38, 33, 5, 0, Math.PI * 2);
    ctx.fill();
    // Kabin güç kullanımı
    const x0 = 28;
    const bw = (w - 56) / bars.length;
    bars.forEach((v, i) => {
      const bh = v * (h - 110);
      ctx.fillStyle = i === 7 ? "#e3a008" : i % 3 === 2 ? "#9db2ea" : "#3a63e0";
      ctx.fillRect(x0 + i * bw + 5, h - 34 - bh, bw - 10, bh);
    });
    // Kapasite sınırı
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(24, h - 34 - 0.82 * (h - 110));
    ctx.lineTo(w - 24, h - 34 - 0.82 * (h - 110));
    ctx.stroke();
    ctx.setLineDash([]);
    tex.needsUpdate = true;
  };
  return {
    group: g,
    tick: (t) => {
      const step = Math.floor(t * 12);
      if (step === last) return;
      last = step;
      for (let i = 0; i < bars.length; i++) {
        if (Math.abs(goals[i] - bars[i]) < 0.01) goals[i] = 0.25 + Math.random() * 0.55;
        bars[i] += (goals[i] - bars[i]) * 0.08;
      }
      bars[7] = 0.9;
      draw();
    },
  };
}

/* ---------- Zayıf Akım: direk üstünde bullet tipi güvenlik kamerası ---------- */
function securityCamera(): Model {
  const g = new THREE.Group();
  const foot = box(0.32, 0.03, 0.32, alu());
  foot.position.y = 0.015;
  g.add(foot);
  const pole = cyl(0.035, 0.04, 1.5, alu(), 24);
  pole.position.y = 0.78;
  g.add(pole);
  const head = new THREE.Group();
  head.position.y = 1.55;
  g.add(head);
  head.add(cyl(0.05, 0.05, 0.08, graphite(), 20));
  const cam = new THREE.Group();
  cam.rotation.x = 0.25;
  head.add(cam);
  const arm = box(0.06, 0.06, 0.22, coat());
  arm.position.set(0, 0.04, 0.1);
  cam.add(arm);
  const body = cyl(0.12, 0.12, 0.5, coat(C.white, 0.5), 32);
  body.rotation.x = Math.PI / 2;
  body.position.set(0, 0.06, 0.38);
  cam.add(body);
  const hood = box(0.3, 0.02, 0.58, coat(C.white, 0.5), 0.008);
  hood.position.set(0, 0.2, 0.4);
  cam.add(hood);
  const bezel = cyl(0.115, 0.115, 0.03, graphite(0.2), 32);
  bezel.rotation.x = Math.PI / 2;
  bezel.position.set(0, 0.06, 0.635);
  cam.add(bezel);
  const lens = new THREE.Mesh(
    new THREE.CircleGeometry(0.07, 32),
    new THREE.MeshStandardMaterial({ color: 0x0f1320, roughness: 0.05, metalness: 0.6 }),
  );
  lens.position.set(0, 0.06, 0.651);
  cam.add(lens);
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), glow(C.amber, 1.5));
  led.position.set(0.08, 0.13, 0.62);
  cam.add(led);
  return {
    group: g,
    tick: (t) => {
      head.rotation.y = Math.sin(t * 0.45) * 0.6;
      (led.material as THREE.MeshStandardMaterial).emissiveIntensity = Math.sin(t * 3) > 0 ? 1.5 : 0.1;
    },
  };
}

/* ---------- Termal Testler: tripotta termal kamera; ekranında ısı haritası ---------- */
function thermalCamera(): Model {
  const g = new THREE.Group();
  // Tripot
  const hub = new THREE.Group();
  hub.position.y = 0.9;
  g.add(hub);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const leg = cyl(0.016, 0.02, 0.98, alu(), 12);
    const foot = new THREE.Vector3(Math.sin(a) * 0.42, -0.9, Math.cos(a) * 0.42);
    leg.position.copy(foot.clone().multiplyScalar(0.5));
    leg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), foot.clone().negate().normalize());
    hub.add(leg);
  }
  const column = cyl(0.025, 0.025, 0.2, alu(), 16);
  column.position.y = 0.1;
  hub.add(column);
  // Kamera gövdesi
  const head = new THREE.Group();
  head.position.y = 0.26;
  hub.add(head);
  head.add(box(0.5, 0.32, 0.3, coat(C.white, 0.5), 0.02));
  const grip = box(0.14, 0.3, 0.16, graphite(), 0.02);
  grip.position.set(0.18, -0.2, 0.02);
  head.add(grip);
  const lensHousing = cyl(0.1, 0.11, 0.14, graphite(0.35), 32);
  lensHousing.rotation.x = Math.PI / 2;
  lensHousing.position.set(-0.08, 0, 0.21);
  head.add(lensHousing);
  const lens = new THREE.Mesh(
    new THREE.CircleGeometry(0.075, 32),
    new THREE.MeshStandardMaterial({ color: 0x14182a, roughness: 0.05, metalness: 0.7 }),
  );
  lens.position.set(-0.08, 0, 0.281);
  head.add(lens);
  // Arka ekran: ısı haritası
  const { tex, cv } = screenTexture(() => {}, 256, 160);
  const ctx = cv.getContext("2d")!;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.24), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  screen.position.z = -0.151;
  screen.rotation.y = Math.PI;
  head.add(screen);
  const draw = (t: number) => {
    const w = cv.width;
    const h = cv.height;
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "#1d43c4");
    grad.addColorStop(0.55, "#9db2ea");
    grad.addColorStop(1, "#e3a008");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    const x = w * (0.62 + Math.sin(t * 0.8) * 0.12);
    const spot = ctx.createRadialGradient(x, h * 0.45, 2, x, h * 0.45, 60);
    spot.addColorStop(0, "rgba(255,240,200,0.95)");
    spot.addColorStop(1, "rgba(227,160,8,0)");
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x - 14, h * 0.45 - 14, 28, 28);
    tex.needsUpdate = true;
  };
  let last = -1;
  return {
    group: g,
    tick: (t) => {
      head.rotation.y = 0.35 + Math.sin(t * 0.3) * 0.25;
      const step = Math.floor(t * 15);
      if (step !== last) {
        last = step;
        draw(t);
      }
    },
  };
}

/* ---------- Basınç Testleri: endüstriyel manometre ---------- */
function gauge(): Model {
  const g = new THREE.Group();
  const base = box(0.5, 0.03, 0.34, alu());
  base.position.y = 0.015;
  g.add(base);
  const pipe = cyl(0.04, 0.04, 0.55, alu(), 20);
  pipe.position.y = 0.3;
  g.add(pipe);
  const nut = cyl(0.07, 0.07, 0.06, alu(), 6);
  nut.position.y = 0.58;
  g.add(nut);

  const head = new THREE.Group();
  head.position.y = 1.0;
  g.add(head);
  const caseM = cyl(0.42, 0.42, 0.16, coat(C.white, 0.45), 64);
  caseM.rotation.x = Math.PI / 2;
  head.add(caseM);
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.025, 16, 64), alu());
  bezel.position.z = 0.08;
  head.add(bezel);
  // Kadran: beyaz yüz, siyah çizgiler, amber kırmızı bölge
  const { tex } = screenTexture(
    (c, w) => {
      const r = w / 2;
      c.fillStyle = "#fbfcfd";
      c.fillRect(0, 0, w, w);
      c.translate(r, r);
      c.strokeStyle = "#e3a008";
      c.lineWidth = 14;
      c.beginPath();
      c.arc(0, 0, r * 0.74, Math.PI * 0.25 - Math.PI / 2 - 0.0, Math.PI * 0.75 - Math.PI / 2);
      c.stroke();
      c.strokeStyle = "#1d2231";
      for (let i = 0; i <= 40; i++) {
        const a = -0.75 * Math.PI + (i / 40) * 1.5 * Math.PI;
        const major = i % 5 === 0;
        c.lineWidth = major ? 5 : 2;
        c.beginPath();
        c.moveTo(Math.sin(a) * r * (major ? 0.62 : 0.68), -Math.cos(a) * r * (major ? 0.62 : 0.68));
        c.lineTo(Math.sin(a) * r * 0.8, -Math.cos(a) * r * 0.8);
        c.stroke();
      }
      c.fillStyle = "#1d2231";
      c.font = "600 34px sans-serif";
      c.textAlign = "center";
      c.fillText("Pa", 0, r * 0.45);
    },
    512,
    512,
  );
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.39, 64), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4 }));
  face.position.z = 0.081;
  head.add(face);
  const glass = new THREE.Mesh(
    new THREE.CircleGeometry(0.39, 64),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.12 }),
  );
  glass.position.z = 0.1;
  head.add(glass);
  const needle = new THREE.Group();
  needle.position.z = 0.09;
  head.add(needle);
  const blade = box(0.016, 0.3, 0.008, graphite(0.3), 0.004);
  blade.position.y = 0.12;
  needle.add(blade);
  const cap = cyl(0.03, 0.03, 0.02, graphite(0.3), 20);
  cap.rotation.x = Math.PI / 2;
  needle.add(cap);
  return {
    group: g,
    tick: (t) => {
      needle.rotation.z = -(Math.sin(t * 0.8) * 0.55 + Math.sin(t * 2.1) * 0.05);
    },
  };
}

/* ---------- POE Analizleri: raf tipi switch; portlar sırayla yanar ---------- */
function poeSwitch(): Model {
  const g = new THREE.Group();
  const body = box(1.6, 0.18, 0.7, coat(C.white, 0.5));
  body.position.y = 0.55;
  g.add(body);
  const front = box(1.56, 0.15, 0.01, graphite(), 0.004);
  front.position.set(0, 0.55, 0.352);
  g.add(front);
  for (const x of [-0.82, 0.82]) {
    const ear = box(0.06, 0.18, 0.08, alu());
    ear.position.set(x, 0.55, 0.32);
    g.add(ear);
  }
  // Masa: alüminyum ayaklı tabla
  const shelf = box(1.75, 0.04, 0.8, alu());
  shelf.position.y = 0.44;
  g.add(shelf);
  for (const x of [-0.78, 0.78]) {
    const leg = box(0.05, 0.42, 0.05, alu());
    leg.position.set(x, 0.21, 0);
    g.add(leg);
  }
  const leds: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < 12; i++) {
    const x = -0.6 + i * 0.1;
    const port = box(0.07, 0.055, 0.01, new THREE.MeshStandardMaterial({ color: 0x0c0f18, roughness: 0.6 }), 0.004);
    port.position.set(x, 0.54, 0.358);
    g.add(port);
    const mat = glow(C.green, 0.2);
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.01, 0.004), mat);
    led.position.set(x, 0.6, 0.36);
    g.add(led);
    leds.push(mat);
  }
  // Kablolar: portlardan öne ve aşağı
  const cableMat = new THREE.MeshStandardMaterial({ color: C.akya, roughness: 0.55 });
  [1, 4, 7, 10].forEach((p, k) => {
    const x = -0.6 + p * 0.1;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, 0.54, 0.36),
      new THREE.Vector3(x, 0.53, 0.55),
      new THREE.Vector3(x + (k - 1.5) * 0.06, 0.46, 0.66),
      new THREE.Vector3(x + (k - 1.5) * 0.14, 0.02, 0.95),
    ]);
    const cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.016, 8), cableMat);
    cable.castShadow = true;
    g.add(cable);
  });
  return {
    group: g,
    tick: (t) => {
      const on = Math.floor(t * 5) % 14;
      leds.forEach((m, i) => (m.emissiveIntensity = i === on || i === (on + 5) % 12 || i % 3 === 1 ? 1.6 : 0.2));
    },
  };
}

/* ---------- Karbon Analizi: ray tipi enerji analizörü ve akım pensleri ---------- */
function energyAnalyzer(): Model {
  const g = new THREE.Group();
  // Pano arka plakası
  const plate = box(1.1, 1.2, 0.04, coat(C.panel, 0.6));
  plate.position.set(0, 0.7, -0.1);
  g.add(plate);
  const stand = box(0.5, 0.03, 0.4, alu());
  stand.position.y = 0.015;
  g.add(stand);
  const post = box(0.06, 0.12, 0.06, alu());
  post.position.set(0, 0.08, -0.1);
  g.add(post);
  // DIN rayı ve analizör
  const rail = box(1.0, 0.035, 0.02, alu(), 0.004);
  rail.position.set(0, 0.86, -0.07);
  g.add(rail);
  const dev = box(0.42, 0.5, 0.16, coat(C.white, 0.45), 0.015);
  dev.position.set(-0.12, 0.86, 0.02);
  g.add(dev);
  const { tex, cv } = screenTexture(() => {}, 256, 128);
  const ctx = cv.getContext("2d")!;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.15), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  screen.position.set(-0.12, 0.95, 0.101);
  g.add(screen);
  for (let i = 0; i < 3; i++) {
    const key = box(0.06, 0.03, 0.02, graphite(), 0.005);
    key.position.set(-0.22 + i * 0.1, 0.76, 0.105);
    g.add(key);
  }
  // Kablolar ve akım pensleri (CT)
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x3a4152, roughness: 0.6 });
  const clamps: THREE.Group[] = [];
  [0, 1, 2].forEach((i) => {
    const x = 0.32 + i * 0.14;
    const cable = cyl(0.018, 0.018, 1.0, cableMat, 10);
    cable.position.set(x, 0.62, 0.06);
    g.add(cable);
    const clamp = new THREE.Group();
    clamp.position.set(x, 0.62, 0.06);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.022, 12, 32), graphite(0.4));
    ring.rotation.x = Math.PI / 2;
    ring.castShadow = true;
    clamp.add(ring);
    const tag = box(0.05, 0.02, 0.02, glow(i === 2 ? C.amber : C.akya, 0.6), 0.004);
    tag.position.set(0, 0, 0.075);
    clamp.add(tag);
    g.add(clamp);
    clamps.push(clamp);
  });
  const draw = (t: number) => {
    const w = cv.width;
    const h = cv.height;
    ctx.fillStyle = "#1a2030";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#e8edf7";
    ctx.font = "600 52px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText((412 + Math.round(Math.sin(t * 0.7) * 18)).toString(), w - 70, 78);
    ctx.font = "500 26px sans-serif";
    ctx.fillStyle = "#9db2ea";
    ctx.fillText("kWh", w - 14, 78);
    ctx.fillStyle = "#2aa77a";
    ctx.fillRect(16, 100, (w - 32) * (0.55 + Math.sin(t * 0.7) * 0.1), 10);
    tex.needsUpdate = true;
  };
  let last = -1;
  return {
    group: g,
    tick: (t) => {
      const step = Math.floor(t * 6);
      if (step !== last) {
        last = step;
        draw(t);
      }
      clamps.forEach((c, i) => (c.position.y = 0.62 + Math.sin(t * 0.9 + i) * 0.01));
    },
  };
}

/* ---------- Su Analizi: boru hattında ultrasonik debimetre ve vana ---------- */
function flowMeter(): Model {
  const g = new THREE.Group();
  const pipeMat = alu();
  const pipe = cyl(0.11, 0.11, 1.7, pipeMat, 32);
  pipe.rotation.z = Math.PI / 2;
  pipe.position.set(0, 0.55, 0);
  g.add(pipe);
  for (const x of [-0.55, 0.25, 0.65]) {
    const flange = cyl(0.16, 0.16, 0.05, alu(), 32);
    flange.rotation.z = Math.PI / 2;
    flange.position.set(x, 0.55, 0);
    g.add(flange);
  }
  for (const x of [-0.65, 0.65]) {
    const saddle = box(0.12, 0.44, 0.24, coat(C.panel, 0.6));
    saddle.position.set(x, 0.22, 0);
    g.add(saddle);
  }
  // Debimetre: borunun üstünde ekranlı gövde
  const meter = box(0.34, 0.24, 0.22, coat(C.white, 0.45), 0.02);
  meter.position.set(-0.15, 0.82, 0);
  g.add(meter);
  const neck = cyl(0.05, 0.05, 0.12, alu(), 16);
  neck.position.set(-0.15, 0.68, 0);
  g.add(neck);
  const { tex, cv } = screenTexture(() => {}, 256, 160);
  const ctx = cv.getContext("2d")!;
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.15),
    new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }),
  );
  screen.position.set(-0.15, 0.83, 0.111);
  g.add(screen);
  // Vana: Akya mavisi gövde ve el çarkı
  const valve = box(0.2, 0.2, 0.26, coat(C.akya, 0.5), 0.02);
  valve.position.set(0.45, 0.55, 0);
  g.add(valve);
  const stem = cyl(0.02, 0.02, 0.18, alu(), 12);
  stem.position.set(0.45, 0.74, 0);
  g.add(stem);
  const wheel = new THREE.Group();
  wheel.position.set(0.45, 0.84, 0);
  g.add(wheel);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.015, 10, 40), alu());
  ring.rotation.x = Math.PI / 2;
  ring.castShadow = true;
  wheel.add(ring);
  for (let i = 0; i < 3; i++) {
    const spoke = box(0.26, 0.015, 0.015, alu(), 0.004);
    spoke.rotation.y = (i / 3) * Math.PI;
    wheel.add(spoke);
  }
  const draw = (t: number) => {
    const w = cv.width;
    const h = cv.height;
    ctx.fillStyle = "#1a2030";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#e8edf7";
    ctx.font = "600 50px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText((3.4 + Math.sin(t * 0.6) * 0.3).toFixed(1), w - 78, 74);
    ctx.font = "500 24px sans-serif";
    ctx.fillStyle = "#9db2ea";
    ctx.fillText("m³/s", w - 12, 74);
    // Akış çizgisi
    ctx.strokeStyle = "#6f8fe6";
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 8) {
      const y = 118 + Math.sin(x / 22 - t * 3) * 10;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    tex.needsUpdate = true;
  };
  let last = -1;
  return {
    group: g,
    tick: (t) => {
      wheel.rotation.y = t * 0.5;
      const step = Math.floor(t * 15);
      if (step !== last) {
        last = step;
        draw(t);
      }
    },
  };
}

/** Alan → model */
export const modelFactories: Record<string, () => Model> = {
  "veri-merkezi": rack,
  "dcim-yazilimlari": dcimScreen,
  "zayif-akim-sistemleri": securityCamera,
  "termal-testler": thermalCamera,
  "basinc-testleri": gauge,
  "poe-analizleri": poeSwitch,
  "karbon-analizi": energyAnalyzer,
  "su-analizi": flowMeter,
};

/**
 * Detay sayfasındaki işaret çizgileri için modellerin parçaları: kapsam
 * başlıklarıyla aynı sırada (solutions.ts scope.items), model koordinatında.
 * Örn. Termal Testler'de "Hava akışı değerlendirmesi" → kameranın merceği.
 */
export const modelAnchors: Record<string, [number, number, number][]> = {
  // Tasarım, Test ve doğrulama, İzleme ve yönetim, Optimizasyon
  "veri-merkezi": [
    [0, 1.9, 0.2],
    [0.1, 1.3, 0.47],
    [-0.22, 0.7, 0.47],
    [0.32, 0.05, 0.36],
  ],
  // Varlık yönetimi, Enerji izleme, Çevresel izleme, Alarm yönetimi (ekranın parçaları)
  "dcim-yazilimlari": [
    [-0.55, 1.18, 0.03],
    [-0.25, 0.72, 0.04],
    [-0.5, 1.12, 0.04],
    [0.15, 0.82, 0.04],
  ],
  // Yapısal kablolama, Güvenlik sistemleri, Haberleşme ve network, Entegrasyon ve izleme
  "zayif-akim-sistemleri": [
    [0, 0.35, 0.04],
    [0, 1.62, 0.12],
    [0, 1.05, 0.04],
    [0, 0.03, 0.16],
  ],
  // Sıcaklık haritalama, Hava akışı değerlendirmesi, Soğutma performansı analizi, Teknik raporlama
  "termal-testler": [
    [0.0, 1.32, -0.1],
    [-0.08, 1.16, 0.28],
    [0.2, 0.5, 0.15],
    [0.18, 0.96, 0.02],
  ],
  // Oda sızdırmazlığı, Basınç farkı analizi, Containment performansı, Teknik raporlama
  "basinc-testleri": [
    [0.15, 0.03, 0.15],
    [0, 1.0, 0.1],
    [0.26, 1.06, 0.09],
    [0, 0.58, 0.07],
  ],
  // PoE güç bütçesi, Ağ ve switch kapasitesi, Kablolama uygunluğu, Cihaz ve sistem analizi
  "poe-analizleri": [
    [-0.3, 0.6, 0.36],
    [0.4, 0.64, 0.2],
    [-0.45, 0.35, 0.72],
    [0.45, 0.04, 0.95],
  ],
  // Emisyon kaynakları, Enerji tüketim analizi, Karbon ayak izi, Azaltım fırsatları
  "karbon-analizi": [
    [0.46, 0.3, 0.06],
    [-0.12, 0.95, 0.1],
    [0.6, 0.62, 0.13],
    [-0.12, 0.76, 0.11],
  ],
  // Tüketim profili, Kullanım noktaları, Kayıp ve verimsizlik, İyileştirme fırsatları
  "su-analizi": [
    [-0.15, 0.83, 0.11],
    [0.85, 0.55, 0],
    [0.25, 0.55, 0.16],
    [0.45, 0.86, 0],
  ],
};
