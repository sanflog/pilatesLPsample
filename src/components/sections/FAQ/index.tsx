import SectionTitle from "@/components/ui/SectionTitle";
import styles from "./FAQ.module.css";

const faqs = [
  {
    q: "運動が久しぶりでも大丈夫ですか？",
    a: "はい、まったく問題ありません。体験レッスンは初めての方向けの内容です。体力や柔軟性は関係なく、今の体の状態からスタートできます。",
  },
  {
    q: "何を着ていけばいいですか？",
    a: "動きやすい服装であればOKです。スタジオ内は靴を脱いでいただきます。着替え室もご用意しています。",
  },
  {
    q: "持ち物は何が必要ですか？",
    a: "タオルと飲み物があると便利です。マシン用のグリップソックスは貸し出しもできます。",
  },
  {
    q: "体験レッスンはどのくらいの時間ですか？",
    a: "レッスン60分＋カウンセリング・ご説明で計80〜90分ほどを目安にお越しください。",
  },
  {
    q: "体験後に無理な勧誘はありますか？",
    a: "一切ありません。入会をご検討される場合も、ゆっくりご自宅でお考えいただいた上でご連絡ください。",
  },
  {
    q: "男性でも参加できますか？",
    a: "はい、男性の方も歓迎しています。ご不安な点があればLINEでお気軽にご相談ください。",
  },
  {
    q: "キャンセルはできますか？",
    a: "前日23時59分までのご連絡でキャンセル可能です。当日キャンセルはキャンセル料が発生しますのでご了承ください。",
  },
];

export default function FAQ() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <SectionTitle sub="よくある質問">はじめての方からよく聞かれること</SectionTitle>
        <dl className={styles.list}>
          {faqs.map((item, i) => (
            <div key={i} className={styles.item}>
              <dt className={styles.question}>
                <span className={styles.qMark}>Q</span>
                {item.q}
              </dt>
              <dd className={styles.answer}>
                <span className={styles.aMark}>A</span>
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
