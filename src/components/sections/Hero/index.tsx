import Image from "next/image";
import CTAButton from "@/components/ui/CTAButton";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.section}>

      {/* ── PC背景画像 ── */}
      <div className={styles.bgPc} aria-hidden="true">
        <Image
          src="/images/hero-pc.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.bgImagePc}
        />
        <div className={styles.overlayPc} />
      </div>

      {/* ── SP背景画像 ── */}
      <div className={styles.bgSp} aria-hidden="true">
        <Image
          src="/images/hero-sp.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.bgImageSp}
        />
        <div className={styles.overlaySp} />
      </div>

      {/* ── コンテンツ ── */}
      <div className={styles.inner}>
        <p className={styles.eyebrow}>マシンピラティス体験レッスン</p>
        <h1 className={styles.heading}>
          はじめてでも、大丈夫。
          <br className={styles.brPc} />
          あなたの体に合った
          <br className={styles.brPc} />
          ピラティスを。
        </h1>
        <p className={styles.sub}>
          姿勢の崩れ・肩こり・運動不足が気になる方へ。
          <br className={styles.brPc} />
          プロのインストラクターが、あなたのペースに寄り添います。
        </p>
        <div className={styles.cta}>
          <CTAButton label="LINEで体験予約する" size="lg" />
          <p className={styles.note}>無料相談もお気軽にどうぞ</p>
        </div>
      </div>

    </section>
  );
}
