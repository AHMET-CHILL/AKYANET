import Image from "next/image";
import styles from "./akya-logo.module.css";

type Props = {
  /** row: kelebek solda (menü); stack: kelebek üstte, özgün logo düzeni */
  layout?: "row" | "stack";
  tone?: "dark" | "light";
  className?: string;
  style?: React.CSSProperties;
};

/** Akya Group logosu: kelebek işareti + AKYA / GROUP yazısı. */
export function AkyaLogo({ layout = "row", tone = "dark", className, style }: Props) {
  return (
    <span
      className={[styles.logo, styles[layout], styles[tone], className].filter(Boolean).join(" ")}
      style={style}
    >
      <Image
        src="/brand/akya-kelebek.svg"
        alt=""
        width={1332}
        height={803}
        unoptimized
        className={styles.mark}
        priority
        draggable={false}
      />
      <span className={styles.word}>
        <span className={styles.akya}>AKYA</span>
        <span className={styles.group}>GROUP</span>
      </span>
    </span>
  );
}
