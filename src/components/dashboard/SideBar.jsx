import { Link, NavLink } from "react-router-dom";
import styles from "./SideBar.module.css";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Dashboard", link: "/dashboard" },
  { label: "Pipeline board", link: "/board" },
  { label: "All applications", link: "/applications" },
  { label: "Add a job ", link: "/add-job" },
  { label: "Notes and contacts", link: "/notes" },
  { label: "Reminders", link: "/reminders" },
  { label: "Settings", link: "/settings" },
];

function SideBar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);
  return (
    <aside className={styles.sidebar}>
      <Link to="/dashboard" className={styles.logo}>
        JobTrail
      </Link>
      <nav className={styles.nav}>
        {links.map((item) => (
          <NavLink
            key={item.label}
            to={item.link}
            end
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className={styles.user}>
        <span className={styles.userName}>Chaimaa</span>
        <Link to="/" className={styles.logout}>
          Log out
        </Link>
      </div>
      <div className={styles.mobileMenu}>
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {isOpen && (
          <nav className={styles.mobilePanel}>
            {" "}
            {links.map((item) => (
              <NavLink
                key={item.label}
                to={item.link}
                end
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.mobileLink} ${styles.active}`
                    : styles.mobileLink
                }>
                {item.label}
              </NavLink>
            ))}
            <Link to="/" className={styles.mobileLogout} onClick={closeMenu}>
              Log out
            </Link>
          </nav>
        )}
      </div>
    </aside>
  );
}

export default SideBar;
