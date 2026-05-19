import Image from "next/image";
import CTAButton from "@/components/ui/CTAButton";
import { STUDIO_TEL, STUDIO_HOURS } from "@/lib/constants";
import styles from "./BookingCTA.module.css";

export default function BookingCTA() {
  return (
    <section className={styles.section} id="booking">
      {/* 東京の背景画像 */}
      <div className={styles.bgImageWrap} aria-hidden="true">
        <Image
          src="/images/tokyo.png"
          alt=""
          fill
          sizes="100vw"
          className={styles.bgImage}
        />
        <div className={styles.bgOverlay} />
      </div>

      <div className={styles.inner}>
        <p className={styles.eyebrow}>体験予約</p>
        <h2 className={styles.heading}>
          まずは体験から、
          <br />
          はじめてみませんか。
        </h2>
        <p className={styles.sub}>
          気になることは何でもLINEでお気軽にご相談ください。
          <br />
          無理な勧誘は一切ありませんので、安心してご連絡ください。
        </p>
        <div className={styles.ctaWrap}>
          <CTAButton label="LINEで体験予約する" size="lg" />
          <CTAButton label="LINEで空き状況を確認する" size="md" />
        </div>
        <div className={styles.tel}>
          <p className={styles.telLabel}>お電話でのお問い合わせ</p>
          <a href={`tel:${STUDIO_TEL.replace(/-/g, "")}`} className={styles.telNum}>
            {STUDIO_TEL}
          </a>
          <p className={styles.telHours}>{STUDIO_HOURS}</p>
        </div>
      </div>
    </section>
  );
}
