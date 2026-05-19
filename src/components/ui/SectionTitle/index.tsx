import styles from "./SectionTitle.module.css";

type Props = {
  sub?: string;
  children: React.ReactNode;
  align?: "center" | "left";
};

export default function SectionTitle({ sub, children, align = "center" }: Props) {
  return (
    <div className={`${styles.wrapper} ${styles[align]}`}>
      {sub && <p className={styles.sub}>{sub}</p>}
      <h2 className={styles.title}>{children}</h2>
    </div>
  );
}
