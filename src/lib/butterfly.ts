/**
 * Akya kelebeğinin dört kanadı: şirketin Illustrator vektör logosundan
 * (AKYA_logo_vektorel.svg → public/brand/akya-kelebek.svg; AKYA GROUP yazısı
 * çıkarılmış, kelebeğin kutusu 1332×803)
 * kesilen dört parça. Her parça, logonun o kanadı kapsayan bölgesi (çokgen,
 * SVG birimi); sol kanatların dağılan pikselleri de kendi kanadıyla gider.
 * Sınırlar kanatların birleştiği çizgilerden geçer.
 */

export type WingPiece = {
  key: "lu" | "ru" | "ll" | "rl";
  clip: [number, number][];
  /** Kartın rengi (numara ve kesik kenar) */
  accent: string;
};

export const BUTTERFLY_VIEW = { w: 1332, h: 803 };

export const wings: WingPiece[] = [
  {
    key: "lu",
    clip: [
      [0, 0],
      [766, 0],
      [766, 507],
      [458, 516],
      [0, 438],
    ],
    accent: "#1b2a52",
  },
  {
    key: "ru",
    clip: [
      [766, 0],
      [1332, 0],
      [1332, 458],
      [1018, 478],
      [766, 507],
    ],
    accent: "#1d43c4",
  },
  {
    key: "ll",
    clip: [
      [0, 438],
      [458, 516],
      [766, 507],
      [766, 803],
      [0, 803],
    ],
    accent: "#22356e",
  },
  {
    key: "rl",
    clip: [
      [766, 507],
      [1018, 478],
      [1332, 458],
      [1332, 803],
      [766, 803],
    ],
    accent: "#13889f",
  },
];

/** Parçanın kutusu (SVG birimi) */
export function wingBox(w: WingPiece) {
  const xs = w.clip.map((p) => p[0]);
  const ys = w.clip.map((p) => p[1]);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
}

/** CSS clip-path: görselin tamamına göre yüzde */
export function wingClip(w: WingPiece) {
  return `polygon(${w.clip.map(([x, y]) => `${((x / BUTTERFLY_VIEW.w) * 100).toFixed(2)}% ${((y / BUTTERFLY_VIEW.h) * 100).toFixed(2)}%`).join(", ")})`;
}
