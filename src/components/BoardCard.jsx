import styles from "./BoardCard.module.css";

function BoardCard({ title, company, variant }) {
  const className = variant ? `${styles.card} ${styles[variant]}` : styles.card;
  return (
    <div className={className}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.company}>{company}</p>
    </div>
  );
}
export default BoardCard;
