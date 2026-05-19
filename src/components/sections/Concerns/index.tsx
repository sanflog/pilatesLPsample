import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";
import styles from "./Concerns.module.css";

const concerns = [
  {
    img: "/images/sisei.png",
    alt: "姿勢の崩れに悩む女性のイラスト",
    title: "姿勢の崩れ",
    desc: "長時間のデスクワークで、気づかないうちに背中が丸まり、骨盤が歪んでいませんか？",
  },
  {
    img: "/images/katakori.png",
    alt: "肩こりに悩む女性のイラスト",
    title: "肩こり・首こり",
    desc: "毎日パソコンやスマホを使い続けることで、肩や首がいつもガチガチな状態に。",
  },
  {
    img: "/images/tukare.png",
    alt: "疲れ・運動不足に悩む女性のイラスト",
    title: "運動不足・疲れ",
    desc: "「運動しなきゃ」と思いながらも、忙しくて続けられないまま時間が過ぎていませんか？",
  },
];

export default function Concerns() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <SectionTitle sub="こんなお悩みはありませんか？">
          デスクワーク女性に多い、
          <br />
          3つのお悩み
        </SectionTitle>

        <ul className={styles.list}>
          {concerns.map((item) => (
            <li key={item.title} className={styles.card}>
              <div className={styles.iconWrap}>
                <Image
                  src={item.img}
                  alt={item.alt}
                  width={120}
                  height={120}
                  className={styles.icon}
                />
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </li>
          ))}
        </ul>

        <p className={styles.closing}>
          そのお悩み、<strong>マシンピラティス</strong>で解決できるかもしれません。
        </p>
      </div>
    </section>
  );
}
