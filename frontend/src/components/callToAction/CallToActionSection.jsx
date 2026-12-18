import styles from "./CallToActionSection.module.css";
import { Link } from "react-router-dom";

function CallToActionSection() {
  return (
    <section id="start" className={styles.CallToActionSection}>
      <div className={styles.wrapper}>
        <h2 className={styles.title}>Start tracking your next move today</h2>
        <p className={styles.text}>
          Free to use. No clutter, just your job search.
        </p>
        <Link to="/register" className="button-primary">
          Create your account
        </Link>
      </div>
    </section>
  );
}

export default CallToActionSection;
