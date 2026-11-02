import styles from "./StatusColumn.module.css";

function StatusColumn() {
  return (
    <div className={styles.statusColumn}>
      <p className={styles.statusTitle}>saved</p>
      <div className={styles.jobCard}>
        <h3 className={styles.title}>Frontend Developer</h3>
        <p className={styles.company}>Company A</p>
      </div>
      <div className={styles.jobCard}>
        <h3 className={styles.title}>Frontend Developer</h3>
        <p className={styles.company}>Company A</p>
      </div>
    </div>
  );
}

export default StatusColumn;
