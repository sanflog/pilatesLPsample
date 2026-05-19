import CTAButton from "@/components/ui/CTAButton";
import styles from "./MidCTA.module.css";

export default function MidCTA() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.text}>まずは空き状況だけでも確認してみてください。</p>
        <CTAButton label="LINEで空き状況を確認する" size="lg" />
      </div>
    </section>
  );
}
