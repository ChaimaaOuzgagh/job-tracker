import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

function NotFoundPage() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.text}>
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link to="/" className={`button-primary ${styles.link}`}>
          Back to home
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
