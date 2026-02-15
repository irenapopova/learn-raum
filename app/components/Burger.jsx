import styles from "../styles/components/burger.module.css";

export default function Burger({
  isOpen = false,
  onToggle,
  label = "Menu",
  controlsId = "mobile-nav",
}) {
  return (
    <button
      type="button"
      className={styles.button}
      data-open={isOpen ? "true" : "false"}
      aria-label={label}
      aria-expanded={isOpen}
      aria-controls={controlsId}
      onClick={onToggle}
    >
      <span className={styles.bar} />
      <span className={styles.bar} />
      <span className={styles.bar} />
      <span className={styles.srOnly}>{label}</span>
    </button>
  );
}
