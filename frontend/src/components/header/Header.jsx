import { useState } from "react";
import styles from "./Header.module.css";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo} onClick={closeMenu}>
        JobTrail
      </Link>
      <button
        type="button"
        className={styles.burgerMenu}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      <nav className={`${styles.navigation} ${isOpen ? styles.open : ""}`}>
        <a href="#features" className={styles.link} onClick={closeMenu}>
          Features
        </a>
        <a href="#howItWorks" className={styles.link} onClick={closeMenu}>
          How it works
        </a>
        <Link to="/login" className={styles.link} onClick={closeMenu}>
          log in
        </Link>
        <Link to="/register" className="button-primary" onClick={closeMenu}>
          Get started
        </Link>
      </nav>
    </header>
  );
}

export default Header;
