import styles from "./Header.module.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        JobTrail
      </Link>
      <nav className={styles.navigation}>
        <a href="#features" className={styles.link}>
          Features
        </a>
        <a href="#howItWorks" className={styles.link}>
          How it works
        </a>
        <Link to="/login" className={styles.link}>
          log in
        </Link>
        <Link to="/register" className="button-primary">
          Get started
        </Link>
      </nav>
    </header>
  );
}

export default Header;
