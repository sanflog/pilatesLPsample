import { MessageCircle, MapPin, ClipboardList, Activity } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import styles from "./TrialFlow.module.css";

const steps = [
  {
    num: 1,
    Icon: MessageCircle,
    title: "LINEで予約",
    desc: "LINEから希望日時を送るだけ。返信は通常24時間以内。",
  },
  {
    num: 2,
    Icon: MapPin,
    title: "スタジオへ来店",
    desc: "動きやすい服装でOK。更衣室もあります。",
  },
  {
    num: 3,
    Icon: ClipboardList,
    title: "カウンセリング",
    desc: "今のお悩みや体の状態をインストラクターと確認します。",
  },
  {
    num: 4,
    Icon: Activity,
    title: "体験レッスン",
    desc: "マシンを使って60分のレッスン。終了後に感想や今後のご相談も。",
  },
];

export default function TrialFlow() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <SectionTitle sub="体験の流れ">予約から体験まで、4ステップ</SectionTitle>
        <ol className={styles.list}>
          {steps.map(({ num, Icon, title, desc }, i) => (
            <li key={num} className={styles.step}>
              <div className={styles.numCol}>
                <span className={styles.num}>{num}</span>
                {i < steps.length - 1 && <span className={styles.connector} aria-hidden="true" />}
              </div>
              <div className={styles.content}>
                <span className={styles.iconWrap}>
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.desc}>{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
