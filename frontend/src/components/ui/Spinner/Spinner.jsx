import styles from "./Spinner.module.scss";

export function Spinner() {
  return (
    <div className={styles.wrapper} role="status">
      <span className={styles.spinner} />
      <span className="visually-hidden">Завантаження…</span>
    </div>
  );
}
