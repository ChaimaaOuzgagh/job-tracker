import styles from "./ReminderSection.module.css";
function ReminderSection() {
  return (
    <section className={styles.remindersSection}>
      <h2 className={styles.title}>Follow-up reminders</h2>
      <div className={styles.reminder}>
        <p className={styles.text}>Send a thank-you note to Company D</p>
        <p className={styles.date}>Tomorrow</p>
      </div>
      <div className={styles.reminder}>
        <p className={styles.text}>Send a thank-you note to Company D</p>
        <p className={styles.date}>Tomorrow</p>
      </div>
    </section>
  );
}

export default ReminderSection;
