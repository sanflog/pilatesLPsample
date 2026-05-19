import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";
import styles from "./TrialBenefits.module.css";

const benefits = [
  {
    num: "01",
    title: "自分の姿勢のクセを知れる",
    desc: "インストラクターがあなたの体を丁寧にチェック。どこが硬く、どこが弱いのかを具体的に教えてもらえます。",
  },
  {
    num: "02",
    title: "マシンの使い方を体験できる",
    desc: "初めてでも安心。機器の使い方から正しいフォームまで、丁寧にサポートします。",
  },
  {
    num: "03",
    title: "終わった後の変化を感じられる",
    desc: "体験後は「背筋が伸びた」「呼吸が楽になった」という声が多く聞かれます。",
  },
  {
    num: "04",
    title: "自分に合ったプランを相談できる",
    desc: "体験後にインストラクターと今後のプランについてゆっくり話せます。無理な勧誘は一切ありません。",
  },
];

export default function TrialBenefits() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.contentCol}>
          <SectionTitle sub="体験1回でここまでわかる" align="left">
            体験レッスンで
            <br />
            できること
          </SectionTitle>
          <ol className={styles.list}>
            {benefits.map((item) => (
              <li key={item.num} className={styles.item}>
                <span className={styles.num}>{item.num}</span>
                <div>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemDesc}>{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.imageCol}>
          <div className={styles.imageWrap}>
            <Image
              src="/images/woman-ready.png"
              alt="体験レッスンに来た笑顔の女性"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className={styles.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
