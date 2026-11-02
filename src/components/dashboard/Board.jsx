import styles from "./Board.module.css";
import StatusColumn from "./StatusColumn";
function Board() {
  return (
    <section className={styles.boardSection}>
      <h2 className={styles.title}>Pipeline board</h2>
      <div className={styles.scroll}>
        <div className={styles.boardGrid}>
          <StatusColumn />
          <StatusColumn />
          <StatusColumn />
          <StatusColumn />
        </div>
      </div>
    </section>
  );
}

export default Board;
