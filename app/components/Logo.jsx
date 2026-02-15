import Image from "next/image";
import styles from "../styles/components/logo.module.css";
import { Link } from "../../i18n/navigation";

export default function Logo({ size = 80, showText = true }) {
  return (
    <Link href="/" className={styles.logoWrap}>
      <Image
        src="/images/logo2.png"
        alt="BildungsWerkstatt Hub"
        width={size}
        height={size}
        priority
        className={styles.logoImg}
      />
      {showText ? (
        <span className={styles.logoText}>
          BildungsWerkstatt <span>Hub</span>
        </span>
      ) : null}
    </Link>
  );
}
