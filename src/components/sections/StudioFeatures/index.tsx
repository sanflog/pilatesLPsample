import Image from "next/image";
import { Dumbbell, GraduationCap, Users, Sparkles } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import styles from "./StudioFeatures.module.css";

const features = [
  {
    Icon: Dumbbell,
    title: "本格マシンが揃っている",
    desc: "リフォーマーをはじめ、プロ仕様のピラティスマシンを完備。体への負荷を細かく調整できるので、体力に自信がない方も安心です。",
  },
  {
    Icon: GraduationCap,
    title: "経験豊富なインストラクター",
    desc: "資格を持った女性インストラクターが担当。初めての方にも丁寧に説明し、一人ひとりの体の状態に合わせて指導します。",
  },
  {
    Icon: Users,
    title: "少人数制で安心",
    desc: "グループレッスンでも少人数制を徹底。一人ひとりにしっかり目が届く環境で、遠慮なく質問できます。",
  },
  {
    Icon: Sparkles,
    title: "清潔で落ち着いた空間",
    desc: "白を基調にした明るく清潔感あふれるスタジオ。仕事帰りにふらっと立ち寄れる、ホッとできる雰囲気です。",
  },
];

export default function StudioFeatures() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <SectionTitle sub="スタジオの特徴">
          はじめての方でも
          <br />
          通いやすい理由
        </SectionTitle>

        {/* フォトグリッド */}
        <div className={styles.photoGrid}>
          <div className={styles.photoMain}>
            <Image
              src="/images/studio-interior.png"
              alt="リフォーマーが並ぶ清潔なスタジオ内観"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className={styles.photo}
            />
          </div>
          <div className={styles.photoSub1}>
            <Image
              src="/images/instructor.png"
              alt="インストラクターが丁寧に指導する様子"
              fill
              sizes="(max-width: 768px) 50vw, 30vw"
              className={styles.photo}
            />
          </div>
          <div className={styles.photoSub2}>
            <Image
              src="/images/reformer.png"
              alt="木製リフォーマーマシン"
              fill
              sizes="(max-width: 768px) 50vw, 30vw"
              className={styles.photo}
            />
          </div>
        </div>

        {/* 特徴カード */}
        <ul className={styles.list}>
          {features.map(({ Icon, title, desc }) => (
            <li key={title} className={styles.card}>
              <span className={styles.iconWrap}>
                <Icon size={22} strokeWidth={1.5} />
              </span>
              <div>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
