import SectionTitle from "@/components/ui/SectionTitle";
import { TRIAL_PRICE, TRIAL_DURATION } from "@/lib/constants";
import styles from "./Pricing.module.css";

const plans = [
  { label: "月4回", price: "12,000" },
  { label: "月8回", price: "20,000" },
  { label: "月12回", price: "27,000" },
];

export default function Pricing() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <SectionTitle sub="料金">シンプルな料金プラン</SectionTitle>

        <div className={styles.trialBox}>
          <p className={styles.trialLabel}>体験レッスン（初回限定）</p>
          <p className={styles.trialPrice}>
            <span className={styles.yen}>¥</span>
            {TRIAL_PRICE}
            <span className={styles.tax}>（税込）</span>
          </p>
          <p className={styles.trialNote}>{TRIAL_DURATION} / 担当インストラクター1名付き</p>
        </div>

        <p className={styles.planLabel}>入会後の月額プラン（税込）</p>
        <ul className={styles.planList}>
          {plans.map((p) => (
            <li key={p.label} className={styles.planItem}>
              <span className={styles.planFreq}>{p.label}</span>
              <span className={styles.planPrice}>¥{p.price}<span className={styles.planUnit}>/月</span></span>
            </li>
          ))}
        </ul>
        <p className={styles.planNote}>※ 月額は4回・8回・12回以外の回数もご相談いただけます。</p>
      </div>
    </section>
  );
}
