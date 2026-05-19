import { LINE_URL } from "@/lib/constants";
import styles from "./CTAButton.module.css";

type Props = {
  label?: string;
  size?: "md" | "lg";
};

export default function CTAButton({
  label = "LINEで体験予約する",
  size = "lg",
}: Props) {
  return (
    <a
      href={LINE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.button} ${styles[size]}`}
    >
      <LineIcon />
      {label}
    </a>
  );
}

function LineIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={styles.icon}
    >
      <path d="M12 2C6.477 2 2 6.145 2 11.259c0 4.214 2.652 7.789 6.52 9.397.254.056.6-.003.692-.253.08-.216.512-2.155.512-2.155s-.131-.263-.131-.651c0-.612.354-1.07.795-1.07.374 0 .556.281.556.617 0 .376-.24.94-.364 1.463-.103.436.218.792.647.792.774 0 1.37-.816 1.37-1.993 0-1.042-.748-1.771-1.816-1.771-1.237 0-1.964.929-1.964 1.888 0 .374.144.775.324 1.019.036.043.04.082.03.126l-.12.49c-.019.08-.064.097-.147.058-.552-.257--.897-.063-.897-.997 0-1.594 1.157-3.059 3.337-3.059 1.752 0 3.113 1.248 3.113 2.916 0 1.74-1.096 3.14-2.617 3.14-.511 0-.992-.266-1.157-.579l-.314 1.175c-.113.438-.42.984-.626 1.319.472.146.97.225 1.486.225 5.523 0 10-4.145 10-9.259C22 6.145 17.523 2 12 2z" />
    </svg>
  );
}
