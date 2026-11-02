import styles from "./StatusBar.module.css";
const statuses = [
  { status: "Saved", number: "02" },
  { status: "Applied", number: "01" },
  { status: "Interview", number: "02" },
  { status: "Offer", number: "02" },
];
function StatusBar() {
  return (
    <div className={styles.statusGrid}>
      {statuses.map((status) => (
        <div key={status} className={styles.statusCard}>
          <span className={styles.status}>{status.status}</span>
          <span className={styles.statusNumber}>{status.number}</span>
        </div>
      ))}
    </div>
  );
}

export default StatusBar;
